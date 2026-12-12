import type { ReadingSyncChunk, SubjectId, VoiceActorName } from '../types/curriculum';
import {
  base64WavToBlob,
  computeSpeakCacheKey,
  getCachedLessonAudio,
  getCachedSpeakAudio,
  saveCachedLessonAudio,
  saveCachedSpeakAudio,
  type LessonReadLang,
} from './audioCache';
import type { QuranReference } from './quranReference';

export type ProgressCallback = (percent: number, status: string) => void;

const speakRamCache = new Map<
  string,
  { base64Wav: string; timings: ReadingSyncChunk[] }
>();

export function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const res = typeof reader.result === 'string' ? reader.result : '';
      const idx = res.indexOf(',');
      resolve(idx >= 0 ? res.slice(idx + 1) : res);
    };
    reader.onerror = () => reject(new Error('Gagal membaca fail audio.'));
    reader.readAsDataURL(blob);
  });
}

function clampPct(pct: number): number {
  if (!Number.isFinite(pct)) return 0;
  return Math.max(0, Math.min(100, Math.round(pct)));
}

interface SseAudioResult {
  audioWavBase64?: string;
  timings?: ReadingSyncChunk[];
  cached?: boolean;
  reciterName?: string;
  verses?: Array<{
    verseKey: string;
    ayahNumber: number;
    text: string;
    mp3Url?: string;
    audioMp3Base64: string;
    wordTimings?: Array<{
      wordIdx: number;
      word: string;
      startSec: number;
      endSec: number;
    }>;
  }>;
  error?: string;
}

async function consumeAudioSseResponse(
  res: Response,
  isCancelled: () => boolean,
  onProgress: ProgressCallback
): Promise<SseAudioResult> {
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('text/event-stream') || !res.body) {
    const data = (await res.json()) as SseAudioResult;
    if (!res.ok) {
      throw new Error(data.error || 'Gagal mendapatkan audio daripada pelayan.');
    }
    onProgress(100, 'Audio sedia dimainkan');
    return data;
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  const chunkBuckets = new Map<string, string[]>();
  let finalMeta: SseAudioResult | null = null;

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    if (isCancelled()) {
      void reader.cancel();
      throw new Error('SESSION_ABORTED');
    }

    buffer += decoder.decode(value, { stream: true });
    const blocks = buffer.split('\n\n');
    buffer = blocks.pop() ?? '';

    for (const block of blocks) {
      const dataLine = block.split('\n').find((l) => l.startsWith('data: '));
      if (!dataLine) continue;
      const jsonStr = dataLine.slice(6).trim();
      if (!jsonStr) continue;

      const evt = JSON.parse(jsonStr) as {
        type?: string;
        percent?: number;
        status?: string;
        key?: string;
        data?: string;
        error?: string;
      } & SseAudioResult;

      if (evt.type === 'progress' && typeof evt.percent === 'number') {
        onProgress(
          clampPct(evt.percent),
          evt.status || 'Sedang menjana audio suara...'
        );
      } else if (evt.type === 'download-chunk' && evt.key && typeof evt.data === 'string') {
        const list = chunkBuckets.get(evt.key) ?? [];
        list.push(evt.data);
        chunkBuckets.set(evt.key, list);
        if (typeof evt.percent === 'number') {
          onProgress(
            clampPct(evt.percent),
            evt.status || 'Sedang download fail audio...'
          );
        }
      } else if (evt.type === 'error') {
        throw new Error(evt.error || 'Gagal menjana atau memuat turun audio.');
      } else if (evt.type === 'complete') {
        finalMeta = evt;
      }
    }
  }

  if (!finalMeta) {
    throw new Error('Pemprosesan audio tidak selesai.');
  }

  // Reassemble chunked WAV base64 if present
  if (!finalMeta.audioWavBase64 && chunkBuckets.has('audioWavBase64')) {
    finalMeta.audioWavBase64 = (chunkBuckets.get('audioWavBase64') ?? []).join('');
  }

  // Reassemble chunked Quran verses MP3 base64 if present
  if (Array.isArray(finalMeta.verses)) {
    finalMeta.verses = finalMeta.verses.map((v, idx) => {
      const chunkKey = `verse:${idx}`;
      if (!v.audioMp3Base64 && chunkBuckets.has(chunkKey)) {
        return {
          ...v,
          audioMp3Base64: (chunkBuckets.get(chunkKey) ?? []).join(''),
        };
      }
      return v;
    });
  }

  onProgress(100, finalMeta.cached ? 'Fail audio tersimpan sedia' : 'Audio sedia dimainkan');
  return finalMeta;
}

export async function fetchSpeakAudioStream(params: {
  text: string;
  voice: VoiceActorName;
  splitSentences: boolean;
  signal?: AbortSignal;
  isCancelled?: () => boolean;
  onProgress: ProgressCallback;
}): Promise<{
  audioWavBase64: string;
  timings: ReadingSyncChunk[];
  cached: boolean;
}> {
  const { text, voice, splitSentences, signal, onProgress } = params;
  const isCancelled = () => Boolean(signal?.aborted || params.isCancelled?.());

  const cleanInput = text
    .replace(/[*_`#]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 1800);

  onProgress(5, 'Sedang menyemak simpanan audio...');
  const speakKey = await computeSpeakCacheKey(voice, cleanInput);
  if (isCancelled()) throw new Error('SESSION_ABORTED');

  const ramEntry = speakRamCache.get(speakKey);
  const ramValid =
    ramEntry &&
    (!splitSentences ||
      (Array.isArray(ramEntry.timings) &&
        ramEntry.timings.length > 0 &&
        ramEntry.timings.every((t) => t.alignedVersion === 3)));

  if (ramEntry && ramValid) {
    onProgress(100, 'Audio tersimpan sedia');
    return {
      audioWavBase64: ramEntry.base64Wav,
      timings: ramEntry.timings,
      cached: true,
    };
  }

  const localEntry = await getCachedSpeakAudio(speakKey);
  if (isCancelled()) throw new Error('SESSION_ABORTED');

  const localValid =
    localEntry?.blob &&
    (!splitSentences ||
      (Array.isArray(localEntry.timings) &&
        localEntry.timings.length > 0 &&
        localEntry.timings.every((t) => t.alignedVersion === 3)));

  if (localEntry?.blob && localValid) {
    onProgress(70, 'Sedang membuka fail audio tersimpan...');
    const base64Wav = await blobToBase64(localEntry.blob);
    if (isCancelled()) throw new Error('SESSION_ABORTED');
    const cachedObj = {
      base64Wav,
      timings: Array.isArray(localEntry.timings) ? localEntry.timings : [],
    };
    speakRamCache.set(speakKey, cachedObj);
    onProgress(100, 'Audio tersimpan sedia');
    return {
      audioWavBase64: base64Wav,
      timings: cachedObj.timings,
      cached: true,
    };
  }

  onProgress(12, 'Sedang menghubungi pelayan suara...');
  const res = await fetch('/api/tutor/speak', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal,
    body: JSON.stringify({
      text: cleanInput,
      voice,
      splitSentences,
      stream: true,
    }),
  });

  if (isCancelled()) throw new Error('SESSION_ABORTED');

  const result = await consumeAudioSseResponse(res, isCancelled, onProgress);
  if (!result.audioWavBase64) {
    throw new Error(result.error || 'Gagal menjana audio bacaan.');
  }

  const timings = Array.isArray(result.timings) ? result.timings : [];
  speakRamCache.set(speakKey, {
    base64Wav: result.audioWavBase64,
    timings,
  });

  onProgress(99, 'Sedang menyimpan audio ke peranti...');
  await saveCachedSpeakAudio(
    speakKey,
    voice,
    base64WavToBlob(result.audioWavBase64),
    timings
  );
  onProgress(100, 'Audio sedia dimainkan');

  return {
    audioWavBase64: result.audioWavBase64,
    timings,
    cached: Boolean(result.cached),
  };
}

export async function fetchLessonAudioStream(params: {
  subjectId: SubjectId;
  lessonId: number;
  voice: VoiceActorName;
  lang: LessonReadLang;
  signal?: AbortSignal;
  isCancelled?: () => boolean;
  onProgress: ProgressCallback;
}): Promise<{
  blob: Blob;
  timings: ReadingSyncChunk[];
  cached: boolean;
}> {
  const { subjectId, lessonId, voice, lang, signal, onProgress } = params;
  const isCancelled = () => Boolean(signal?.aborted || params.isCancelled?.());

  onProgress(5, 'Sedang menyemak simpanan audio bab...');
  const cachedEntry = await getCachedLessonAudio(lessonId, voice, lang, subjectId);
  if (isCancelled()) throw new Error('SESSION_ABORTED');

  const validCached =
    cachedEntry &&
    Array.isArray(cachedEntry.timings) &&
    cachedEntry.timings.length > 0 &&
    cachedEntry.timings.every(
      (t) =>
        t.alignedVersion === 3 &&
        (lang !== 'ar' || typeof t.wordOffset === 'number')
    )
      ? cachedEntry
      : null;

  if (validCached) {
    onProgress(100, 'Audio bab tersimpan sedia');
    return {
      blob: validCached.blob,
      timings: validCached.timings ?? [],
      cached: true,
    };
  }

  onProgress(8, 'Sedang menghubungi pelayan audio bab...');
  const res = await fetch('/api/tutor/read-lesson', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal,
    body: JSON.stringify({
      subjectId,
      lessonId,
      voice,
      language: lang,
      stream: true,
    }),
  });

  if (isCancelled()) throw new Error('SESSION_ABORTED');

  const result = await consumeAudioSseResponse(res, isCancelled, onProgress);
  if (!result.audioWavBase64) {
    throw new Error(result.error || 'Gagal menjana audio penuh pelajaran.');
  }

  const blob = base64WavToBlob(result.audioWavBase64);
  const timings = Array.isArray(result.timings) ? result.timings : [];

  onProgress(99, 'Sedang menyimpan audio bab ke peranti...');
  await saveCachedLessonAudio(lessonId, voice, blob, lang, timings, subjectId);
  onProgress(100, 'Audio bab sedia dimainkan');

  return {
    blob,
    timings,
    cached: Boolean(result.cached),
  };
}

export async function fetchQuranRecitationStream(params: {
  quranRefs: QuranReference[];
  signal?: AbortSignal;
  isCancelled?: () => boolean;
  onProgress: ProgressCallback;
}): Promise<{
  reciterName: string;
  verses: Array<{
    verseKey: string;
    ayahNumber: number;
    text: string;
    mp3Url?: string;
    audioMp3Base64: string;
    wordTimings?: Array<{
      wordIdx: number;
      word: string;
      startSec: number;
      endSec: number;
    }>;
  }>;
}> {
  const { quranRefs, signal, onProgress } = params;
  const isCancelled = () => Boolean(signal?.aborted || params.isCancelled?.());

  onProgress(8, 'Sedang menghubungi pelayan Al-Quran...');
  const apiUrl =
    quranRefs.length === 1
      ? `/api/quran/recitation?surah=${quranRefs[0].surah}&ayahStart=${quranRefs[0].ayahStart}&ayahEnd=${quranRefs[0].ayahEnd}&stream=1`
      : `/api/quran/recitation?refs=${encodeURIComponent(
          quranRefs
            .map((r) =>
              r.ayahEnd > r.ayahStart
                ? `${r.surah}:${r.ayahStart}-${r.ayahEnd}`
                : `${r.surah}:${r.ayahStart}`
            )
            .join(',')
        )}&stream=1`;

  const res = await fetch(apiUrl, { signal });
  if (isCancelled()) throw new Error('SESSION_ABORTED');

  const result = await consumeAudioSseResponse(res, isCancelled, onProgress);
  if (!Array.isArray(result.verses) || result.verses.length === 0) {
    throw new Error(
      result.error || 'Gagal mendapatkan bacaan Al-Quran dalam talian.'
    );
  }

  return {
    reciterName: result.reciterName || 'Syeikh Mishary Rashid Alafasy',
    verses: result.verses,
  };
}

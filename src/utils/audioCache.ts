import {
  buildSentenceWordTimeline,
  computeWordWeight,
  tokenizeWords,
  type TimedSpeechChunk,
} from './lessonSpeechScript';
import type { SubjectId } from '../types/curriculum';

const DB_NAME = 'durus_akhlaq_audio_cache_v1';
const STORE_NAME = 'lesson_audio';
const DB_VERSION = 1;

export type LessonReadLang = 'ms' | 'ar';

export interface CachedLessonAudioEntry {
  blob: Blob;
  timings?: TimedSpeechChunk[];
}

interface CachedAudioRecord {
  key: string;
  lessonId: number;
  voice: string;
  blob: Blob;
  timings?: TimedSpeechChunk[];
  savedAt: number;
}

function buildAudioKey(
  lessonId: number,
  voice: string,
  lang: LessonReadLang = 'ms',
  subjectId: SubjectId = 'akhlak'
): string {
  const prefix =
    subjectId === 'nahu'
      ? 'nahu-lesson'
      : subjectId === 'tauhid'
      ? 'tauhid-lesson'
      : subjectId === 'tafsir-ilmi'
      ? 'tafsir-ilmi-lesson'
      : subjectId === 'tafsir-nasafi'
      ? 'tafsir-nasafi-lesson'
      : subjectId === 'sirah'
      ? 'sirah-lesson'
      : subjectId === 'feqah'
      ? 'feqah-lesson'
      : 'lesson';
  return `${prefix}-${lessonId}-${lang}-${voice}`;
}

function openAudioDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB not supported'));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'key' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error('Failed to open audio cache database'));
  });
}

export async function getCachedLessonAudio(
  lessonId: number,
  voice: string,
  lang: LessonReadLang = 'ms',
  subjectId: SubjectId = 'akhlak'
): Promise<CachedLessonAudioEntry | null> {
  try {
    const db = await openAudioDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(buildAudioKey(lessonId, voice, lang, subjectId));
      req.onsuccess = () => {
        const record = req.result as CachedAudioRecord | undefined;
        if (!record?.blob) {
          resolve(null);
          return;
        }
        resolve({
          blob: record.blob,
          timings: record.timings,
        });
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function saveCachedLessonAudio(
  lessonId: number,
  voice: string,
  blob: Blob,
  lang: LessonReadLang = 'ms',
  timings?: TimedSpeechChunk[],
  subjectId: SubjectId = 'akhlak'
): Promise<void> {
  try {
    const db = await openAudioDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const record: CachedAudioRecord = {
        key: buildAudioKey(lessonId, voice, lang, subjectId),
        lessonId,
        voice,
        blob,
        timings,
        savedAt: Date.now(),
      };
      const req = store.put(record);
      req.onsuccess = () => resolve();
      req.onerror = () =>
        reject(req.error ?? new Error('Failed to save audio cache'));
    });
  } catch {
    // Ignore cache storage errors (e.g. restricted private mode)
  }
}

export async function computeSpeakCacheKey(
  voice: string,
  cleanInput: string
): Promise<string> {
  const normalized = cleanInput
    .replace(/[*_`#]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 1800);
  const input = `${voice}::${normalized}`;
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const encoded = new TextEncoder().encode(input);
    const hashBuf = await window.crypto.subtle.digest('SHA-256', encoded);
    const hex = Array.from(new Uint8Array(hashBuf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')
      .slice(0, 16);
    return `speak-${voice}-${hex}`;
  }
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `speak-${voice}-${(h >>> 0).toString(16)}`;
}

export async function getCachedSpeakAudio(
  speakKey: string
): Promise<CachedLessonAudioEntry | null> {
  try {
    const db = await openAudioDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(speakKey);
      req.onsuccess = () => {
        const record = req.result as CachedAudioRecord | undefined;
        if (!record?.blob) {
          resolve(null);
          return;
        }
        resolve({
          blob: record.blob,
          timings: record.timings,
        });
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function saveCachedSpeakAudio(
  speakKey: string,
  voice: string,
  blob: Blob,
  timings?: TimedSpeechChunk[]
): Promise<void> {
  try {
    const db = await openAudioDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const record: CachedAudioRecord = {
        key: speakKey,
        lessonId: 0,
        voice,
        blob,
        timings,
        savedAt: Date.now(),
      };
      const req = store.put(record);
      req.onsuccess = () => resolve();
      req.onerror = () =>
        reject(req.error ?? new Error('Failed to save speak audio cache'));
    });
  } catch {
    // Ignore cache storage errors
  }
}

export function base64WavToBlob(base64Audio: string): Blob {
  const binary = window.atob(base64Audio);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: 'audio/wav' });
}

export interface WavPcmMeta {
  channels: number;
  sampleRate: number;
  bitsPerSample: number;
  dataOffset: number;
  dataByteLength: number;
}

export function parseWavPcmMeta(buffer: ArrayBuffer): WavPcmMeta {
  const view = new DataView(buffer);
  let channels = 1;
  let sampleRate = 24000;
  let bitsPerSample = 16;

  if (buffer.byteLength < 44) {
    return {
      channels,
      sampleRate,
      bitsPerSample,
      dataOffset: 0,
      dataByteLength: buffer.byteLength,
    };
  }

  let offset = 12;
  while (offset + 8 <= buffer.byteLength) {
    const c0 = view.getUint8(offset);
    const c1 = view.getUint8(offset + 1);
    const c2 = view.getUint8(offset + 2);
    const c3 = view.getUint8(offset + 3);
    const chunkId = String.fromCharCode(c0, c1, c2, c3);
    const chunkSize = view.getUint32(offset + 4, true);
    const dataStart = offset + 8;

    if (chunkId === 'fmt ' && dataStart + 16 <= buffer.byteLength) {
      channels = view.getUint16(dataStart + 2, true);
      sampleRate = view.getUint32(dataStart + 4, true);
      bitsPerSample = view.getUint16(dataStart + 14, true);
    } else if (chunkId === 'data') {
      const clampedSize = Math.min(chunkSize, buffer.byteLength - dataStart);
      return {
        channels,
        sampleRate,
        bitsPerSample,
        dataOffset: dataStart,
        dataByteLength: clampedSize,
      };
    }

    offset = dataStart + chunkSize + (chunkSize % 2);
  }

  return {
    channels,
    sampleRate,
    bitsPerSample,
    dataOffset: 44,
    dataByteLength: Math.max(0, buffer.byteLength - 44),
  };
}

function buildWavHeaderBytes(
  pcmByteLength: number,
  sampleRate: number,
  channels: number,
  bitsPerSample: number
): Uint8Array {
  const header = new ArrayBuffer(44);
  const view = new DataView(header);
  const writeAscii = (pos: number, str: string) => {
    for (let i = 0; i < str.length; i += 1) {
      view.setUint8(pos + i, str.charCodeAt(i));
    }
  };

  const byteRate = sampleRate * channels * (bitsPerSample / 8);
  const blockAlign = channels * (bitsPerSample / 8);

  writeAscii(0, 'RIFF');
  view.setUint32(4, 36 + pcmByteLength, true);
  writeAscii(8, 'WAVE');
  writeAscii(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, channels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);
  writeAscii(36, 'data');
  view.setUint32(40, pcmByteLength, true);

  return new Uint8Array(header);
}

/**
 * Physically slices a standalone WAV buffer for a specific sentence [startSec, endSec],
 * trimming dead silence at the start/end and applying a smooth fade-in/out to prevent clicks.
 * Also returns actualStartSec and actualEndSec in the master buffer timeline.
 */
export function sliceWavWithMeta(
  buffer: ArrayBuffer,
  startSec: number,
  endSec: number
): { buffer: ArrayBuffer; actualStartSec: number; actualEndSec: number } {
  const meta = parseWavPcmMeta(buffer);
  const bytesPerSample = Math.max(1, meta.bitsPerSample / 8);
  const blockAlign = Math.max(1, meta.channels * bytesPerSample);
  const bytesPerSec = meta.sampleRate * blockAlign;

  if (bytesPerSec <= 0 || meta.dataByteLength <= 0) {
    return { buffer, actualStartSec: startSec, actualEndSec: endSec };
  }

  let startByte =
    Math.floor((Math.max(0, startSec) * bytesPerSec) / blockAlign) * blockAlign;
  let endByte =
    Math.ceil((Math.max(startSec + 0.1, endSec) * bytesPerSec) / blockAlign) *
    blockAlign;

  startByte = Math.max(0, Math.min(meta.dataByteLength, startByte));
  endByte = Math.max(startByte, Math.min(meta.dataByteLength, endByte));

  // Trim dead leading/trailing silence down to 35ms inside the sliced PCM16 segment
  if (bytesPerSample === 2 && endByte - startByte > blockAlign * 400) {
    const view = new DataView(buffer, meta.dataOffset + startByte, endByte - startByte);
    const frameSamples = Math.max(1, Math.round(meta.sampleRate * 0.02));
    const frameBytes = frameSamples * blockAlign;
    const totalFrames = Math.floor(view.byteLength / frameBytes);
    const frameRms: number[] = [];

    for (let f = 0; f < totalFrames; f += 1) {
      const fStart = f * frameBytes;
      let sumSq = 0;
      let count = 0;
      for (let i = fStart; i + 1 < fStart + frameBytes; i += blockAlign) {
        const s = view.getInt16(i, true) / 32768;
        sumSq += s * s;
        count += 1;
      }
      frameRms.push(Math.sqrt(sumSq / Math.max(1, count)));
    }

    const silenceThreshold = 0.012;
    const firstSpeechFrame = frameRms.findIndex((r) => r >= silenceThreshold);
    let lastSpeechFrame = -1;
    for (let f = frameRms.length - 1; f >= 0; f -= 1) {
      if (frameRms[f] >= silenceThreshold) {
        lastSpeechFrame = f;
        break;
      }
    }

    if (
      firstSpeechFrame >= 0 &&
      lastSpeechFrame >= firstSpeechFrame
    ) {
      const padFrames = 2; // 40ms subtle pad
      const trimStartFrame = Math.max(0, firstSpeechFrame - padFrames);
      const trimEndFrame = Math.min(totalFrames, lastSpeechFrame + 1 + padFrames);
      const nextStart = startByte + trimStartFrame * frameBytes;
      const nextEnd = startByte + trimEndFrame * frameBytes;
      if (nextEnd - nextStart >= blockAlign * 200) {
        startByte = nextStart;
        endByte = nextEnd;
      }
    }
  }

  const sliceByteLen = Math.max(0, endByte - startByte);
  const out = new Uint8Array(44 + sliceByteLen);
  out.set(
    buildWavHeaderBytes(sliceByteLen, meta.sampleRate, meta.channels, meta.bitsPerSample),
    0
  );
  out.set(
    new Uint8Array(buffer, meta.dataOffset + startByte, sliceByteLen),
    44
  );

  // Apply gentle 6ms fade-in/out on PCM16 samples to remove edge clicks
  if (bytesPerSample === 2 && sliceByteLen > blockAlign * 100) {
    const outView = new DataView(out.buffer, 44, sliceByteLen);
    const fadeSamples = Math.min(
      Math.round(meta.sampleRate * 0.006),
      Math.floor(sliceByteLen / blockAlign / 4)
    );
    for (let i = 0; i < fadeSamples; i += 1) {
      const gain = i / fadeSamples;
      const inByte = i * blockAlign;
      outView.setInt16(
        inByte,
        Math.round(outView.getInt16(inByte, true) * gain),
        true
      );
      const outByte = sliceByteLen - (i + 1) * blockAlign;
      outView.setInt16(
        outByte,
        Math.round(outView.getInt16(outByte, true) * gain),
        true
      );
    }
  }

  return {
    buffer: out.buffer,
    actualStartSec: startByte / bytesPerSec,
    actualEndSec: endByte / bytesPerSec,
  };
}

export function sliceWavArrayBuffer(
  buffer: ArrayBuffer,
  startSec: number,
  endSec: number
): ArrayBuffer {
  return sliceWavWithMeta(buffer, startSec, endSec).buffer;
}

/**
 * Calibrates word start/end timings against actual 20ms spoken RMS frames inside a sliced
 * sentence WAV so long sentences with internal comma/breath pauses stay synchronized.
 */
export function buildPcmCalibratedWordTimeline(
  sentenceText: string,
  slicedWavBuffer: ArrayBuffer
): Array<{ wordIdx: number; word: string; startSec: number; endSec: number }> {
  const words = tokenizeWords(sentenceText);
  if (words.length === 0) return [];

  const meta = parseWavPcmMeta(slicedWavBuffer);
  const bytesPerSample = Math.max(1, meta.bitsPerSample / 8);
  const blockAlign = Math.max(1, meta.channels * bytesPerSample);
  const bytesPerSec = meta.sampleRate * blockAlign;
  const durationSec = bytesPerSec > 0 ? meta.dataByteLength / bytesPerSec : 0;

  if (durationSec <= 0) return [];
  if (words.length === 1) {
    return [
      { wordIdx: 0, word: words[0], startSec: 0, endSec: durationSec },
    ];
  }
  if (bytesPerSample !== 2 || meta.dataByteLength < blockAlign * 200) {
    return buildSentenceWordTimeline(sentenceText, durationSec);
  }

  const view = new DataView(slicedWavBuffer, meta.dataOffset, meta.dataByteLength);
  const frameDur = 0.02;
  const frameSamples = Math.max(1, Math.round(meta.sampleRate * frameDur));
  const frameBytes = frameSamples * blockAlign;
  const totalFrames = Math.floor(view.byteLength / frameBytes);

  if (totalFrames < 6) {
    return buildSentenceWordTimeline(sentenceText, durationSec);
  }

  const frameRms: number[] = [];
  for (let f = 0; f < totalFrames; f += 1) {
    const fStart = f * frameBytes;
    let sumSq = 0;
    let count = 0;
    for (let i = fStart; i + 1 < fStart + frameBytes; i += blockAlign) {
      const s = view.getInt16(i, true) / 32768;
      sumSq += s * s;
      count += 1;
    }
    frameRms.push(Math.sqrt(sumSq / Math.max(1, count)));
  }

  return calibrateWordsFromRmsFrames(sentenceText, frameRms, frameDur, durationSec);
}

/**
 * Calibrates word start/end timings against 20ms RMS frames from a decoded Web Audio
 * Float32Array buffer (e.g., MP3 Quranic recitation).
 */
export function buildFloat32WordTimeline(
  sentenceText: string,
  samples: Float32Array,
  sampleRate: number
): Array<{ wordIdx: number; word: string; startSec: number; endSec: number }> {
  const words = tokenizeWords(sentenceText);
  if (words.length === 0) return [];
  const durationSec = sampleRate > 0 ? samples.length / sampleRate : 0;
  if (durationSec <= 0) return [];
  if (words.length === 1) {
    return [
      { wordIdx: 0, word: words[0], startSec: 0, endSec: durationSec },
    ];
  }

  const frameDur = 0.02;
  const frameSamples = Math.max(1, Math.round(sampleRate * frameDur));
  const totalFrames = Math.floor(samples.length / frameSamples);
  if (totalFrames < 6) {
    return buildSentenceWordTimeline(sentenceText, durationSec);
  }

  const frameRms: number[] = [];
  for (let f = 0; f < totalFrames; f += 1) {
    const start = f * frameSamples;
    let sumSq = 0;
    for (let i = 0; i < frameSamples; i += 1) {
      const s = samples[start + i];
      sumSq += s * s;
    }
    frameRms.push(Math.sqrt(sumSq / frameSamples));
  }

  return calibrateWordsFromRmsFrames(sentenceText, frameRms, frameDur, durationSec);
}

function calibrateWordsFromRmsFrames(
  sentenceText: string,
  frameRms: number[],
  frameDur: number,
  durationSec: number
): Array<{ wordIdx: number; word: string; startSec: number; endSec: number }> {
  const words = tokenizeWords(sentenceText);
  const totalFrames = frameRms.length;
  if (words.length === 0 || durationSec <= 0 || totalFrames < 6) {
    return buildSentenceWordTimeline(sentenceText, durationSec);
  }

  const sortedActive = [...frameRms].filter((r) => r > 0.006).sort((a, b) => a - b);
  const medianActive =
    sortedActive.length > 0
      ? sortedActive[Math.floor(sortedActive.length * 0.5)]
      : 0.03;
  const speechThreshold = Math.max(0.01, Math.min(0.028, medianActive * 0.25));

  const speechStartFrame = frameRms.findIndex((r) => r >= speechThreshold);
  let speechEndFrame = totalFrames - 1;
  for (let f = totalFrames - 1; f >= 0; f -= 1) {
    if (frameRms[f] >= speechThreshold) {
      speechEndFrame = f;
      break;
    }
  }
  if (speechStartFrame < 0 || speechEndFrame <= speechStartFrame) {
    return buildSentenceWordTimeline(sentenceText, durationSec);
  }

  // Cumulative spoken activity from speechStartFrame to speechEndFrame
  const cumScores: number[] = [0];
  for (let f = speechStartFrame; f <= speechEndFrame; f += 1) {
    const isSpeech = frameRms[f] >= speechThreshold;
    const prev = cumScores[cumScores.length - 1];
    cumScores.push(prev + (isSpeech ? 1.0 : 0.06));
  }
  const totalSpeechScore = cumScores[cumScores.length - 1] || 1;

  // Use crisp letter weight (punctuation silence is naturally handled by frame activity above!)
  const weights = words.map((w) => {
    const base = w.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, '');
    const lettersOnly = base.replace(/[^\p{L}\p{N}]/gu, '');
    return Math.max(2, lettersOnly.length + 1.2);
  });
  const totalWordWeight = weights.reduce((a, b) => a + b, 0) || computeWordWeight(words[0]);

  const result: Array<{ wordIdx: number; word: string; startSec: number; endSec: number }> = [];
  let prevTimeSec = Math.max(0, speechStartFrame * frameDur);
  let cumWeight = 0;

  for (let w = 0; w < words.length; w += 1) {
    cumWeight += weights[w];
    const targetScore = (cumWeight / totalWordWeight) * totalSpeechScore;

    let endTimeSec = Math.min(durationSec, (speechEndFrame + 1) * frameDur);
    if (w < words.length - 1) {
      let frameIdx = cumScores.findIndex((s) => s >= targetScore);
      if (frameIdx < 0) frameIdx = cumScores.length - 1;
      endTimeSec = Math.min(
        durationSec,
        Math.max(prevTimeSec + 0.04, (speechStartFrame + frameIdx) * frameDur)
      );
    }

    result.push({
      wordIdx: w,
      word: words[w],
      startSec: prevTimeSec,
      endSec: endTimeSec,
    });
    prevTimeSec = endTimeSec;
  }

  return result;
}

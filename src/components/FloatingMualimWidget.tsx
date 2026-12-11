import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  HelpCircle,
  LayoutGrid,
  ListChecks,
  Loader2,
  MessageSquareText,
  Mic,
  MicOff,
  Minus,
  PhoneOff,
  Send,
  Sparkles,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { getLessonForSubject, getLessonsForSubject } from '../data/curriculum';
import { useLiveVoiceTutor, type VoiceActorName } from '../hooks/useLiveVoiceTutor';
import type {
  AgentClientAction,
  AppView,
  ArabicPopupState,
  LessonModuleTab,
  ReadingSyncChunk,
  ReadingSyncState,
  SubjectId,
} from '../types/curriculum';
import {
  base64WavToBlob,
  buildFloat32WordTimeline,
  buildPcmCalibratedWordTimeline,
  computeSpeakCacheKey,
  getCachedLessonAudio,
  getCachedSpeakAudio,
  parseWavPcmMeta,
  saveCachedLessonAudio,
  saveCachedSpeakAudio,
  sliceWavWithMeta,
  type LessonReadLang,
} from '../utils/audioCache';
import {
  buildSentenceWordTimeline,
  splitArabicIntoSentences,
  tokenizeWords,
} from '../utils/lessonSpeechScript';
import {
  parseQuranReference,
  type QuranReference,
} from '../utils/quranReference';
import {
  getTeacherPersona,
  isArabicDominantText,
  USTAZ_ADLI,
  USTAZAH_FATIMAH,
} from '../utils/teacherPersona';
import { VoiceTutorSection } from './VoiceTutorSection';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export interface ArabicPopupControls {
  replay: () => void;
  skipNext: () => void;
  stop: () => void;
}

interface FloatingMualimWidgetProps {
  subjectId?: SubjectId;
  activeView: AppView;
  currentLessonId: number;
  activeModuleTab: LessonModuleTab;
  selectedVoice: VoiceActorName;
  onChangeVoice: (voice: VoiceActorName) => void;
  arabicSpeakRequest?: {
    id: number;
    text: string;
    titleLabel?: string;
    quranSource?: string;
  } | null;
  popupControlsRef?: React.MutableRefObject<ArabicPopupControls | null>;
  onNavigateLesson: (lessonId: number, tab?: LessonModuleTab) => void;
  onExecuteAgentAction: (action: AgentClientAction) => void;
  onReadingSyncChange?: (sync: ReadingSyncState | null) => void;
  onArabicPopupStateChange?: (popup: ArabicPopupState | null) => void;
}

function getViewLabels(subjectId: SubjectId): Record<AppView, string> {
  return {
    portal: 'Portal Tingkatan 3',
    home: 'Halaman Utama',
    fihris: subjectId === 'nahu' ? 'Kandungan (10 Bab)' : 'Kandungan (15 Bab)',
    lesson: 'Ruang Bacaan Pelajaran',
    exercises: 'Bank Latihan Buku Teks',
    quiz: 'Kad Imbas & Kuiz Kendiri',
    progress: 'Kemajuan & Penanda Buku',
  };
}

function getModuleLabels(subjectId: SubjectId): Record<LessonModuleTab, string> {
  return {
    teks: subjectId === 'nahu' ? 'Modul 1: Teks & Kaidah' : 'Modul 1: Teks & Kosa Kata',
    dalil: subjectId === 'nahu' ? "Modul 2: Nazam & I'rab" : 'Modul 2: Dalil & Pengajaran',
    latihan: subjectId === 'nahu' ? 'Modul 3: Latihan & Tatbiqat' : 'Modul 3: Latihan Kitab',
    kuiz: 'Modul 4: Kad & Kuiz',
    tutor: 'Modul 5: Tutor & Suara',
  };
}

const SoundWaveBars: React.FC<{
  mode: 'talking' | 'listening';
  micLevel?: number;
}> = ({ mode, micLevel = 0 }) => {
  const colorClass = mode === 'talking' ? 'bg-[#14532D]' : 'bg-[#92641E]';
  const delays = ['0ms', '140ms', '280ms', '100ms', '220ms'];
  const baseHeights = [10, 16, 20, 14, 12];

  return (
    <span
      aria-hidden="true"
      className="inline-flex items-end gap-[2.5px] h-5 shrink-0"
    >
      {baseHeights.map((h, i) => {
        const dynamicScale =
          mode === 'listening'
            ? Math.max(0.32, Math.min(1, 0.35 + micLevel * (0.65 + (i % 2) * 0.25)))
            : undefined;
        return (
          <span
            key={i}
            style={{
              height: `${h}px`,
              animationDelay: delays[i],
              transform:
                mode === 'listening' && dynamicScale
                  ? `scaleY(${dynamicScale})`
                  : undefined,
            }}
            className={`w-[3px] rounded-full ${colorClass} ${
              mode === 'talking' ? 'voice-wave-bar' : 'transition-transform duration-100'
            }`}
          />
        );
      })}
    </span>
  );
};

export const FloatingMualimWidget: React.FC<FloatingMualimWidgetProps> = ({
  subjectId = 'akhlak',
  activeView,
  currentLessonId,
  activeModuleTab,
  selectedVoice,
  onChangeVoice,
  arabicSpeakRequest,
  popupControlsRef,
  onNavigateLesson,
  onExecuteAgentAction,
  onReadingSyncChange,
  onArabicPopupStateChange,
}) => {
  const [imgError, setImgError] = useState(false);
  const [hoverOpen, setHoverOpen] = useState(false);
  const [hoverDismissed, setHoverDismissed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quickMenuMinimized, setQuickMenuMinimized] = useState(false);
  const [drawerMode, setDrawerMode] = useState<'text' | 'voice'>('text');

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Audio playback & Loading % progress state
  const [readingLoading, setReadingLoading] = useState(false);
  const [readingPercent, setReadingPercent] = useState<number | null>(null);
  const [readingLabel, setReadingLabel] = useState<string | null>(null);
  const [readingLang, setReadingLang] = useState<LessonReadLang | null>(null);
  const [readingDownloadUrl, setReadingDownloadUrl] = useState<string | null>(null);
  const [isTtsPlaying, setIsTtsPlaying] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);

  const hoverTimeoutRef = useRef<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioObjectUrlRef = useRef<string | null>(null);
  const sliceObjectUrlRef = useRef<string | null>(null);
  const syncRafRef = useRef<number | null>(null);
  const pauseTimerRef = useRef<number | null>(null);
  const playbackSessionRef = useRef<number>(0);
  const lastPopupStateRef = useRef<ArabicPopupState | null>(null);
  const popupStatusMetaRef = useRef<{
    loadingStatus: string;
    loadingPercent: number | null;
  }>({
    loadingStatus: 'Menjana audio suara...',
    loadingPercent: 0,
  });
  const standaloneAudioCacheRef = useRef<
    Map<string, { base64Wav: string; timings: ReadingSyncChunk[] }>
  >(new Map());
  const quranRecitationCacheRef = useRef<
    Map<
      string,
      {
        reciterName: string;
        verses: Array<{
          verseKey: string;
          ayahNumber: number;
          text: string;
          audioMp3Base64: string;
          wordTimings?: Array<{
            wordIdx: number;
            word: string;
            startSec: number;
            endSec: number;
          }>;
        }>;
      }
    >
  >(new Map());
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const emitPopupState = (
    next: Omit<ArabicPopupState, 'loadingStatus' | 'loadingPercent'> &
      Partial<Pick<ArabicPopupState, 'loadingStatus' | 'loadingPercent'>>
  ) => {
    const merged: ArabicPopupState = {
      ...next,
      loadingStatus:
        next.loadingStatus ?? popupStatusMetaRef.current.loadingStatus,
      loadingPercent:
        next.loadingPercent !== undefined
          ? next.loadingPercent
          : popupStatusMetaRef.current.loadingPercent,
    };
    lastPopupStateRef.current = merged;
    onArabicPopupStateChange?.(merged);
  };

  const updatePopupStatusMeta = (
    patch: Partial<{
      loadingStatus: string;
      loadingPercent: number | null;
    }>
  ) => {
    popupStatusMetaRef.current = {
      ...popupStatusMetaRef.current,
      ...patch,
    };
    if (lastPopupStateRef.current?.visible) {
      const updated: ArabicPopupState = {
        ...lastPopupStateRef.current,
        ...popupStatusMetaRef.current,
      };
      lastPopupStateRef.current = updated;
      onArabicPopupStateChange?.(updated);
    }
  };

  const blobToBase64 = (blob: Blob): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const res = typeof reader.result === 'string' ? reader.result : '';
        const idx = res.indexOf(',');
        resolve(idx >= 0 ? res.slice(idx + 1) : res);
      };
      reader.onerror = () => reject(new Error('Gagal membaca fail audio.'));
      reader.readAsDataURL(blob);
    });

  const persona = useMemo(() => getTeacherPersona(selectedVoice), [selectedVoice]);
  const subjectLessons = useMemo(
    () => getLessonsForSubject(subjectId),
    [subjectId]
  );
  const lesson = useMemo(
    () => getLessonForSubject(subjectId, currentLessonId),
    [subjectId, currentLessonId]
  );
  const currentLessonIdx = useMemo(
    () => subjectLessons.findIndex((l) => l.id === lesson.id),
    [subjectLessons, lesson.id]
  );
  const hasPrevChapter = currentLessonIdx > 0;
  const hasNextChapter =
    currentLessonIdx >= 0 && currentLessonIdx < subjectLessons.length - 1;
  const viewLabels = useMemo(() => getViewLabels(subjectId), [subjectId]);
  const moduleLabels = useMemo(() => getModuleLabels(subjectId), [subjectId]);

  useEffect(() => {
    setImgError(false);
  }, [persona.avatarUrl]);

  useEffect(() => {
    setMessages([]);
    setError(null);
  }, [subjectId]);

  const pageContext = useMemo(() => {
    const viewName = viewLabels[activeView];
    const bookLabel =
      subjectId === 'nahu'
        ? 'Kitab Taudhih al-Nahwi (Nahu Tingkatan 3)'
        : 'Kitab Silsilah Durus al-Akhlaq (Akhlak Tingkatan 3)';
    if (activeView === 'lesson') {
      return `Pelajar sedang berada di ${bookLabel} — ${viewName} (${moduleLabels[activeModuleTab]}) bagi Bab ${lesson.numberLabel}: ${lesson.malayTitle} (${lesson.arabicTitle}).`;
    }
    return `Pelajar sedang berada di ${bookLabel} halaman "${viewName}". Bab semasa yang sedang aktif/terakhir dibuka ialah Bab ${lesson.numberLabel}: ${lesson.malayTitle} (${lesson.arabicTitle}).`;
  }, [activeView, activeModuleTab, lesson, subjectId, viewLabels, moduleLabels]);

  const shortContextLabel = useMemo(() => {
    const prefix = subjectId === 'nahu' ? 'Nahu · ' : '';
    if (activeView === 'lesson') {
      return `${prefix}Bab ${lesson.numberLabel} · ${lesson.malayTitle}`;
    }
    return `${prefix}${viewLabels[activeView]} · Bab ${lesson.numberLabel}`;
  }, [activeView, lesson, subjectId, viewLabels]);

  const liveVoice = useLiveVoiceTutor({
    subjectId,
    lessonId: lesson.id,
    pageContext,
    selectedVoice,
    onExecuteAgentAction,
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const clearTimers = () => {
    if (syncRafRef.current) {
      window.cancelAnimationFrame(syncRafRef.current);
      syncRafRef.current = null;
    }
    if (pauseTimerRef.current) {
      window.clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
  };

  const cleanupSliceAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.onplay = null;
      audioRef.current = null;
    }
    if (sliceObjectUrlRef.current) {
      URL.revokeObjectURL(sliceObjectUrlRef.current);
      sliceObjectUrlRef.current = null;
    }
  };

  const stopAudioPlayback = () => {
    playbackSessionRef.current += 1;
    clearTimers();
    cleanupSliceAudio();
    if (audioObjectUrlRef.current) {
      URL.revokeObjectURL(audioObjectUrlRef.current);
      audioObjectUrlRef.current = null;
    }
    if (popupControlsRef) {
      popupControlsRef.current = null;
    }
    setIsTtsPlaying(false);
    setReadingLoading(false);
    setReadingPercent(null);
    setReadingLabel(null);
    setReadingLang(null);
    setReadingDownloadUrl(null);
    setSpeakingMsgId(null);
    lastPopupStateRef.current = null;
    onReadingSyncChange?.(null);
    onArabicPopupStateChange?.(null);
  };

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        window.clearTimeout(hoverTimeoutRef.current);
      }
      stopAudioPlayback();
    };
  }, []);

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      window.clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    if (!drawerOpen && !hoverDismissed) {
      setHoverOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      window.clearTimeout(hoverTimeoutRef.current);
    }
    hoverTimeoutRef.current = window.setTimeout(() => {
      setHoverOpen(false);
      setHoverDismissed(false);
    }, 220);
  };

  const handleMinimizeHoverMenu = () => {
    setHoverOpen(false);
    setHoverDismissed(true);
  };

  const fetchSpeakAudioWithProgress = async (
    text: string,
    voice: VoiceActorName,
    splitSentences: boolean,
    sessionId: number,
    onProgress: (pct: number, status: string) => void
  ): Promise<{
    audioWavBase64: string;
    timings: ReadingSyncChunk[];
    cached: boolean;
  }> => {
    onProgress(10, 'Menjana suara bacaan...');
    const res = await fetch('/api/tutor/speak', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text,
        voice,
        splitSentences,
        stream: true,
      }),
    });

    if (playbackSessionRef.current !== sessionId) {
      throw new Error('SESSION_ABORTED');
    }

    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('text/event-stream') || !res.body) {
      const data = (await res.json()) as {
        audioWavBase64?: string;
        timings?: ReadingSyncChunk[];
        cached?: boolean;
        error?: string;
      };
      if (!res.ok || !data.audioWavBase64) {
        throw new Error(data.error || `Gagal menjana suara ${persona.name}.`);
      }
      onProgress(100, data.cached ? 'Fail audio tersimpan' : 'Penjanaan selesai');
      return {
        audioWavBase64: data.audioWavBase64,
        timings: Array.isArray(data.timings) ? data.timings : [],
        cached: Boolean(data.cached),
      };
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let finalResult: {
      audioWavBase64: string;
      timings: ReadingSyncChunk[];
      cached: boolean;
    } | null = null;

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      if (playbackSessionRef.current !== sessionId) {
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
          audioWavBase64?: string;
          timings?: ReadingSyncChunk[];
          cached?: boolean;
          error?: string;
        };
        if (evt.type === 'progress' && typeof evt.percent === 'number') {
          onProgress(
            evt.percent,
            evt.status || 'Menjana audio suara...'
          );
        } else if (evt.type === 'error') {
          throw new Error(evt.error || `Gagal menjana suara ${persona.name}.`);
        } else if (evt.type === 'complete' && evt.audioWavBase64) {
          onProgress(
            100,
            evt.status || (evt.cached ? 'Audio tersimpan sedia' : 'Penjanaan selesai')
          );
          finalResult = {
            audioWavBase64: evt.audioWavBase64,
            timings: Array.isArray(evt.timings) ? evt.timings : [],
            cached: Boolean(evt.cached),
          };
        }
      }
    }

    if (!finalResult) {
      throw new Error(`Penjanaan suara ${persona.name} tidak selesai.`);
    }
    return finalResult;
  };

  /**
   * Speaks any standalone Arabic text sentence-by-sentence in the Arabic reading popup,
   * opening existing audio from RAM -> IndexedDB -> Server disk automatically.
   */
  const playArabicSentencesPopup = async (
    rawText: string,
    titleLabel = `Bacaan Arab · Bab ${lesson.numberLabel}`,
    msgId?: string
  ) => {
    const cleanInput = rawText
      .replace(/[*_`#]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 1800);
    const fallbackSentences = splitArabicIntoSentences(cleanInput);
    if (fallbackSentences.length === 0) return;

    if (liveVoice.status !== 'idle') {
      liveVoice.stopSession();
    }
    stopAudioPlayback();

    const sessionId = playbackSessionRef.current;
    setError(null);
    if (msgId) setSpeakingMsgId(msgId);
    setReadingLabel(titleLabel);
    setReadingLoading(true);
    setReadingPercent(10);

    popupStatusMetaRef.current = {
      loadingStatus: 'Menyemak simpanan audio...',
      loadingPercent: 10,
    };

    emitPopupState({
      visible: true,
      sentenceText: fallbackSentences[0],
      sentenceIndex: 0,
      totalSentences: fallbackSentences.length,
      activeWordIdx: null,
      isPausingAfterLastWord: false,
      isLoadingAudio: true,
      titleLabel,
    });

    if (popupControlsRef) {
      popupControlsRef.current = {
        replay: () => {},
        skipNext: () => {},
        stop: stopAudioPlayback,
      };
    }

    try {
      const speakKey = await computeSpeakCacheKey(selectedVoice, cleanInput);
      let cachedAudio = standaloneAudioCacheRef.current.get(speakKey);
      if (
        cachedAudio &&
        (!Array.isArray(cachedAudio.timings) ||
          cachedAudio.timings.length === 0 ||
          cachedAudio.timings.some((t) => t.alignedVersion !== 3))
      ) {
        cachedAudio = undefined;
      }

      if (cachedAudio) {
        setReadingPercent(100);
        updatePopupStatusMeta({
          loadingStatus: 'Dibuka daripada memori',
          loadingPercent: 100,
        });
      }

      if (!cachedAudio) {
        const localEntry = await getCachedSpeakAudio(speakKey);
        if (playbackSessionRef.current !== sessionId) return;
        const localValidV3 =
          localEntry?.blob &&
          Array.isArray(localEntry.timings) &&
          localEntry.timings.length > 0 &&
          localEntry.timings.every((t) => t.alignedVersion === 3);

        if (localValidV3 && localEntry?.blob) {
          updatePopupStatusMeta({
            loadingStatus: 'Membuka fail tersimpan...',
            loadingPercent: 75,
          });
          const base64Wav = await blobToBase64(localEntry.blob);
          if (playbackSessionRef.current !== sessionId) return;
          cachedAudio = {
            base64Wav,
            timings: localEntry.timings!,
          };
          standaloneAudioCacheRef.current.set(speakKey, cachedAudio);
          setReadingPercent(100);
          updatePopupStatusMeta({
            loadingStatus: 'Fail tersimpan sedia',
            loadingPercent: 100,
          });
        }
      }

      if (!cachedAudio) {
        const generated = await fetchSpeakAudioWithProgress(
          cleanInput,
          selectedVoice,
          true,
          sessionId,
          (pct, status) => {
            if (playbackSessionRef.current === sessionId) {
              setReadingPercent(pct);
              updatePopupStatusMeta({
                loadingStatus: status,
                loadingPercent: pct,
              });
            }
          }
        );
        if (playbackSessionRef.current !== sessionId) return;

        cachedAudio = {
          base64Wav: generated.audioWavBase64,
          timings: generated.timings,
        };
        standaloneAudioCacheRef.current.set(speakKey, cachedAudio);

        const saveBlob = base64WavToBlob(generated.audioWavBase64);
        await saveCachedSpeakAudio(
          speakKey,
          selectedVoice,
          saveBlob,
          generated.timings
        );
      }

      if (playbackSessionRef.current !== sessionId) return;

      const blob = base64WavToBlob(cachedAudio.base64Wav);
      const masterBuffer = await blob.arrayBuffer();
      if (playbackSessionRef.current !== sessionId) return;

      updatePopupStatusMeta({
        loadingStatus: 'Audio sedia',
        loadingPercent: 100,
      });

      const meta = parseWavPcmMeta(masterBuffer);
      const bytesPerSec =
        meta.sampleRate * meta.channels * Math.max(1, meta.bitsPerSample / 8);
      const totalDuration =
        bytesPerSec > 0 ? meta.dataByteLength / bytesPerSec : 2.5;

      setReadingLoading(false);
      setReadingPercent(null);

      const sentenceTimings: ReadingSyncChunk[] =
        cachedAudio.timings.length > 0
          ? cachedAudio.timings
          : [
              {
                startSec: 0,
                endSec: totalDuration,
                segmentIds: ['speak::0'],
                domId: 'speak',
                wordOffset: 0,
                text: fallbackSentences.join(' '),
              },
            ];

      let currentIdx = 0;

      const playSentenceInterval = async (idx: number) => {
        if (playbackSessionRef.current !== sessionId) return;
        if (idx >= sentenceTimings.length) {
          stopAudioPlayback();
          return;
        }

        clearTimers();
        cleanupSliceAudio();
        currentIdx = idx;

        const chunk = sentenceTimings[idx];
        const { buffer: slicedBuf, actualStartSec } = sliceWavWithMeta(
          masterBuffer,
          chunk.startSec,
          chunk.endSec
        );
        const sentenceWords = tokenizeWords(chunk.text);
        const wordTimings =
          Array.isArray(chunk.wordTimings) &&
          chunk.wordTimings.length === sentenceWords.length
            ? chunk.wordTimings.map((wt) => ({
                ...wt,
                startSec: Math.max(0, wt.startSec - actualStartSec),
                endSec: Math.max(0.04, wt.endSec - actualStartSec),
              }))
            : buildPcmCalibratedWordTimeline(chunk.text, slicedBuf);
        const lastWordIdx = Math.max(0, sentenceWords.length - 1);

        const sliceBlob = new Blob([slicedBuf], { type: 'audio/wav' });
        const sliceUrl = URL.createObjectURL(sliceBlob);
        sliceObjectUrlRef.current = sliceUrl;
        const sliceAudio = new Audio(sliceUrl);
        audioRef.current = sliceAudio;

        emitPopupState({
          visible: true,
          sentenceText: chunk.text,
          sentenceIndex: idx,
          totalSentences: sentenceTimings.length,
          activeWordIdx: 0,
          isPausingAfterLastWord: false,
          isLoadingAudio: false,
          titleLabel,
        });

        if (popupControlsRef) {
          popupControlsRef.current = {
            replay: () => void playSentenceInterval(idx),
            skipNext: () => void playSentenceInterval(idx + 1),
            stop: stopAudioPlayback,
          };
        }

        setIsTtsPlaying(true);

        const finishSentenceWithFourSecondPause = () => {
          if (playbackSessionRef.current !== sessionId) return;
          clearTimers();
          sliceAudio.pause();
          setIsTtsPlaying(false);

          emitPopupState({
            visible: true,
            sentenceText: chunk.text,
            sentenceIndex: idx,
            totalSentences: sentenceTimings.length,
            activeWordIdx: lastWordIdx,
            isPausingAfterLastWord: true,
            isLoadingAudio: false,
            titleLabel,
          });

          pauseTimerRef.current = window.setTimeout(() => {
            if (playbackSessionRef.current !== sessionId) return;
            if (idx + 1 < sentenceTimings.length) {
              void playSentenceInterval(idx + 1);
            } else {
              stopAudioPlayback();
            }
          }, 4000);
        };

        let lastTickMs = 0;
        const tick = (nowMs: number) => {
          if (
            playbackSessionRef.current !== sessionId ||
            audioRef.current !== sliceAudio
          ) {
            return;
          }
          if (sliceAudio.ended) {
            finishSentenceWithFourSecondPause();
            return;
          }

          if (nowMs - lastTickMs >= 40) {
            lastTickMs = nowMs;
            const relSec = Math.max(0, sliceAudio.currentTime);
            let currentWord = 0;
            for (let w = 0; w < wordTimings.length; w += 1) {
              if (wordTimings[w].startSec <= relSec) {
                currentWord = wordTimings[w].wordIdx;
              } else {
                break;
              }
            }
            emitPopupState({
              visible: true,
              sentenceText: chunk.text,
              sentenceIndex: idx,
              totalSentences: sentenceTimings.length,
              activeWordIdx: currentWord,
              isPausingAfterLastWord: false,
              isLoadingAudio: false,
              titleLabel,
            });
          }

          if (!sliceAudio.paused && !sliceAudio.ended) {
            syncRafRef.current = window.requestAnimationFrame(tick);
          }
        };

        sliceAudio.onplay = () => {
          if (playbackSessionRef.current !== sessionId) return;
          syncRafRef.current = window.requestAnimationFrame(tick);
        };

        sliceAudio.onended = () => {
          if (playbackSessionRef.current === sessionId && currentIdx === idx) {
            finishSentenceWithFourSecondPause();
          }
        };

        sliceAudio.onerror = () => {
          if (playbackSessionRef.current === sessionId) {
            stopAudioPlayback();
          }
        };

        await sliceAudio.play();
      };

      await playSentenceInterval(0);
    } catch (err: unknown) {
      if (err instanceof Error && err.message === 'SESSION_ABORTED') return;
      if (playbackSessionRef.current === sessionId) {
        setError(
          err instanceof Error
            ? err.message
            : `Tidak dapat memainkan suara ${persona.name}.`
        );
        stopAudioPlayback();
      }
    }
  };

  /**
   * Plays authentic online Quranic recitation (Al-Quran Cloud / Quran.com Qari MP3)
   * inside the iPad-style Arabic reading popup with live download % and RMS word sync.
   */
  const playQuranRecitationPopup = async (
    quranRef: QuranReference,
    fallbackText: string,
    titleLabel: string
  ) => {
    if (liveVoice.status !== 'idle') {
      liveVoice.stopSession();
    }
    stopAudioPlayback();

    const sessionId = playbackSessionRef.current;
    const reciterDefault = 'Syeikh Mishary Rashid Alafasy';
    const totalAyahs = quranRef.ayahEnd - quranRef.ayahStart + 1;

    setError(null);
    setReadingLabel(titleLabel);
    setReadingLoading(true);
    setReadingPercent(10);

    popupStatusMetaRef.current = {
      loadingStatus: 'Memuat turun bacaan Qari...',
      loadingPercent: 10,
    };

    emitPopupState({
      visible: true,
      sentenceText: fallbackText,
      sentenceIndex: 0,
      totalSentences: Math.max(1, totalAyahs),
      activeWordIdx: null,
      isPausingAfterLastWord: false,
      isLoadingAudio: true,
      reciterName: reciterDefault,
      titleLabel,
    });

    if (popupControlsRef) {
      popupControlsRef.current = {
        replay: () => {},
        skipNext: () => {},
        stop: stopAudioPlayback,
      };
    }

    try {
      const cacheKey = `${quranRef.surah}:${quranRef.ayahStart}-${quranRef.ayahEnd}`;
      let payload = quranRecitationCacheRef.current.get(cacheKey);

      if (payload) {
        setReadingPercent(100);
        updatePopupStatusMeta({
          loadingStatus: 'Bacaan Qari sedia',
          loadingPercent: 100,
        });
      }

      if (!payload) {
        const res = await fetch(
          `/api/quran/recitation?surah=${quranRef.surah}&ayahStart=${quranRef.ayahStart}&ayahEnd=${quranRef.ayahEnd}&stream=1`
        );
        if (playbackSessionRef.current !== sessionId) return;

        const contentType = res.headers.get('content-type') || '';
        let parsedPayload: {
          reciterName?: string;
          verses?: Array<{
            verseKey: string;
            ayahNumber: number;
            text: string;
            audioMp3Base64: string;
            wordTimings?: Array<{
              wordIdx: number;
              word: string;
              startSec: number;
              endSec: number;
            }>;
          }>;
          error?: string;
        } | null = null;

        if (contentType.includes('text/event-stream') && res.body) {
          const reader = res.body.getReader();
          const decoder = new TextDecoder();
          let buffer = '';

          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            if (playbackSessionRef.current !== sessionId) {
              void reader.cancel();
              return;
            }
            buffer += decoder.decode(value, { stream: true });
            const blocks = buffer.split('\n\n');
            buffer = blocks.pop() ?? '';
            for (const block of blocks) {
              const dataLine = block
                .split('\n')
                .find((l) => l.startsWith('data: '));
              if (!dataLine) continue;
              const jsonStr = dataLine.slice(6).trim();
              if (!jsonStr) continue;
              const evt = JSON.parse(jsonStr) as {
                type?: string;
                percent?: number;
                status?: string;
                reciterName?: string;
                verses?: Array<{
                  verseKey: string;
                  ayahNumber: number;
                  text: string;
                  audioMp3Base64: string;
                  wordTimings?: Array<{
                    wordIdx: number;
                    word: string;
                    startSec: number;
                    endSec: number;
                  }>;
                }>;
                error?: string;
              };
              if (evt.type === 'progress' && typeof evt.percent === 'number') {
                setReadingPercent(evt.percent);
                updatePopupStatusMeta({
                  loadingStatus: evt.status || 'Memuat turun bacaan Qari...',
                  loadingPercent: evt.percent,
                });
              } else if (evt.type === 'error') {
                throw new Error(evt.error || 'Gagal memuat turun bacaan Qari.');
              } else if (evt.type === 'complete') {
                setReadingPercent(100);
                updatePopupStatusMeta({
                  loadingStatus: evt.status || 'Bacaan Qari sedia',
                  loadingPercent: 100,
                });
                parsedPayload = evt;
              }
            }
          }
        } else {
          parsedPayload = (await res.json()) as typeof parsedPayload;
        }

        if (
          !res.ok ||
          !parsedPayload ||
          !Array.isArray(parsedPayload.verses) ||
          parsedPayload.verses.length === 0
        ) {
          throw new Error(
            parsedPayload?.error ||
              'Gagal mendapatkan bacaan Al-Quran dalam talian.'
          );
        }

        payload = {
          reciterName: parsedPayload.reciterName || reciterDefault,
          verses: parsedPayload.verses,
        };
        quranRecitationCacheRef.current.set(cacheKey, payload);
      }

      if (playbackSessionRef.current !== sessionId) return;

      const reciterName = payload.reciterName;
      const verses = payload.verses;
      setReadingLoading(false);
      setReadingPercent(null);

      // Decode each MP3 buffer for smooth RMS-calibrated word timings when server wordTimings absent
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const decodeCtx = AudioCtx ? new AudioCtx() : null;

      const preparedVerses = await Promise.all(
        verses.map(async (v) => {
          const binary = atob(v.audioMp3Base64);
          const bytes = new Uint8Array(binary.length);
          for (let i = 0; i < binary.length; i += 1) {
            bytes[i] = binary.charCodeAt(i);
          }
          const displayText = v.text || fallbackText;
          const verseWords = tokenizeWords(displayText);
          let wordTimings: Array<{
            wordIdx: number;
            word: string;
            startSec: number;
            endSec: number;
          }> =
            Array.isArray(v.wordTimings) &&
            v.wordTimings.length === verseWords.length
              ? v.wordTimings
              : [];

          if (wordTimings.length === 0 && decodeCtx) {
            try {
              const decoded = await decodeCtx.decodeAudioData(
                bytes.buffer.slice(0)
              );
              wordTimings = buildFloat32WordTimeline(
                displayText,
                decoded.getChannelData(0),
                decoded.sampleRate
              );
            } catch {
              wordTimings = [];
            }
          }

          return {
            displayText,
            mp3Bytes: bytes,
            wordTimings,
          };
        })
      );

      if (decodeCtx && decodeCtx.state !== 'closed') {
        void decodeCtx.close().catch(() => {});
      }

      if (playbackSessionRef.current !== sessionId) return;

      let currentIdx = 0;

      const playAyahAt = async (idx: number) => {
        if (playbackSessionRef.current !== sessionId) return;
        if (idx >= preparedVerses.length) {
          stopAudioPlayback();
          return;
        }

        clearTimers();
        cleanupSliceAudio();
        currentIdx = idx;

        const verseItem = preparedVerses[idx];
        const mp3Blob = new Blob([verseItem.mp3Bytes], { type: 'audio/mpeg' });
        const mp3Url = URL.createObjectURL(mp3Blob);
        sliceObjectUrlRef.current = mp3Url;
        const ayahAudio = new Audio(mp3Url);
        audioRef.current = ayahAudio;

        const sentenceWords = tokenizeWords(verseItem.displayText);
        const lastWordIdx = Math.max(0, sentenceWords.length - 1);
        let activeTimings = verseItem.wordTimings;

        emitPopupState({
          visible: true,
          sentenceText: verseItem.displayText,
          sentenceIndex: idx,
          totalSentences: preparedVerses.length,
          activeWordIdx: 0,
          isPausingAfterLastWord: false,
          isLoadingAudio: false,
          reciterName,
          titleLabel,
        });

        if (popupControlsRef) {
          popupControlsRef.current = {
            replay: () => void playAyahAt(idx),
            skipNext: () => void playAyahAt(idx + 1),
            stop: stopAudioPlayback,
          };
        }

        setIsTtsPlaying(true);

        const finishAyahWithPause = () => {
          if (playbackSessionRef.current !== sessionId) return;
          clearTimers();
          ayahAudio.pause();
          setIsTtsPlaying(false);

          emitPopupState({
            visible: true,
            sentenceText: verseItem.displayText,
            sentenceIndex: idx,
            totalSentences: preparedVerses.length,
            activeWordIdx: lastWordIdx,
            isPausingAfterLastWord: true,
            isLoadingAudio: false,
            reciterName,
            titleLabel,
          });

          pauseTimerRef.current = window.setTimeout(() => {
            if (playbackSessionRef.current !== sessionId) return;
            if (idx + 1 < preparedVerses.length) {
              void playAyahAt(idx + 1);
            } else {
              stopAudioPlayback();
            }
          }, 4000);
        };

        let lastTickMs = 0;
        const tick = (nowMs: number) => {
          if (
            playbackSessionRef.current !== sessionId ||
            audioRef.current !== ayahAudio
          ) {
            return;
          }
          if (ayahAudio.ended) {
            finishAyahWithPause();
            return;
          }

          if (
            activeTimings.length === 0 &&
            Number.isFinite(ayahAudio.duration) &&
            ayahAudio.duration > 0
          ) {
            activeTimings = buildSentenceWordTimeline(
              verseItem.displayText,
              ayahAudio.duration
            );
          }

          if (nowMs - lastTickMs >= 40) {
            lastTickMs = nowMs;
            const relSec = Math.max(0, ayahAudio.currentTime);
            let currentWord = 0;
            for (let w = 0; w < activeTimings.length; w += 1) {
              if (activeTimings[w].startSec <= relSec) {
                currentWord = activeTimings[w].wordIdx;
              } else {
                break;
              }
            }
            emitPopupState({
              visible: true,
              sentenceText: verseItem.displayText,
              sentenceIndex: idx,
              totalSentences: preparedVerses.length,
              activeWordIdx: currentWord,
              isPausingAfterLastWord: false,
              isLoadingAudio: false,
              reciterName,
              titleLabel,
            });
          }

          if (!ayahAudio.paused && !ayahAudio.ended) {
            syncRafRef.current = window.requestAnimationFrame(tick);
          }
        };

        ayahAudio.onplay = () => {
          if (playbackSessionRef.current !== sessionId) return;
          syncRafRef.current = window.requestAnimationFrame(tick);
        };

        ayahAudio.onended = () => {
          if (playbackSessionRef.current === sessionId && currentIdx === idx) {
            finishAyahWithPause();
          }
        };

        ayahAudio.onerror = () => {
          if (playbackSessionRef.current === sessionId) {
            stopAudioPlayback();
          }
        };

        await ayahAudio.play();
      };

      await playAyahAt(0);
    } catch {
      // Fallback cleanly to AI TTS if online Quranic audio is unavailable
      if (playbackSessionRef.current === sessionId) {
        await playArabicSentencesPopup(fallbackText, titleLabel);
      }
    }
  };

  // Triggered when user clicks a speaker icon on an Arabic block in LessonWorkspaceView or TutorPanel
  useEffect(() => {
    if (!arabicSpeakRequest) return;
    const label =
      arabicSpeakRequest.titleLabel ?? `Bacaan Arab · Bab ${lesson.numberLabel}`;
    const quranRef = arabicSpeakRequest.quranSource
      ? parseQuranReference(arabicSpeakRequest.quranSource)
      : null;

    if (quranRef) {
      void playQuranRecitationPopup(quranRef, arabicSpeakRequest.text, label);
      return;
    }

    void playArabicSentencesPopup(arabicSpeakRequest.text, label);
  }, [arabicSpeakRequest?.id]);

  const playTtsText = async (text: string, label: string, msgId?: string) => {
    if (isArabicDominantText(text)) {
      await playArabicSentencesPopup(text, label, msgId);
      return;
    }

    if (liveVoice.status !== 'idle') {
      liveVoice.stopSession();
    }
    stopAudioPlayback();

    const sessionId = playbackSessionRef.current;
    setError(null);
    setReadingLoading(true);
    setReadingPercent(15);
    setReadingLabel(label);
    if (msgId) {
      setSpeakingMsgId(msgId);
    }

    try {
      const normalizedText = text
        .replace(/[*_`#]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 1800);
      const speakKey = await computeSpeakCacheKey(selectedVoice, normalizedText);
      let base64Wav = standaloneAudioCacheRef.current.get(speakKey)?.base64Wav;

      if (!base64Wav) {
        const localEntry = await getCachedSpeakAudio(speakKey);
        if (playbackSessionRef.current !== sessionId) return;
        if (localEntry?.blob) {
          base64Wav = await blobToBase64(localEntry.blob);
          standaloneAudioCacheRef.current.set(speakKey, {
            base64Wav,
            timings: [],
          });
        }
      }

      if (!base64Wav) {
        const generated = await fetchSpeakAudioWithProgress(
          normalizedText,
          selectedVoice,
          false,
          sessionId,
          (pct) => {
            if (playbackSessionRef.current === sessionId) {
              setReadingPercent(pct);
            }
          }
        );
        if (playbackSessionRef.current !== sessionId) return;
        base64Wav = generated.audioWavBase64;
        standaloneAudioCacheRef.current.set(speakKey, {
          base64Wav,
          timings: [],
        });
        await saveCachedSpeakAudio(
          speakKey,
          selectedVoice,
          base64WavToBlob(base64Wav)
        );
      }

      if (playbackSessionRef.current !== sessionId || !base64Wav) return;

      setReadingPercent(100);
      const audio = new Audio(`data:audio/wav;base64,${base64Wav}`);
      audioRef.current = audio;
      setIsTtsPlaying(true);
      audio.onended = () => {
        if (playbackSessionRef.current === sessionId) stopAudioPlayback();
      };
      audio.onerror = () => {
        if (playbackSessionRef.current === sessionId) stopAudioPlayback();
      };
      await audio.play();
    } catch (err: unknown) {
      if (err instanceof Error && err.message === 'SESSION_ABORTED') return;
      if (playbackSessionRef.current === sessionId) {
        setError(
          err instanceof Error
            ? err.message
            : `Tidak dapat memainkan suara ${persona.name}.`
        );
        stopAudioPlayback();
      }
    } finally {
      if (playbackSessionRef.current === sessionId) {
        setReadingLoading(false);
        setReadingPercent(null);
      }
    }
  };

  const fetchLessonAudioWithProgress = async (
    targetSubjectId: SubjectId,
    lessonId: number,
    voice: VoiceActorName,
    lang: LessonReadLang,
    onProgress?: (percent: number) => void
  ): Promise<{
    audioWavBase64: string;
    timings: ReadingSyncChunk[];
    cached: boolean;
  }> => {
    setReadingPercent(0);
    onProgress?.(0);
    const res = await fetch('/api/tutor/read-lesson', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        subjectId: targetSubjectId,
        lessonId,
        voice,
        language: lang,
        stream: true,
      }),
    });

    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('text/event-stream') || !res.body) {
      const data = (await res.json()) as {
        audioWavBase64?: string;
        timings?: ReadingSyncChunk[];
        cached?: boolean;
        error?: string;
      };
      if (!res.ok || !data.audioWavBase64) {
        throw new Error(data.error || 'Gagal menjana audio penuh pelajaran.');
      }
      setReadingPercent(100);
      onProgress?.(100);
      return {
        audioWavBase64: data.audioWavBase64,
        timings: Array.isArray(data.timings) ? data.timings : [],
        cached: Boolean(data.cached),
      };
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let finalResult: {
      audioWavBase64: string;
      timings: ReadingSyncChunk[];
      cached: boolean;
    } | null = null;

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n\n');
      buffer = lines.pop() ?? '';

      for (const block of lines) {
        const dataLine = block
          .split('\n')
          .find((l) => l.startsWith('data: '));
        if (!dataLine) continue;
        const jsonStr = dataLine.slice(6).trim();
        if (!jsonStr) continue;
        const evt = JSON.parse(jsonStr) as {
          type?: string;
          percent?: number;
          audioWavBase64?: string;
          timings?: ReadingSyncChunk[];
          cached?: boolean;
          error?: string;
        };

        if (evt.type === 'progress' && typeof evt.percent === 'number') {
          setReadingPercent(evt.percent);
          onProgress?.(evt.percent);
        } else if (evt.type === 'error') {
          throw new Error(evt.error || 'Gagal menjana audio penuh pelajaran.');
        } else if (evt.type === 'complete' && evt.audioWavBase64) {
          setReadingPercent(100);
          onProgress?.(100);
          finalResult = {
            audioWavBase64: evt.audioWavBase64,
            timings: Array.isArray(evt.timings) ? evt.timings : [],
            cached: Boolean(evt.cached),
          };
        }
      }
    }

    if (!finalResult) {
      throw new Error('Penjanaan audio penuh pelajaran tidak selesai.');
    }
    return finalResult;
  };

  const playFullLessonFromLocalCache = async (lang: LessonReadLang) => {
    if (liveVoice.status !== 'idle') {
      liveVoice.stopSession();
    }
    stopAudioPlayback();

    const sessionId = playbackSessionRef.current;
    const targetSubjectId = subjectId;
    const targetLessonId = lesson.id;
    const targetLessonNumber = lesson.numberLabel;
    const targetLessonTitle = lesson.malayTitle;
    const langDisplay = lang === 'ar' ? 'Arab' : 'Melayu';

    setError(null);
    setReadingLoading(true);
    setReadingPercent(0);
    setReadingLang(lang);
    setReadingLabel(
      `Menjana suara (${langDisplay}) Bab ${targetLessonNumber}...`
    );

    try {
      const cachedEntry = await getCachedLessonAudio(
        targetLessonId,
        selectedVoice,
        lang,
        targetSubjectId
      );
      const validCachedEntry =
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

      let blob = validCachedEntry?.blob ?? null;
      let timings: ReadingSyncChunk[] = validCachedEntry?.timings ?? [];
      let fromLocalCache = Boolean(blob);
      const loadingTitle = `Bab ${targetLessonNumber}: ${targetLessonTitle}`;

      if (blob) {
        popupStatusMetaRef.current = {
          loadingStatus: 'Fail bab tersimpan sedia',
          loadingPercent: 100,
        };
      }

      if (!blob) {
        if (lang === 'ar') {
          popupStatusMetaRef.current = {
            loadingStatus: 'Menjana & memuat turun audio bab...',
            loadingPercent: 0,
          };
          emitPopupState({
            visible: true,
            sentenceText: lesson.arabicTitle,
            sentenceIndex: 0,
            totalSentences: Math.max(1, lesson.sections.length),
            activeWordIdx: null,
            isPausingAfterLastWord: false,
            isLoadingAudio: true,
            titleLabel: loadingTitle,
          });
          if (popupControlsRef) {
            popupControlsRef.current = {
              replay: () => {},
              skipNext: () => {},
              stop: stopAudioPlayback,
            };
          }
        }

        const fetched = await fetchLessonAudioWithProgress(
          targetSubjectId,
          targetLessonId,
          selectedVoice,
          lang,
          (pct) => {
            if (lang === 'ar' && playbackSessionRef.current === sessionId) {
              updatePopupStatusMeta({
                loadingStatus:
                  pct < 100
                    ? 'Menjana & memuat turun audio bab...'
                    : 'Menyediakan main balik audio...',
                loadingPercent: pct,
              });
            }
          }
        );
        if (playbackSessionRef.current !== sessionId) return;
        blob = base64WavToBlob(fetched.audioWavBase64);
        timings = fetched.timings;
        await saveCachedLessonAudio(
          targetLessonId,
          selectedVoice,
          blob,
          lang,
          timings,
          targetSubjectId
        );
        fromLocalCache = fetched.cached;
      } else {
        setReadingPercent(100);
      }

      if (playbackSessionRef.current !== sessionId) return;

      const objectUrl = URL.createObjectURL(blob);
      audioObjectUrlRef.current = objectUrl;
      setReadingDownloadUrl(objectUrl);
      setReadingLoading(false);
      setReadingPercent(null);
      setReadingLabel(
        fromLocalCache
          ? `Bacaan ${langDisplay} Bab ${targetLessonNumber} · Simpanan Lokal`
          : `Bacaan ${langDisplay} Bab ${targetLessonNumber} · Disimpan`
      );

      // Arabic Full Lesson: Slice each sentence into an isolated WAV with aligned karaoke sync,
      // pause 4 seconds after the last word, and transition cleanly without unmounting the popup.
      if (lang === 'ar' && timings.length > 0) {
        const masterBuffer = await blob.arrayBuffer();
        if (playbackSessionRef.current !== sessionId) return;

        const masterMeta = parseWavPcmMeta(masterBuffer);
        const masterBytesPerSec =
          masterMeta.sampleRate *
          masterMeta.channels *
          Math.max(1, masterMeta.bitsPerSample / 8);
        const masterDuration =
          masterBytesPerSec > 0
            ? masterMeta.dataByteLength / masterBytesPerSec
            : 0;

        const titleLabel = `Bab ${targetLessonNumber}: ${targetLessonTitle}`;
        let currentIdx = 0;

        const playArabicChunk = async (idx: number) => {
          if (playbackSessionRef.current !== sessionId) return;
          if (idx >= timings.length) {
            stopAudioPlayback();
            return;
          }
          clearTimers();
          cleanupSliceAudio();
          currentIdx = idx;

          const chunk = timings[idx];
          const { buffer: slicedBuf, actualStartSec } = sliceWavWithMeta(
            masterBuffer,
            chunk.startSec,
            chunk.endSec
          );
          const sentenceWords = tokenizeWords(chunk.text);
          const localTimeline =
            Array.isArray(chunk.wordTimings) &&
            chunk.wordTimings.length === sentenceWords.length
              ? chunk.wordTimings.map((wt) => ({
                  ...wt,
                  startSec: Math.max(0, wt.startSec - actualStartSec),
                  endSec: Math.max(0.04, wt.endSec - actualStartSec),
                }))
              : buildPcmCalibratedWordTimeline(chunk.text, slicedBuf);
          const lastWordIdx = Math.max(0, sentenceWords.length - 1);

          const sliceBlob = new Blob([slicedBuf], { type: 'audio/wav' });
          const sliceUrl = URL.createObjectURL(sliceBlob);
          sliceObjectUrlRef.current = sliceUrl;
          const sliceAudio = new Audio(sliceUrl);
          audioRef.current = sliceAudio;

          emitPopupState({
            visible: true,
            sentenceText: chunk.text,
            sentenceIndex: idx,
            totalSentences: timings.length,
            activeWordIdx: 0,
            isPausingAfterLastWord: false,
            isLoadingAudio: false,
            titleLabel,
          });

          if (popupControlsRef) {
            popupControlsRef.current = {
              replay: () => void playArabicChunk(idx),
              skipNext: () => void playArabicChunk(idx + 1),
              stop: stopAudioPlayback,
            };
          }

          setIsTtsPlaying(true);

          const finishSentenceWithFourSecondPause = () => {
            if (playbackSessionRef.current !== sessionId) return;
            clearTimers();
            sliceAudio.pause();
            setIsTtsPlaying(false);

            emitPopupState({
              visible: true,
              sentenceText: chunk.text,
              sentenceIndex: idx,
              totalSentences: timings.length,
              activeWordIdx: lastWordIdx,
              isPausingAfterLastWord: true,
              isLoadingAudio: false,
              titleLabel,
            });

            onReadingSyncChange?.({
              active: true,
              subjectId: targetSubjectId,
              lessonId: targetLessonId,
              lang: 'ar',
              currentTimeSec: Math.max(chunk.startSec, chunk.endSec - 0.01),
              durationSec: masterDuration,
              timings,
              forcedChunkIdx: idx,
              forcedLastWord: true,
            });

            pauseTimerRef.current = window.setTimeout(() => {
              if (playbackSessionRef.current !== sessionId) return;
              if (idx + 1 < timings.length) {
                void playArabicChunk(idx + 1);
              } else {
                stopAudioPlayback();
              }
            }, 4000);
          };

          let lastTickMs = 0;
          const arSyncTick = (nowMs: number) => {
            if (
              playbackSessionRef.current !== sessionId ||
              audioRef.current !== sliceAudio
            ) {
              return;
            }
            if (sliceAudio.ended) {
              finishSentenceWithFourSecondPause();
              return;
            }

            if (nowMs - lastTickMs >= 40) {
              lastTickMs = nowMs;
              const relSec = Math.max(0, sliceAudio.currentTime);
              let activeLocalIdx = 0;
              for (let w = 0; w < localTimeline.length; w += 1) {
                if (localTimeline[w].startSec <= relSec) {
                  activeLocalIdx = localTimeline[w].wordIdx;
                } else {
                  break;
                }
              }

              emitPopupState({
                visible: true,
                sentenceText: chunk.text,
                sentenceIndex: idx,
                totalSentences: timings.length,
                activeWordIdx: activeLocalIdx,
                isPausingAfterLastWord: false,
                isLoadingAudio: false,
                titleLabel,
              });

              onReadingSyncChange?.({
                active: true,
                subjectId: targetSubjectId,
                lessonId: targetLessonId,
                lang: 'ar',
                currentTimeSec: Math.min(chunk.endSec, chunk.startSec + relSec),
                durationSec: masterDuration,
                timings,
              });
            }

            if (!sliceAudio.paused && !sliceAudio.ended) {
              syncRafRef.current = window.requestAnimationFrame(arSyncTick);
            }
          };

          sliceAudio.onplay = () => {
            if (playbackSessionRef.current !== sessionId) return;
            syncRafRef.current = window.requestAnimationFrame(arSyncTick);
          };
          sliceAudio.onended = () => {
            if (
              playbackSessionRef.current === sessionId &&
              currentIdx === idx
            ) {
              finishSentenceWithFourSecondPause();
            }
          };
          sliceAudio.onerror = () => {
            if (playbackSessionRef.current === sessionId) {
              stopAudioPlayback();
            }
          };

          await sliceAudio.play();
        };

        await playArabicChunk(0);
        return;
      }

      const audio = new Audio(objectUrl);
      audioRef.current = audio;

      // Malay Full Lesson: Smooth continuous karaoke sync across all text segments
      setIsTtsPlaying(true);
      let lastTickMs = 0;
      const syncTick = (nowMs: number) => {
        if (
          playbackSessionRef.current !== sessionId ||
          audioRef.current !== audio ||
          audio.ended
        ) {
          return;
        }
        if (nowMs - lastTickMs >= 45) {
          lastTickMs = nowMs;
          onReadingSyncChange?.({
            active: true,
            subjectId: targetSubjectId,
            lessonId: targetLessonId,
            lang: 'ms',
            currentTimeSec: audio.currentTime,
            durationSec: Number.isFinite(audio.duration) ? audio.duration : 0,
            timings,
          });
        }
        if (!audio.paused && !audio.ended) {
          syncRafRef.current = window.requestAnimationFrame(syncTick);
        }
      };

      audio.onplay = () => {
        syncRafRef.current = window.requestAnimationFrame(syncTick);
      };
      audio.onended = () => {
        if (playbackSessionRef.current === sessionId) stopAudioPlayback();
      };
      audio.onerror = () => {
        if (playbackSessionRef.current === sessionId) stopAudioPlayback();
      };
      await audio.play();
    } catch (err: unknown) {
      if (playbackSessionRef.current === sessionId) {
        setError(
          err instanceof Error
            ? err.message
            : 'Tidak dapat memainkan audio penuh pelajaran.'
        );
        stopAudioPlayback();
      }
    }
  };

  const sendExplainRequest = async (
    questionText: string,
    options?: { speakReply?: boolean; speechStatusLabel?: string }
  ) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    setError(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };
    const priorHistory = messages;
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    if (options?.speakReply) {
      setReadingLabel(`Menyediakan jawapan ${persona.name}...`);
    }

    try {
      const res = await fetch('/api/tutor/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjectId,
          lessonId: lesson.id,
          question: trimmed,
          pageContext,
          teacherName: persona.name,
          teacherGender: persona.gender,
          history: priorHistory.slice(-6).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });
      const data = (await res.json()) as {
        answer?: string;
        clientActions?: AgentClientAction[];
        error?: string;
      };
      if (!res.ok || !data.answer) {
        throw new Error(data.error || `Gagal menghubungi ${persona.name}.`);
      }

      if (Array.isArray(data.clientActions)) {
        for (const action of data.clientActions) {
          onExecuteAgentAction(action);
        }
      }

      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: data.answer,
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setLoading(false);

      if (options?.speakReply) {
        await playTtsText(
          data.answer,
          options.speechStatusLabel ??
            `${persona.name} menerangkan Bab ${lesson.numberLabel}`,
          assistantMsg.id
        );
      }
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : `Ralat rangkaian semasa menghubungi ${persona.name}.`
      );
      setReadingLabel(null);
    } finally {
      setLoading(false);
    }
  };

  const handleStartCompactVoiceTalk = () => {
    setHoverOpen(false);
    setHoverDismissed(true);
    stopAudioPlayback();
    void liveVoice.startSession(true);
  };

  const handleActionExplain = () => {
    setHoverOpen(false);
    setHoverDismissed(true);
    setDrawerOpen(false);
    const prompt =
      activeView === 'lesson'
        ? `Jelaskan pelajaran ini (Bab ${lesson.numberLabel}: ${lesson.malayTitle} / ${lesson.arabicTitle}) serta maksud utama ${moduleLabels[activeModuleTab]} dengan jelas dan ringkas supaya mudah didengar.`
        : `Jelaskan pelajaran semasa iaitu Bab ${lesson.numberLabel}: ${lesson.malayTitle} (${lesson.arabicTitle}) dengan ringkas supaya mudah didengar.`;
    void sendExplainRequest(prompt, {
      speakReply: true,
      speechStatusLabel: `${persona.name} menerangkan Bab ${lesson.numberLabel}`,
    });
  };

  const handleActionReadText = (lang: LessonReadLang) => {
    setHoverOpen(false);
    setHoverDismissed(true);
    setDrawerOpen(false);
    if ((readingLabel || readingLoading) && readingLang === lang) {
      stopAudioPlayback();
      return;
    }
    if (
      activeView !== 'lesson' ||
      (activeModuleTab !== 'teks' && activeModuleTab !== 'dalil')
    ) {
      onNavigateLesson(lesson.id, 'teks');
    }
    void playFullLessonFromLocalCache(lang);
  };

  const handleActionSummary = () => {
    setHoverOpen(false);
    setHoverDismissed(true);
    setDrawerOpen(false);
    const detailRef =
      subjectId === 'nahu'
        ? "satu bait Alfiyah atau contoh I'rab utama"
        : 'satu dalil utama';
    void sendExplainRequest(
      `Berikan ringkasan padat untuk Bab ${lesson.numberLabel}: ${lesson.malayTitle} (${lesson.arabicTitle}) berserta ${detailRef} secara ringkas dan jelas.`,
      {
        speakReply: true,
        speechStatusLabel: `Ringkasan Bab ${lesson.numberLabel}`,
      }
    );
  };

  const handleActionQA = () => {
    setHoverOpen(false);
    setHoverDismissed(true);
    setDrawerOpen(false);
    void sendExplainRequest(
      `Mari kita buat sesi soal jawab untuk Bab ${lesson.numberLabel}: ${lesson.malayTitle}. Ajukan satu soalan ringkas sahaja dahulu kepada saya dan tunggu jawapan saya.`,
      {
        speakReply: true,
        speechStatusLabel: `Soal jawab Bab ${lesson.numberLabel}`,
      }
    );
  };

  const handleNextChapter = () => {
    if (hasNextChapter) {
      setHoverOpen(false);
      setHoverDismissed(true);
      onNavigateLesson(
        subjectLessons[currentLessonIdx + 1].id,
        activeView === 'lesson' ? activeModuleTab : 'teks'
      );
    }
  };

  const handlePrevChapter = () => {
    if (hasPrevChapter) {
      setHoverOpen(false);
      setHoverDismissed(true);
      onNavigateLesson(
        subjectLessons[currentLessonIdx - 1].id,
        activeView === 'lesson' ? activeModuleTab : 'teks'
      );
    }
  };

  const handleSwitchTeacherPersona = (gender: 'male' | 'female') => {
    const nextVoice =
      gender === 'female' ? USTAZAH_FATIMAH.defaultVoice : USTAZ_ADLI.defaultVoice;
    if (nextVoice === selectedVoice) return;
    stopAudioPlayback();
    if (liveVoice.status !== 'idle') {
      liveVoice.stopSession();
    }
    onChangeVoice(nextVoice);
  };

  const renderAvatarImage = (sizeClass: string) =>
    !imgError ? (
      <img
        src={persona.avatarUrl}
        alt={`${persona.name} — Guru Akhlak`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${sizeClass} object-cover object-top`}
      />
    ) : (
      <div className={`${sizeClass} flex items-center justify-center bg-[#F4EFE4] text-xs font-bold text-[#14532D]`}>
        {persona.gender === 'female' ? 'UF' : 'UA'}
      </div>
    );

  const isModelTalking = isTtsPlaying || liveVoice.isSpeaking;
  const isDownloadingOrPreparing =
    loading || readingLoading || liveVoice.status === 'connecting';
  const isListeningUser =
    liveVoice.status === 'live' &&
    liveVoice.micActive &&
    !liveVoice.muted &&
    !liveVoice.isSpeaking;
  const hasCompactActivity =
    !drawerOpen &&
    (isModelTalking ||
      isDownloadingOrPreparing ||
      liveVoice.status !== 'idle' ||
      Boolean(readingLabel) ||
      Boolean(liveVoice.error) ||
      Boolean(error));

  const compactStatusTitle = isDownloadingOrPreparing
    ? liveVoice.status === 'connecting'
      ? 'Menyambung suara...'
      : loading
      ? 'Menyediakan jawapan...'
      : readingPercent !== null
      ? `Menjana suara · Loading ${readingPercent}%`
      : 'Menjana suara · Loading...'
    : isModelTalking
    ? readingLabel || `${persona.name} sedang bercakap · Bab ${lesson.numberLabel}`
    : isListeningUser
    ? 'Mendengar suara anda...'
    : liveVoice.status === 'live' && liveVoice.muted
    ? 'Mikrofon disenyapkan'
    : liveVoice.status === 'live'
    ? 'Mod dengar aktif'
    : readingLabel || 'Sedia membantu';

  return (
    <div
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Expanded Floating Teacher Drawer */}
      {drawerOpen && (
        <section
          aria-label={`Pembantu Guru ${persona.name}`}
          className="w-[min(94vw,430px)] max-h-[80vh] flex flex-col rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] shadow-2xl overflow-hidden"
        >
          {/* Drawer Header with Teacher Portrait & Switch */}
          <div className="border-b border-[#E5DEC9] bg-[#FBF8F1] px-4 py-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-11 w-11 rounded-full border border-[#E5DEC9] bg-[#F4EFE4] overflow-hidden shrink-0">
                  {renderAvatarImage('h-full w-full')}
                </div>
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold text-[#1F1D1A] truncate">
                    {persona.name}
                  </p>
                  <p className="text-[11px] text-[#92641E] truncate">
                    {shortContextLabel}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <div className="inline-flex items-center rounded-lg border border-[#E5DEC9] bg-[#F4EFE4] p-0.5">
                  <button
                    type="button"
                    onClick={() => setDrawerMode('text')}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      drawerMode === 'text'
                        ? 'bg-[#FFFFFF] text-[#1F1D1A] shadow-xs'
                        : 'text-[#625B4F]'
                    }`}
                  >
                    Teks
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      stopAudioPlayback();
                      setDrawerMode('voice');
                    }}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      drawerMode === 'voice'
                        ? 'bg-[#14532D] text-[#FBF8F1] shadow-xs'
                        : 'text-[#625B4F]'
                    }`}
                  >
                    <Mic className="h-3 w-3" aria-hidden="true" />
                    <span>Suara</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  title={`Minimumkan panel ${persona.name}`}
                  aria-label={`Minimumkan panel ${persona.name}`}
                  className="rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] p-1.5 text-[#625B4F] hover:text-[#1F1D1A] cursor-pointer"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  title={`Tutup panel ${persona.name}`}
                  aria-label={`Tutup panel ${persona.name}`}
                  className="rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] p-1.5 text-[#625B4F] hover:text-[#1F1D1A] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Teacher Selector Row (Ustaz Adli / Ustazah Fatimah) */}
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="text-[#625B4F] font-medium">Guru Mengajar:</span>
              <div className="inline-flex items-center gap-1 rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] p-0.5">
                <button
                  type="button"
                  onClick={() => handleSwitchTeacherPersona('male')}
                  className={`rounded-md px-2 py-0.5 font-medium cursor-pointer ${
                    persona.gender === 'male'
                      ? 'bg-[#14532D] text-[#FBF8F1]'
                      : 'text-[#625B4F] hover:text-[#1F1D1A]'
                  }`}
                >
                  Ustaz Adli
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchTeacherPersona('female')}
                  className={`rounded-md px-2 py-0.5 font-medium cursor-pointer ${
                    persona.gender === 'female'
                      ? 'bg-[#14532D] text-[#FBF8F1]'
                      : 'text-[#625B4F] hover:text-[#1F1D1A]'
                  }`}
                >
                  Ustazah Fatimah
                </button>
              </div>
            </div>
          </div>

          {/* Context Quick-Action Strip inside drawer */}
          <div className="border-b border-[#E5DEC9] bg-[#FFFFFF] px-3 py-1.5">
            {quickMenuMinimized ? (
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-[#625B4F]">
                  Pilihan menu pantas diminimumkan
                </span>
                <button
                  type="button"
                  onClick={() => setQuickMenuMinimized(false)}
                  className="inline-flex items-center gap-1 rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2 py-0.5 text-[11px] font-medium text-[#14532D] hover:bg-[#F4EFE4] cursor-pointer"
                >
                  <ChevronDown className="h-3 w-3" aria-hidden="true" />
                  <span>Buka Menu</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <div className="flex-1 flex items-center gap-1.5 overflow-x-auto py-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerMode('text');
                      void sendExplainRequest(
                        `Jelaskan pelajaran ini (Bab ${lesson.numberLabel}: ${lesson.malayTitle} / ${lesson.arabicTitle}) serta maksud utama ${moduleLabels[activeModuleTab]} dengan jelas.`
                      );
                    }}
                    className="rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2.5 py-1 text-[11px] font-medium text-[#1F1D1A] hover:border-[#14532D] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Jelaskan
                  </button>
                  <button
                    type="button"
                    onClick={() => handleActionReadText('ms')}
                    className="rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2.5 py-1 text-[11px] font-medium text-[#1F1D1A] hover:border-[#14532D] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {readingLabel && readingLang === 'ms'
                      ? 'Henti Melayu'
                      : 'Baca Teks Melayu'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleActionReadText('ar')}
                    className="rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2.5 py-1 text-[11px] font-medium text-[#1F1D1A] hover:border-[#14532D] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {readingLabel && readingLang === 'ar'
                      ? 'Henti Arab'
                      : 'Baca Teks Arab'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerMode('text');
                      const detailRef =
                        subjectId === 'nahu'
                          ? "satu bait Alfiyah atau contoh I'rab utama"
                          : 'satu dalil utama';
                      void sendExplainRequest(
                        `Berikan ringkasan padat dan tersusun dalam bentuk isi penting untuk Bab ${lesson.numberLabel}: ${lesson.malayTitle} (${lesson.arabicTitle}) berserta ${detailRef}.`
                      );
                    }}
                    className="rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2.5 py-1 text-[11px] font-medium text-[#1F1D1A] hover:border-[#14532D] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Ringkasan
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerMode('text');
                      void sendExplainRequest(
                        `Mari kita buat sesi soal jawab untuk Bab ${lesson.numberLabel}: ${lesson.malayTitle}. Ajukan satu soalan ringkas dahulu kepada saya dan tunggu jawapan saya.`
                      );
                    }}
                    className="rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2.5 py-1 text-[11px] font-medium text-[#1F1D1A] hover:border-[#14532D] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Soal Jawab
                  </button>
                  <button
                    type="button"
                    disabled={!hasPrevChapter}
                    onClick={handlePrevChapter}
                    className="rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2 py-1 text-[11px] font-medium text-[#1F1D1A] hover:border-[#14532D] disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Bab Sebelum
                  </button>
                  <button
                    type="button"
                    disabled={!hasNextChapter}
                    onClick={handleNextChapter}
                    className="rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2 py-1 text-[11px] font-medium text-[#1F1D1A] hover:border-[#14532D] disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Bab Selepas
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setQuickMenuMinimized(true)}
                  title="Minimumkan menu pantas"
                  aria-label="Minimumkan menu pantas"
                  className="rounded-md border border-[#E5DEC9] bg-[#FBF8F1] p-1 text-[#625B4F] hover:text-[#1F1D1A] shrink-0 cursor-pointer"
                >
                  <Minus className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {/* Reading Audio Banner with Loading % inside Drawer */}
          {(readingLabel || readingLoading) && (
            <div className="border-b border-[#E5DEC9] bg-[#F4EFE4] px-4 py-2 space-y-1.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-medium text-[#14532D] min-w-0 truncate">
                  {isTtsPlaying ? (
                    <SoundWaveBars mode="talking" />
                  ) : (
                    <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" aria-hidden="true" />
                  )}
                  <span className="truncate">
                    {readingLoading
                      ? `Menjana suara... Loading ${readingPercent ?? 0}%`
                      : readingLabel}
                  </span>
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  {readingDownloadUrl && !readingLoading && (
                    <a
                      href={readingDownloadUrl}
                      download={`${subjectId === 'nahu' ? 'Taudhih_Nahwi' : 'Durus_Akhlaq'}_Bab_${lesson.numberLabel}_${readingLang ?? 'ms'}_${selectedVoice}.wav`}
                      className="inline-flex items-center gap-1 font-medium text-[#14532D] hover:underline"
                    >
                      <Download className="h-3 w-3" aria-hidden="true" />
                      <span>Simpan WAV</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={stopAudioPlayback}
                    className="font-semibold text-[#991B1B] hover:underline cursor-pointer"
                  >
                    Henti
                  </button>
                </div>
              </div>
              {readingLoading && readingPercent !== null && (
                <div className="h-1.5 w-full rounded-full bg-[#E5DEC9] overflow-hidden">
                  <div
                    className="h-full bg-[#14532D] transition-[width] duration-200"
                    style={{ width: `${readingPercent}%` }}
                  />
                </div>
              )}
            </div>
          )}

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto">
            {drawerMode === 'voice' ? (
              <VoiceTutorSection
                subjectId={subjectId}
                lesson={lesson}
                pageContext={pageContext}
                selectedVoice={selectedVoice}
                onChangeVoice={onChangeVoice}
                onExecuteAgentAction={onExecuteAgentAction}
              />
            ) : (
              <div className="p-4 space-y-3 min-h-[240px] bg-[#FBF8F1]/40">
                {messages.length === 0 ? (
                  <div className="py-8 text-center space-y-2">
                    <Sparkles
                      className="h-6 w-6 text-[#92641E] mx-auto"
                      aria-hidden="true"
                    />
                    <p className="font-display text-sm font-semibold text-[#1F1D1A]">
                      Assalamualaikum! Saya {persona.name}.
                    </p>
                    <p className="text-xs text-[#625B4F] max-w-xs mx-auto leading-relaxed">
                      Saya tahu anda sedang melihat{' '}
                      <strong className="text-[#1F1D1A]">{shortContextLabel}</strong>.
                      Pilih butang pantas di atas atau tanya apa sahaja di bawah.
                    </p>
                  </div>
                ) : (
                  messages.map((msg) => {
                    const isPlaying = speakingMsgId === msg.id;
                    return (
                      <div
                        key={msg.id}
                        className={`flex ${
                          msg.role === 'user' ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        <div
                          className={`max-w-[90%] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                            msg.role === 'user'
                              ? 'bg-[#14532D] text-[#FBF8F1]'
                              : 'border border-[#E5DEC9] bg-[#FFFFFF] text-[#1F1D1A]'
                          }`}
                        >
                          {msg.role === 'assistant' && (
                            <div className="flex items-center justify-between gap-3 mb-1">
                              <span className="text-[11px] font-semibold text-[#92641E]">
                                {persona.name}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  isPlaying
                                    ? stopAudioPlayback()
                                    : void playTtsText(
                                        msg.content,
                                        `Bacaan ${persona.name}`,
                                        msg.id
                                      )
                                }
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#14532D] hover:underline cursor-pointer"
                              >
                                {isPlaying ? (
                                  <>
                                    <Square className="h-2.5 w-2.5" aria-hidden="true" />
                                    <span>Henti</span>
                                  </>
                                ) : (
                                  <>
                                    <Volume2 className="h-3 w-3" aria-hidden="true" />
                                    <span>Dengar</span>
                                  </>
                                )}
                              </button>
                            </div>
                          )}
                          <div>{msg.content}</div>
                        </div>
                      </div>
                    );
                  })
                )}

                {loading && (
                  <div className="flex justify-start">
                    <div className="rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] px-3.5 py-2 text-xs text-[#625B4F]">
                      {persona.name} sedang meneliti kitab...
                    </div>
                  </div>
                )}

                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-[#991B1B]/30 bg-[#991B1B]/5 p-3 text-xs text-[#991B1B]"
                  >
                    {error}
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Drawer Text Input */}
          {drawerMode === 'text' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendExplainRequest(input);
              }}
              className="border-t border-[#E5DEC9] bg-[#FFFFFF] p-3 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={loading}
                placeholder={`Tanya ${persona.name} tentang ${lesson.malayTitle}...`}
                aria-label={`Taip soalan kepada ${persona.name}`}
                className="flex-1 rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3 py-2 text-xs text-[#1F1D1A] placeholder:text-[#625B4F] focus:border-[#14532D] focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Hantar soalan"
                className="inline-flex items-center justify-center rounded-lg bg-[#14532D] p-2 text-[#FBF8F1] hover:bg-[#0f3f22] disabled:opacity-50 cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          )}
        </section>
      )}

      {/* MouseOver Context-Sensitive Menu */}
      {hoverOpen && !drawerOpen && (
        <div
          role="menu"
          aria-label={`Tindakan pantas ${persona.name}`}
          className="w-68 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] shadow-xl overflow-hidden"
        >
          <div className="border-b border-[#E5DEC9] bg-[#FBF8F1] px-3.5 py-2.5 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-[#92641E] truncate">
                  {persona.name} · {shortContextLabel}
                </p>
                <p className="font-arabic text-base text-[#14532D] truncate">
                  {lesson.arabicTitle}
                </p>
              </div>
              <button
                type="button"
                onClick={handleMinimizeHoverMenu}
                title={`Minimumkan menu ${persona.name}`}
                aria-label={`Minimumkan menu ${persona.name}`}
                className="inline-flex items-center gap-1 rounded-md border border-[#E5DEC9] bg-[#FFFFFF] px-1.5 py-1 text-[10px] font-semibold text-[#625B4F] hover:border-[#14532D] hover:text-[#1F1D1A] shrink-0 cursor-pointer"
              >
                <Minus className="h-3 w-3" aria-hidden="true" />
                <span>Minimum</span>
              </button>
            </div>

            {/* Male / Female Teacher Persona Switch */}
            <div className="grid grid-cols-2 gap-1 rounded-lg border border-[#E5DEC9] bg-[#F4EFE4] p-0.5 text-[10px]">
              <button
                type="button"
                onClick={() => handleSwitchTeacherPersona('male')}
                className={`rounded-md py-1 font-semibold transition-colors cursor-pointer ${
                  persona.gender === 'male'
                    ? 'bg-[#FFFFFF] text-[#14532D] shadow-xs'
                    : 'text-[#625B4F]'
                }`}
              >
                Ustaz Adli
              </button>
              <button
                type="button"
                onClick={() => handleSwitchTeacherPersona('female')}
                className={`rounded-md py-1 font-semibold transition-colors cursor-pointer ${
                  persona.gender === 'female'
                    ? 'bg-[#FFFFFF] text-[#14532D] shadow-xs'
                    : 'text-[#625B4F]'
                }`}
              >
                Ustazah Fatimah
              </button>
            </div>
          </div>

          <div className="py-1.5 divide-y divide-[#E5DEC9]/60">
            <button
              type="button"
              role="menuitem"
              onClick={handleActionExplain}
              className="w-full px-3.5 py-2 text-left text-xs font-medium text-[#1F1D1A] hover:bg-[#FBF8F1] hover:text-[#14532D] flex items-center gap-2.5 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#92641E] shrink-0" aria-hidden="true" />
              <span>Jelaskan pelajaran ini</span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => handleActionReadText('ms')}
              className="w-full px-3.5 py-2 text-left text-xs font-medium text-[#1F1D1A] hover:bg-[#FBF8F1] hover:text-[#14532D] flex items-center gap-2.5 cursor-pointer"
            >
              <Volume2 className="h-3.5 w-3.5 text-[#14532D] shrink-0" aria-hidden="true" />
              <span>
                {readingLabel && readingLang === 'ms'
                  ? 'Hentikan Baca teks - Melayu'
                  : 'Baca teks - Melayu'}
              </span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => handleActionReadText('ar')}
              className="w-full px-3.5 py-2 text-left text-xs font-medium text-[#1F1D1A] hover:bg-[#FBF8F1] hover:text-[#14532D] flex items-center gap-2.5 cursor-pointer"
            >
              <Volume2 className="h-3.5 w-3.5 text-[#92641E] shrink-0" aria-hidden="true" />
              <span>
                {readingLabel && readingLang === 'ar'
                  ? 'Hentikan Baca teks - Arab'
                  : 'Baca teks - Arab'}
              </span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={handleActionSummary}
              className="w-full px-3.5 py-2 text-left text-xs font-medium text-[#1F1D1A] hover:bg-[#FBF8F1] hover:text-[#14532D] flex items-center gap-2.5 cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#92641E] shrink-0" aria-hidden="true" />
              <span>Beri ringkasan</span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={handleActionQA}
              className="w-full px-3.5 py-2 text-left text-xs font-medium text-[#1F1D1A] hover:bg-[#FBF8F1] hover:text-[#14532D] flex items-center gap-2.5 cursor-pointer"
            >
              <HelpCircle className="h-3.5 w-3.5 text-[#14532D] shrink-0" aria-hidden="true" />
              <span>Soal jawab</span>
            </button>

            <button
              type="button"
              role="menuitem"
              disabled={!hasNextChapter}
              onClick={handleNextChapter}
              className="w-full px-3.5 py-2 text-left text-xs font-medium text-[#1F1D1A] hover:bg-[#FBF8F1] hover:text-[#14532D] disabled:opacity-40 flex items-center gap-2.5 cursor-pointer"
            >
              <ChevronRight className="h-3.5 w-3.5 text-[#625B4F] shrink-0" aria-hidden="true" />
              <span>Pergi ke bab selepasnya</span>
            </button>

            <button
              type="button"
              role="menuitem"
              disabled={!hasPrevChapter}
              onClick={handlePrevChapter}
              className="w-full px-3.5 py-2 text-left text-xs font-medium text-[#1F1D1A] hover:bg-[#FBF8F1] hover:text-[#14532D] disabled:opacity-40 flex items-center gap-2.5 cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5 text-[#625B4F] shrink-0" aria-hidden="true" />
              <span>Pergi ke bab sebelumnya</span>
            </button>

            <div className="grid grid-cols-3 divide-x divide-[#E5DEC9]">
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setHoverOpen(false);
                  setHoverDismissed(true);
                  onExecuteAgentAction({ type: 'navigateAppPage', page: 'portal' });
                }}
                className="px-2 py-2 text-center text-[11px] font-medium text-[#625B4F] hover:bg-[#FBF8F1] hover:text-[#14532D] flex items-center justify-center gap-1 cursor-pointer"
              >
                <LayoutGrid className="h-3 w-3" aria-hidden="true" />
                <span>Portal</span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setHoverOpen(false);
                  setHoverDismissed(true);
                  onExecuteAgentAction({ type: 'navigateAppPage', page: 'home' });
                }}
                className="px-2 py-2 text-center text-[11px] font-medium text-[#625B4F] hover:bg-[#FBF8F1] hover:text-[#14532D] cursor-pointer"
              >
                Utama
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setHoverOpen(false);
                  setHoverDismissed(true);
                  onExecuteAgentAction({ type: 'navigateAppPage', page: 'fihris' });
                }}
                className="px-2 py-2 text-center text-[11px] font-medium text-[#625B4F] hover:bg-[#FBF8F1] hover:text-[#14532D] flex items-center justify-center gap-1 cursor-pointer"
              >
                <ListChecks className="h-3 w-3" aria-hidden="true" />
                <span>Kandungan</span>
              </button>
            </div>

            <button
              type="button"
              role="menuitem"
              onClick={handleStartCompactVoiceTalk}
              className="w-full px-3.5 py-2 text-left text-xs font-semibold text-[#14532D] bg-[#FBF8F1]/60 hover:bg-[#F4EFE4] flex items-center gap-2.5 cursor-pointer"
            >
              <Mic className="h-3.5 w-3.5 text-[#14532D] shrink-0" aria-hidden="true" />
              <span>Berbual suara dengan {persona.shortName}</span>
            </button>
          </div>
        </div>
      )}

      {/* Bottom Dock Row: Live Status / Sound Wave / Loading % HUD next to Circular Teacher Icon */}
      <div className="flex items-center justify-end gap-3">
        {hasCompactActivity && (
          <div
            role="status"
            aria-live="polite"
            className="max-w-[min(74vw,340px)] rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] px-3.5 py-2.5 shadow-lg space-y-2"
          >
            {/* Status Row with Sound Wave / Listening Bars / Loading % Spinner */}
            <div className="flex items-center gap-2.5">
              {isModelTalking ? (
                <SoundWaveBars mode="talking" />
              ) : isListeningUser ? (
                <SoundWaveBars mode="listening" micLevel={liveVoice.micLevel} />
              ) : isDownloadingOrPreparing ? (
                <Loader2
                  className="h-4 w-4 text-[#92641E] animate-spin shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <Volume2
                  className="h-4 w-4 text-[#14532D] shrink-0"
                  aria-hidden="true"
                />
              )}

              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-[#1F1D1A] truncate">
                  {compactStatusTitle}
                </p>
                {readingLoading && readingPercent !== null ? (
                  <div className="mt-1 h-1.5 w-full rounded-full bg-[#E5DEC9] overflow-hidden">
                    <div
                      className="h-full bg-[#14532D] transition-[width] duration-200"
                      style={{ width: `${readingPercent}%` }}
                    />
                  </div>
                ) : liveVoice.error || error ? (
                  <p className="text-[11px] text-[#991B1B] line-clamp-2">
                    {liveVoice.error || error}
                  </p>
                ) : (
                  <p className="text-[11px] text-[#625B4F] truncate">
                    {isModelTalking
                      ? `${persona.name} bersuara · Tekan Cakap untuk berbual`
                      : isListeningUser
                      ? 'Sila bercakap terus dengan mikrofon anda'
                      : isDownloadingOrPreparing
                      ? 'Sila tunggu sebentar...'
                      : 'Sedia mendengar atau membaca'}
                  </p>
                )}
              </div>
            </div>

            {/* Compact Interactive Controls right beside the Teacher Portrait */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[#E5DEC9]/70">
              {liveVoice.status === 'idle' ? (
                <button
                  type="button"
                  onClick={handleStartCompactVoiceTalk}
                  className="inline-flex items-center gap-1 rounded-md bg-[#14532D] px-2.5 py-1 text-[11px] font-semibold text-[#FBF8F1] hover:bg-[#0f3f22] cursor-pointer"
                >
                  <Mic className="h-3 w-3" aria-hidden="true" />
                  <span>Mula Cakap</span>
                </button>
              ) : (
                <>
                  {liveVoice.micActive && (
                    <button
                      type="button"
                      onClick={() => liveVoice.setMuted((prev) => !prev)}
                      className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium cursor-pointer ${
                        liveVoice.muted
                          ? 'border-[#92641E] bg-[#92641E]/10 text-[#92641E]'
                          : 'border-[#E5DEC9] bg-[#FBF8F1] text-[#1F1D1A]'
                      }`}
                    >
                      {liveVoice.muted ? (
                        <MicOff className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <Mic className="h-3 w-3 text-[#14532D]" aria-hidden="true" />
                      )}
                      <span>{liveVoice.muted ? 'Buka Mik' : 'Senyap'}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={liveVoice.stopSession}
                    className="inline-flex items-center gap-1 rounded-md border border-[#991B1B]/30 bg-[#991B1B]/10 px-2 py-1 text-[11px] font-semibold text-[#991B1B] hover:bg-[#991B1B] hover:text-[#FFFFFF] cursor-pointer"
                  >
                    <PhoneOff className="h-3 w-3" aria-hidden="true" />
                    <span>Tamat</span>
                  </button>
                </>
              )}

              {(isTtsPlaying || readingLabel) && (
                <button
                  type="button"
                  onClick={stopAudioPlayback}
                  className="inline-flex items-center gap-1 rounded-md border border-[#991B1B]/30 px-2 py-1 text-[11px] font-semibold text-[#991B1B] hover:bg-[#991B1B]/10 cursor-pointer"
                >
                  <Square className="h-2.5 w-2.5" aria-hidden="true" />
                  <span>Henti</span>
                </button>
              )}

              {readingDownloadUrl && !readingLoading && (
                <a
                  href={readingDownloadUrl}
                  download={`${subjectId === 'nahu' ? 'Taudhih_Nahwi' : 'Durus_Akhlaq'}_Bab_${lesson.numberLabel}_${readingLang ?? 'ms'}_${selectedVoice}.wav`}
                  title="Muat turun fail audio WAV"
                  className="inline-flex items-center gap-1 rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2 py-1 text-[11px] font-medium text-[#14532D] hover:border-[#14532D]"
                >
                  <Download className="h-3 w-3" aria-hidden="true" />
                  <span>WAV</span>
                </a>
              )}

              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(true);
                    setDrawerMode('text');
                  }}
                  className="inline-flex items-center gap-1 rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2 py-1 text-[11px] font-medium text-[#625B4F] hover:text-[#1F1D1A] cursor-pointer"
                >
                  <MessageSquareText className="h-3 w-3" aria-hidden="true" />
                  <span>Teks</span>
                </button>
              )}

              {(liveVoice.error || error) && (
                <button
                  type="button"
                  onClick={() => {
                    liveVoice.clearError();
                    setError(null);
                  }}
                  className="ml-auto text-[11px] font-semibold text-[#991B1B] hover:underline cursor-pointer"
                >
                  Tutup
                </button>
              )}
            </div>
          </div>
        )}

        {/* Floating Human Teacher Portrait Button (Ustaz Adli / Ustazah Fatimah) */}
        <button
          type="button"
          onClick={() => {
            setHoverOpen(false);
            setHoverDismissed(false);
            setDrawerOpen((prev) => !prev);
          }}
          onFocus={handleMouseEnter}
          aria-label={`Buka ${persona.name} (${shortContextLabel})`}
          aria-expanded={drawerOpen}
          className={`group relative h-16 w-16 sm:h-[70px] sm:w-[70px] rounded-full border-2 bg-[#FBF8F1] p-0.5 shadow-lg hover:scale-[1.03] transition-transform cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2 ${
            isModelTalking || isListeningUser
              ? 'border-[#14532D] ring-2 ring-[#92641E]/50'
              : 'border-[#14532D]'
          }`}
        >
          <div className="h-full w-full rounded-full overflow-hidden border border-[#E5DEC9] bg-[#F4EFE4]">
            {renderAvatarImage('h-full w-full')}
          </div>
        </button>
      </div>
    </div>
  );
};

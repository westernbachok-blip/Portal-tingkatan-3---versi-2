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
import { getBookMetadata, getLessonForSubject, getLessonsForSubject } from '../data/curriculum';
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
  parseWavPcmMeta,
  sliceWavWithMeta,
  type LessonReadLang,
} from '../utils/audioCache';
import {
  fetchLessonAudioStream,
  fetchQuranRecitationStream,
  fetchSpeakAudioStream,
} from '../utils/audioStreamClient';
import {
  buildSentenceWordTimeline,
  splitArabicIntoSentences,
  tokenizeWords,
} from '../utils/lessonSpeechScript';
import {
  extractQuranVersesFromText,
  getOnlineQuranMp3Url,
  parseQuranReferences,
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
    fihris:
      subjectId === 'nahu'
        ? 'Kandungan (10 Bab)'
        : subjectId === 'tauhid'
        ? 'Kandungan (7 Bab)'
        : subjectId === 'tafsir-ilmi'
        ? 'Kandungan (10 Topik)'
        : subjectId === 'tafsir-nasafi'
        ? 'Kandungan (38 Pelajaran)'
        : subjectId === 'sirah'
        ? 'Kandungan (17 Pelajaran)'
        : subjectId === 'feqah'
        ? 'Kandungan (11 Pelajaran)'
        : 'Kandungan (15 Bab)',
    lesson: 'Ruang Bacaan Pelajaran',
    exercises: 'Bank Latihan Buku Teks',
    quiz: 'Kad Imbas & Kuiz Kendiri',
    progress: 'Kemajuan & Penanda Buku',
  };
}

function getModuleLabels(subjectId: SubjectId): Record<LessonModuleTab, string> {
  return {
    teks:
      subjectId === 'nahu'
        ? 'Modul 1: Teks & Kaidah'
        : subjectId === 'tauhid'
        ? 'Modul 1: Teks & Huraian'
        : subjectId === 'tafsir-ilmi' || subjectId === 'tafsir-nasafi'
        ? 'Modul 1: Teks & Mufradat'
        : subjectId === 'sirah'
        ? 'Modul 1: Teks & Peristiwa'
        : subjectId === 'feqah'
        ? 'Modul 1: Teks & Hukum'
        : 'Modul 1: Teks & Kosa Kata',
    dalil:
      subjectId === 'nahu'
        ? "Modul 2: Nazam & I'rab"
        : subjectId === 'tauhid'
        ? 'Modul 2: Dalil & Syarah'
        : subjectId === 'tafsir-ilmi'
        ? "Modul 2: Dalil & I'jaz"
        : subjectId === 'tafsir-nasafi'
        ? 'Modul 2: Ayat & Asrar'
        : subjectId === 'sirah'
        ? 'Modul 2: Dalil & Ibrah'
        : subjectId === 'feqah'
        ? 'Modul 2: Dalil & Hujah'
        : 'Modul 2: Dalil & Pengajaran',
    latihan:
      subjectId === 'nahu'
        ? 'Modul 3: Latihan & Tatbiqat'
        : subjectId === 'tauhid'
        ? 'Modul 3: Latihan & Exam'
        : 'Modul 3: Latihan Kitab',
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
  const [readingStatus, setReadingStatus] = useState<string>(
    'Sedang menyediakan audio...'
  );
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
    loadingStatus: 'Sedang menjana audio suara...',
    loadingPercent: 0,
  });
  const quranRecitationCacheRef = useRef<
    Map<
      string,
      {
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

  useEffect(() => {
    setHoverOpen(false);
    setHoverDismissed(false);
  }, [activeView, subjectId, currentLessonId, activeModuleTab]);

  const bookMeta = useMemo(() => getBookMetadata(subjectId), [subjectId]);
  const subjectDisplayName =
    subjectId === 'nahu'
      ? 'Nahu'
      : subjectId === 'tauhid'
      ? 'Tauhid'
      : subjectId === 'tafsir-ilmi'
      ? 'Tafsir Ilmi'
      : subjectId === 'tafsir-nasafi'
      ? 'Tafsir Nasafi'
      : subjectId === 'sirah'
      ? 'Sirah Nabawiah'
      : subjectId === 'feqah'
      ? 'Feqah'
      : 'Akhlak';

  const pageContext = useMemo(() => {
    const viewName = viewLabels[activeView];
    if (activeView === 'portal') {
      return "Pelajar sedang berada di halaman utama Portal Tingkatan 3 Yayasan Islam Kelantan (YIK). Skrin ini memaparkan kulit 7 buah kitab teks rasmi Tingkatan 3 yang aktif sepenuhnya: Akhlak (Silsilah Durus al-Akhlaq), Nahu (Taudhih al-Nahwi), Sirah Nabawiah (Al-Sirah al-Nabawiyyah Juzuk 3), Tauhid (Ilmu Tauhid & Firaq Islamiyyah), Feqah (Taqrib Fath al-Qarib fi al-Fiqh al-Shafi'i), Tafsir Nasafi (Taysir Tafsir al-Nasafi Juzuk 'Amma), dan Tafsir Ilmi (Al-Tafsir al-'Ilmi).";
    }
    const bookLabel =
      subjectId === 'nahu'
        ? 'Kitab Taudhih al-Nahwi (Nahu Tingkatan 3)'
        : subjectId === 'tauhid'
        ? 'Kitab Ilmu Tauhid & Firaq Islamiyyah (Tauhid Tingkatan 3)'
        : subjectId === 'tafsir-ilmi'
        ? "Kitab Al-Tafsir al-'Ilmi (Tafsir Ilmi Tingkatan 3)"
        : subjectId === 'tafsir-nasafi'
        ? "Kitab Taysir Tafsir al-Nasafi Juzuk 'Amma (Tafsir Nasafi Tingkatan 3)"
        : subjectId === 'sirah'
        ? 'Kitab Al-Sirah al-Nabawiyyah Juzuk 3 (Sirah Tingkatan 3)'
        : subjectId === 'feqah'
        ? "Kitab Taqrib Fath al-Qarib fi al-Fiqh al-Shafi'i (Feqah Tingkatan 3)"
        : 'Kitab Silsilah Durus al-Akhlaq (Akhlak Tingkatan 3)';
    if (activeView === 'home') {
      return `Pelajar baru memilih subjek ${subjectDisplayName} dan sedang berada di halaman Halaman Utama ${bookLabel} (memaparkan kulit kitab, sinopsis, kad kemajuan pelajar, dan pautan ke Muqaddimah, Kandungan, Latihan & Kuiz).`;
    }
    if (activeView === 'fihris') {
      return `Pelajar sedang berada di halaman "${viewName}" bagi subjek ${subjectDisplayName} (${bookLabel}) yang menyenaraikan semua bab dan subtopik.`;
    }
    if (activeView === 'exercises') {
      return `Pelajar sedang berada di halaman "${viewName}" bagi subjek ${subjectDisplayName} (${bookLabel}). Bab rujukan semasa ialah Bab ${lesson.numberLabel}: ${lesson.malayTitle}.`;
    }
    if (activeView === 'quiz') {
      return `Pelajar sedang berada di halaman "${viewName}" bagi subjek ${subjectDisplayName} (${bookLabel}).`;
    }
    if (activeView === 'progress') {
      return `Pelajar sedang berada di halaman "${viewName}" bagi subjek ${subjectDisplayName} (${bookLabel}).`;
    }
    return `Pelajar sedang berada di ${bookLabel} — ${viewName} (${moduleLabels[activeModuleTab]}) bagi Bab ${lesson.numberLabel}: ${lesson.malayTitle} (${lesson.arabicTitle}).`;
  }, [activeView, activeModuleTab, lesson, subjectId, subjectDisplayName, viewLabels, moduleLabels]);

  const shortContextLabel = useMemo(() => {
    if (activeView === 'portal') {
      return 'Portal Tingkatan 3 · 7 Kitab';
    }
    if (activeView === 'lesson') {
      return `${subjectDisplayName} · Bab ${lesson.numberLabel} · ${lesson.malayTitle}`;
    }
    if (activeView === 'home') {
      return `${subjectDisplayName} · Halaman Utama`;
    }
    return `${subjectDisplayName} · ${viewLabels[activeView]}`;
  }, [activeView, lesson, subjectDisplayName, viewLabels]);

  const hoverArabicSubtitle = useMemo(() => {
    if (activeView === 'portal') {
      return 'بَوَّابَةُ السَّنَةِ الثَّالِثَةِ · ٧ كُتُبٍ';
    }
    if (activeView === 'home') {
      return bookMeta.arabicSeriesTitle;
    }
    if (activeView === 'fihris') {
      return 'فِهْرِسُ الكِتَابِ';
    }
    if (activeView === 'exercises') {
      return 'الأَسْئِلَةُ وَالتَّمْرِيْنَاتُ';
    }
    if (activeView === 'quiz') {
      return 'المُرَاجَعَةُ وَالاِخْتِبَارُ';
    }
    if (activeView === 'progress') {
      return 'سِجِلُّ التَّقَدُّمِ';
    }
    return lesson.arabicTitle;
  }, [activeView, bookMeta.arabicSeriesTitle, lesson.arabicTitle]);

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
    setReadingStatus('Sedang menyediakan audio...');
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

  /**
   * Speaks any standalone Arabic or Malay text sentence-by-sentence in the reading popup,
   * opening existing audio from RAM -> IndexedDB -> Server disk automatically while reporting live % progress.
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
    setReadingPercent(5);
    setReadingStatus('Sedang menyemak simpanan audio...');

    popupStatusMetaRef.current = {
      loadingStatus: 'Sedang menyemak simpanan audio...',
      loadingPercent: 5,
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
      const generated = await fetchSpeakAudioStream({
        text: cleanInput,
        voice: selectedVoice,
        splitSentences: true,
        isCancelled: () => playbackSessionRef.current !== sessionId,
        onProgress: (pct, status) => {
          if (playbackSessionRef.current === sessionId) {
            setReadingPercent(pct);
            setReadingStatus(status);
            updatePopupStatusMeta({
              loadingStatus: status,
              loadingPercent: pct,
            });
          }
        },
      });

      if (playbackSessionRef.current !== sessionId) return;

      const cachedAudio = {
        base64Wav: generated.audioWavBase64,
        timings: generated.timings,
      };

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
    quranRefs: QuranReference[],
    fallbackText: string,
    titleLabel: string
  ) => {
    if (quranRefs.length === 0) {
      await playArabicSentencesPopup(fallbackText, titleLabel);
      return;
    }

    if (liveVoice.status !== 'idle') {
      liveVoice.stopSession();
    }
    stopAudioPlayback();

    const sessionId = playbackSessionRef.current;
    const reciterDefault = 'Syeikh Mishary Rashid Alafasy';
    const totalAyahs = quranRefs.reduce(
      (sum, r) => sum + Math.max(1, r.ayahEnd - r.ayahStart + 1),
      0
    );
    const firstRef = quranRefs[0];
    const firstMp3Url = getOnlineQuranMp3Url(firstRef.surah, firstRef.ayahStart);
    const firstVerseKey = `${firstRef.surah}:${firstRef.ayahStart}`;

    setError(null);
    setReadingLabel(titleLabel);
    setReadingLoading(true);
    setReadingPercent(8);
    setReadingStatus('Sedang menghubungi pelayan Al-Quran...');

    popupStatusMetaRef.current = {
      loadingStatus: 'Sedang menghubungi pelayan Al-Quran...',
      loadingPercent: 8,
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
      onlineMp3Url: firstMp3Url,
      quranVerseKey: firstVerseKey,
    });

    if (popupControlsRef) {
      popupControlsRef.current = {
        replay: () => {},
        skipNext: () => {},
        stop: stopAudioPlayback,
      };
    }

    try {
      const cacheKey = quranRefs
        .map((r) => `${r.surah}:${r.ayahStart}-${r.ayahEnd}`)
        .join(',');
      let payload = quranRecitationCacheRef.current.get(cacheKey);

      if (payload) {
        setReadingPercent(100);
        setReadingStatus('Bacaan Qari sedia');
        updatePopupStatusMeta({
          loadingStatus: 'Bacaan Qari sedia',
          loadingPercent: 100,
        });
      }

      if (!payload) {
        const fetched = await fetchQuranRecitationStream({
          quranRefs,
          isCancelled: () => playbackSessionRef.current !== sessionId,
          onProgress: (pct, status) => {
            if (playbackSessionRef.current === sessionId) {
              setReadingPercent(pct);
              setReadingStatus(status);
              updatePopupStatusMeta({
                loadingStatus: status,
                loadingPercent: pct,
              });
            }
          },
        });
        if (playbackSessionRef.current !== sessionId) return;
        payload = fetched;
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

          const [parsedS, parsedA] = String(v.verseKey || '')
            .split(':')
            .map(Number);
          const resolvedMp3Url =
            v.mp3Url ||
            (Number.isFinite(parsedS) && Number.isFinite(parsedA)
              ? getOnlineQuranMp3Url(parsedS, parsedA)
              : firstMp3Url);

          return {
            verseKey: v.verseKey,
            mp3Url: resolvedMp3Url,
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
          onlineMp3Url: verseItem.mp3Url,
          quranVerseKey: verseItem.verseKey,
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
            onlineMp3Url: verseItem.mp3Url,
            quranVerseKey: verseItem.verseKey,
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
              onlineMp3Url: verseItem.mp3Url,
              quranVerseKey: verseItem.verseKey,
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
    const explicitRefs = arabicSpeakRequest.quranSource
      ? parseQuranReferences(arabicSpeakRequest.quranSource)
      : [];
    const extracted = extractQuranVersesFromText(
      arabicSpeakRequest.text,
      arabicSpeakRequest.quranSource
    );
    const trimmedReq = arabicSpeakRequest.text.trim();
    const isPureBracketedQuran =
      trimmedReq.startsWith('﴿') &&
      trimmedReq.endsWith('﴾') &&
      trimmedReq.indexOf('﴿', 1) === -1;

    if (explicitRefs.length > 0) {
      void playQuranRecitationPopup(explicitRefs, arabicSpeakRequest.text, label);
      return;
    }

    if (
      extracted.length > 0 &&
      (Boolean(arabicSpeakRequest.quranSource) || isPureBracketedQuran)
    ) {
      void playQuranRecitationPopup(
        extracted.map((v) => ({
          surah: v.surah,
          ayahStart: v.ayahStart,
          ayahEnd: v.ayahEnd,
        })),
        arabicSpeakRequest.text,
        label
      );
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
    setReadingPercent(5);
    setReadingStatus('Sedang menyemak simpanan audio...');
    setReadingLabel(label);
    if (msgId) {
      setSpeakingMsgId(msgId);
    }

    try {
      const generated = await fetchSpeakAudioStream({
        text,
        voice: selectedVoice,
        splitSentences: false,
        isCancelled: () => playbackSessionRef.current !== sessionId,
        onProgress: (pct, status) => {
          if (playbackSessionRef.current === sessionId) {
            setReadingPercent(pct);
            setReadingStatus(status);
          }
        },
      });

      if (playbackSessionRef.current !== sessionId || !generated.audioWavBase64) return;

      setReadingPercent(100);
      setReadingStatus('Audio sedia dimainkan');
      const audio = new Audio(`data:audio/wav;base64,${generated.audioWavBase64}`);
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
    const loadingTitle = `Bab ${targetLessonNumber}: ${targetLessonTitle}`;

    setError(null);
    setReadingLoading(true);
    setReadingPercent(5);
    setReadingStatus('Sedang menyemak simpanan audio bab...');
    setReadingLang(lang);
    setReadingLabel(
      `Bacaan ${langDisplay} Bab ${targetLessonNumber}`
    );

    if (lang === 'ar') {
      popupStatusMetaRef.current = {
        loadingStatus: 'Sedang menyemak simpanan audio bab...',
        loadingPercent: 5,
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

    try {
      const fetched = await fetchLessonAudioStream({
        subjectId: targetSubjectId,
        lessonId: targetLessonId,
        voice: selectedVoice,
        lang,
        isCancelled: () => playbackSessionRef.current !== sessionId,
        onProgress: (pct, status) => {
          if (playbackSessionRef.current !== sessionId) return;
          setReadingPercent(pct);
          setReadingStatus(status);
          if (lang === 'ar') {
            updatePopupStatusMeta({
              loadingStatus: status,
              loadingPercent: pct,
            });
          }
        },
      });
      if (playbackSessionRef.current !== sessionId) return;

      const blob = fetched.blob;
      const timings: ReadingSyncChunk[] = fetched.timings;
      const fromLocalCache = fetched.cached;

      const objectUrl = URL.createObjectURL(blob);
      audioObjectUrlRef.current = objectUrl;
      setReadingDownloadUrl(objectUrl);
      setReadingLoading(false);
      setReadingPercent(null);
      setReadingStatus('Audio sedia dimainkan');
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
    let prompt: string;
    let statusLabel: string;
    if (activeView === 'portal') {
      prompt =
        'Jelaskan halaman Portal Tingkatan 3 ini serta senarai 7 buah kitab teks rasmi Tingkatan 3 YIK yang aktif dipaparkan dan cara memulakan pembelajaran dengan ringkas dan jelas.';
      statusLabel = `${persona.name} menerangkan Portal Tingkatan 3`;
    } else if (activeView === 'home') {
      prompt = `Jelaskan subjek ${subjectDisplayName} (${bookMeta.malaySeriesTitle}) di halaman utama ini, termasuk skop pengajian, susunan bab utama, dan cara terbaik pelajar mempelajarinya secara ringkas dan jelas.`;
      statusLabel = `${persona.name} menerangkan subjek ${subjectDisplayName}`;
    } else if (activeView === 'fihris') {
      prompt = `Jelaskan struktur kandungan dan senarai bab bagi kitab ${bookMeta.malaySeriesTitle} (${subjectDisplayName}) supaya mudah difahami pelajar secara ringkas.`;
      statusLabel = `${persona.name} menerangkan kandungan ${subjectDisplayName}`;
    } else if (activeView === 'exercises') {
      prompt = `Jelaskan halaman Bank Latihan bagi subjek ${subjectDisplayName} dan tip menjawab soalan kitab ${bookMeta.malaySeriesTitle} dengan cemerlang secara ringkas.`;
      statusLabel = `${persona.name} menerangkan halaman latihan`;
    } else if (activeView === 'quiz') {
      prompt = `Jelaskan cara menggunakan Kad Imbas dan Kuiz Kendiri untuk mengulang kaji subjek ${subjectDisplayName} (${bookMeta.malaySeriesTitle}) secara ringkas dan jelas.`;
      statusLabel = `${persona.name} menerangkan halaman kuiz`;
    } else if (activeView === 'progress') {
      prompt = `Jelaskan maksud bahagian Kemajuan Pelajar & Penanda Buku bagi subjek ${subjectDisplayName} dan strategi mengulang kaji bab yang belum selesai secara ringkas.`;
      statusLabel = `${persona.name} menerangkan rekod kemajuan`;
    } else {
      prompt = `Jelaskan pelajaran ini (Bab ${lesson.numberLabel}: ${lesson.malayTitle} / ${lesson.arabicTitle}) serta maksud utama ${moduleLabels[activeModuleTab]} dengan jelas dan ringkas supaya mudah didengar.`;
      statusLabel = `${persona.name} menerangkan Bab ${lesson.numberLabel}`;
    }
    void sendExplainRequest(prompt, {
      speakReply: true,
      speechStatusLabel: statusLabel,
    });
  };

  const handleActionExplainFromDrawer = () => {
    setDrawerMode('text');
    let prompt: string;
    if (activeView === 'portal') {
      prompt =
        'Jelaskan halaman Portal Tingkatan 3 ini dan 7 buah kitab teks aktif Tingkatan 3 YIK yang dipaparkan berserta skop pengajiannya.';
    } else if (activeView === 'home') {
      prompt = `Jelaskan subjek ${subjectDisplayName} (${bookMeta.malaySeriesTitle}), matlamat pembelajaran, dan gambaran keseluruhan bab-babnya dengan jelas.`;
    } else if (activeView === 'fihris') {
      prompt = `Jelaskan susunan kandungan bab kitab ${bookMeta.malaySeriesTitle} (${subjectDisplayName}) dengan tersusun.`;
    } else if (activeView === 'exercises') {
      prompt = `Jelaskan panduan menjawab soalan latihan kitab ${bookMeta.malaySeriesTitle} (${subjectDisplayName}).`;
    } else if (activeView === 'quiz') {
      prompt = `Jelaskan cara menggunakan kad imbas dan kuiz kendiri subjek ${subjectDisplayName} dengan berkesan.`;
    } else if (activeView === 'progress') {
      prompt = `Jelaskan cara membaca rekod kemajuan pelajar bagi subjek ${subjectDisplayName} dan langkah ulang kaji seterusnya.`;
    } else {
      prompt = `Jelaskan pelajaran ini (Bab ${lesson.numberLabel}: ${lesson.malayTitle} / ${lesson.arabicTitle}) serta maksud utama ${moduleLabels[activeModuleTab]} dengan jelas.`;
    }
    void sendExplainRequest(prompt);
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
    if (activeView === 'portal') {
      void sendExplainRequest(
        'Senaraikan 7 kitab Tingkatan 3 yang aktif di Portal sekarang (Akhlak, Nahu, Sirah Nabawiah, Tauhid, Feqah, Tafsir Nasafi, dan Tafsir Ilmi) beserta ringkasan topik setiap satunya secara padat dan jelas.',
        {
          speakReply: true,
          speechStatusLabel: 'Senarai 7 kitab aktif Portal',
        }
      );
      return;
    }
    if (activeView === 'home' || activeView === 'fihris') {
      void sendExplainRequest(
        `Berikan gambaran keseluruhan dan senarai tema utama semua bab dalam subjek ${subjectDisplayName} (${bookMeta.malaySeriesTitle}) secara padat dan mudah difahami.`,
        {
          speakReply: true,
          speechStatusLabel: `Gambaran bab ${subjectDisplayName}`,
        }
      );
      return;
    }
    if (activeView === 'exercises') {
      void sendExplainRequest(
        `Berikan tip dan teknik terbaik untuk menjawab soalan latihan buku teks subjek ${subjectDisplayName} (${bookMeta.malaySeriesTitle}), termasuk kesilapan lazim yang perlu dielakkan.`,
        {
          speakReply: true,
          speechStatusLabel: `Tip latihan ${subjectDisplayName}`,
        }
      );
      return;
    }
    if (activeView === 'quiz') {
      void sendExplainRequest(
        `Berikan panduan dan strategi ulang kaji berkesan menggunakan Kad Imbas dan Kuiz Kendiri untuk menguasai subjek ${subjectDisplayName} (${bookMeta.malaySeriesTitle}).`,
        {
          speakReply: true,
          speechStatusLabel: `Tip ulang kaji ${subjectDisplayName}`,
        }
      );
      return;
    }
    if (activeView === 'progress') {
      void sendExplainRequest(
        `Berikan cadangan strategi ulang kaji bab bagi subjek ${subjectDisplayName} (${bookMeta.malaySeriesTitle}) serta cara mengurus penanda buku dan jadual bacaan pelajar.`,
        {
          speakReply: true,
          speechStatusLabel: `Cadangan ulang kaji ${subjectDisplayName}`,
        }
      );
      return;
    }
    const detailRef =
      subjectId === 'nahu'
        ? "satu bait Alfiyah atau contoh I'rab utama"
        : subjectId === 'tauhid'
        ? 'satu dalil al-Quran, hadis atau hujah akidah utama'
        : subjectId === 'tafsir-ilmi'
        ? "satu ayat al-Quran atau fakta I'jaz 'Ilmi utama"
        : subjectId === 'tafsir-nasafi'
        ? 'satu ayat surah ini berserta rahsia balaghah (Asrar Balaghiyyah) utama'
        : subjectId === 'sirah'
        ? 'satu peristiwa sirah, dalil atau ibrah ketokohan utama'
        : subjectId === 'feqah'
        ? "satu dalil atau hukum fiqh mazhab Syafi'i utama"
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
    if (activeView === 'portal') {
      void sendExplainRequest(
        'Terangkan langkah demi langkah cara menggunakan Portal Tingkatan 3 YIK ini termasuk memilih kitab, membaca teks Arab & Melayu, mendengar audio Qari MP3, menjawab latihan dan menggunakan Tutor Suara.',
        {
          speakReply: true,
          speechStatusLabel: 'Panduan guna Portal Tingkatan 3',
        }
      );
      return;
    }
    void sendExplainRequest(
      `Mari kita buat sesi soal jawab untuk subjek ${subjectDisplayName}, Bab ${lesson.numberLabel}: ${lesson.malayTitle}. Ajukan satu soalan ringkas sahaja dahulu kepada saya dan tunggu jawapan saya.`,
      {
        speakReply: true,
        speechStatusLabel: `Soal jawab Bab ${lesson.numberLabel}`,
      }
    );
  };

  const handleBackToPortal = () => {
    setHoverOpen(false);
    setHoverDismissed(true);
    setDrawerOpen(false);
    onExecuteAgentAction({ type: 'navigateAppPage', page: 'portal' });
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
        alt={`${persona.name} — Guru ${activeView === 'portal' ? 'Portal Tingkatan 3' : subjectDisplayName}`}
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
    loading ||
    readingLoading ||
    liveVoice.status === 'connecting' ||
    liveVoice.isGeneratingVoice;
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

  const activeProgressPercent = readingLoading
    ? readingPercent
    : liveVoice.isGeneratingVoice
    ? liveVoice.voiceProgressPercent
    : null;

  const compactStatusTitle = isDownloadingOrPreparing
    ? liveVoice.status === 'connecting'
      ? 'Menyambung suara...'
      : loading
      ? 'Sedang menjana jawapan guru...'
      : liveVoice.isGeneratingVoice
      ? `${liveVoice.voiceProgressStatus || 'Sedang menjana audio suara...'} ${
          liveVoice.voiceProgressPercent ?? 0
        }%`
      : readingPercent !== null
      ? `${readingStatus} · ${readingPercent}%`
      : readingStatus
    : isModelTalking
    ? readingLabel ||
      `${persona.name} sedang bercakap · ${
        activeView === 'portal'
          ? 'Portal Tingkatan 3'
          : activeView === 'home'
          ? subjectDisplayName
          : `Bab ${lesson.numberLabel}`
      }`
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
                    onClick={handleActionExplainFromDrawer}
                    className="rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2.5 py-1 text-[11px] font-medium text-[#1F1D1A] hover:border-[#14532D] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {activeView === 'portal'
                      ? 'Jelaskan portal ini'
                      : activeView === 'home'
                      ? 'Jelaskan subjek ini'
                      : activeView === 'fihris'
                      ? 'Jelaskan kandungan'
                      : activeView === 'exercises'
                      ? 'Panduan latihan'
                      : activeView === 'quiz'
                      ? 'Panduan kuiz'
                      : activeView === 'progress'
                      ? 'Ulas kemajuan'
                      : 'Jelaskan'}
                  </button>

                  {activeView === 'portal' ? (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setDrawerMode('text');
                          void sendExplainRequest(
                            'Senaraikan 7 kitab Tingkatan 3 di Portal yang aktif dibuka sekarang (Akhlak, Nahu, Sirah Nabawiah, Tauhid, Feqah, Tafsir Nasafi, dan Tafsir Ilmi) beserta ringkasan topik setiap satunya.'
                          );
                        }}
                        className="rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2.5 py-1 text-[11px] font-medium text-[#1F1D1A] hover:border-[#14532D] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Kitab Aktif (7/7)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDrawerMode('text');
                          void sendExplainRequest(
                            'Terangkan cara belajar di Portal Tingkatan 3 YIK ini termasuk memilih kitab, audio qari, latihan dan tutor suara.'
                          );
                        }}
                        className="rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2.5 py-1 text-[11px] font-medium text-[#1F1D1A] hover:border-[#14532D] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Panduan Portal
                      </button>
                    </>
                  ) : activeView === 'lesson' ? (
                    <>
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
                              : subjectId === 'tauhid'
                              ? 'satu dalil al-Quran, hadis atau hujah akidah utama'
                              : subjectId === 'tafsir-ilmi'
                              ? "satu ayat al-Quran atau fakta I'jaz 'Ilmi utama"
                              : subjectId === 'tafsir-nasafi'
                              ? 'satu ayat surah ini berserta rahsia balaghah (Asrar Balaghiyyah) utama'
                              : subjectId === 'sirah'
                              ? 'satu peristiwa sirah, dalil atau ibrah ketokohan utama'
                              : subjectId === 'feqah'
                              ? "satu dalil atau hukum fiqh mazhab Syafi'i utama"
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
                      <button
                        type="button"
                        onClick={handleBackToPortal}
                        className="rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2.5 py-1 text-[11px] font-medium text-[#14532D] hover:border-[#14532D] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Kembali ke Portal
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setDrawerMode('text');
                          const secondPrompt =
                            activeView === 'exercises'
                              ? `Berikan tip dan teknik menjawab soalan latihan buku teks subjek ${subjectDisplayName} (${bookMeta.malaySeriesTitle}).`
                              : activeView === 'quiz'
                              ? `Berikan tip ulang kaji berkesan menggunakan kad imbas dan kuiz subjek ${subjectDisplayName} (${bookMeta.malaySeriesTitle}).`
                              : activeView === 'progress'
                              ? `Berikan cadangan bab ulang kaji dan strategi bacaan untuk subjek ${subjectDisplayName} (${bookMeta.malaySeriesTitle}).`
                              : `Berikan gambaran keseluruhan semua bab dan tema utama subjek ${subjectDisplayName} (${bookMeta.malaySeriesTitle}) secara padat.`;
                          void sendExplainRequest(secondPrompt);
                        }}
                        className="rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2.5 py-1 text-[11px] font-medium text-[#1F1D1A] hover:border-[#14532D] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {activeView === 'exercises'
                          ? 'Tip Latihan'
                          : activeView === 'quiz'
                          ? 'Tip Kuiz'
                          : activeView === 'progress'
                          ? 'Cadangan Ulang Kaji'
                          : 'Gambaran Bab'}
                      </button>
                      {activeView === 'home' && (
                        <button
                          type="button"
                          onClick={() =>
                            onExecuteAgentAction({ type: 'navigateAppPage', page: 'fihris' })
                          }
                          className="rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2.5 py-1 text-[11px] font-medium text-[#1F1D1A] hover:border-[#14532D] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Kandungan ({subjectLessons.length} Bab)
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onNavigateLesson(lesson.id, 'teks')}
                        className="rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2.5 py-1 text-[11px] font-medium text-[#1F1D1A] hover:border-[#14532D] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Buka Bab {lesson.numberLabel}
                      </button>
                      <button
                        type="button"
                        onClick={handleBackToPortal}
                        className="rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2.5 py-1 text-[11px] font-medium text-[#14532D] hover:border-[#14532D] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Kembali ke Portal
                      </button>
                    </>
                  )}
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
                  <span className="truncate tabular-nums">
                    {readingLoading
                      ? `${readingStatus} · ${readingPercent ?? 0}%`
                      : readingLabel}
                  </span>
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  {readingDownloadUrl && !readingLoading && (
                    <a
                      href={readingDownloadUrl}
                      download={`${
                        subjectId === 'nahu'
                          ? 'Taudhih_Nahwi'
                          : subjectId === 'tauhid'
                          ? 'Tauhid_Firaq'
                          : subjectId === 'tafsir-ilmi'
                          ? 'Tafsir_Ilmi'
                          : subjectId === 'tafsir-nasafi'
                          ? 'Taysir_Tafsir_Nasafi'
                          : subjectId === 'sirah'
                          ? 'Sirah_Nabawiyah'
                          : subjectId === 'feqah'
                          ? 'Feqah_Taqrib'
                          : 'Durus_Akhlaq'
                      }_Bab_${lesson.numberLabel}_${readingLang ?? 'ms'}_${selectedVoice}.wav`}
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
                contextSubtitle={
                  activeView === 'portal'
                    ? 'Perbualan Suara · Portal Tingkatan 3 (7 Kitab)'
                    : activeView === 'lesson'
                    ? undefined
                    : `Perbualan Suara · ${shortContextLabel}`
                }
                contextTopicLabel={
                  activeView === 'portal'
                    ? 'Portal Tingkatan 3 dan 7 kitab teks YIK'
                    : activeView === 'home'
                    ? `subjek ${subjectDisplayName} (${bookMeta.malaySeriesTitle})`
                    : activeView === 'lesson'
                    ? lesson.malayTitle
                    : shortContextLabel
                }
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
                    const isActiveMsg = speakingMsgId === msg.id;
                    const isLoadingThisMsg = isActiveMsg && readingLoading;
                    const isPlaying = isActiveMsg && !readingLoading && isTtsPlaying;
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
                                  isActiveMsg
                                    ? stopAudioPlayback()
                                    : void playTtsText(
                                        msg.content,
                                        `Bacaan ${persona.name}`,
                                        msg.id
                                      )
                                }
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#14532D] hover:underline cursor-pointer tabular-nums"
                              >
                                {isPlaying ? (
                                  <>
                                    <Square className="h-2.5 w-2.5" aria-hidden="true" />
                                    <span>Sedang membaca · Henti</span>
                                  </>
                                ) : isLoadingThisMsg ? (
                                  <>
                                    <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                                    <span>
                                      {readingStatus} {readingPercent ?? 0}%
                                    </span>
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
                          {msg.role === 'assistant' && isLoadingThisMsg && (
                            <div className="mb-2 rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-2.5 py-1.5 space-y-1">
                              <div className="flex items-center justify-between gap-2 text-[10px] font-medium text-[#14532D]">
                                <span className="truncate">{readingStatus}</span>
                                <span className="tabular-nums font-semibold shrink-0">
                                  {readingPercent ?? 0}%
                                </span>
                              </div>
                              <div className="h-1 w-full rounded-full bg-[#E5DEC9] overflow-hidden">
                                <div
                                  className="h-full bg-[#14532D] transition-[width] duration-200"
                                  style={{ width: `${readingPercent ?? 0}%` }}
                                />
                              </div>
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
                placeholder={
                  activeView === 'portal'
                    ? `Tanya ${persona.name} tentang Portal Tingkatan 3...`
                    : activeView === 'home'
                    ? `Tanya ${persona.name} tentang subjek ${subjectDisplayName}...`
                    : `Tanya ${persona.name} tentang ${lesson.malayTitle}...`
                }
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
                  {hoverArabicSubtitle}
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
            {activeView === 'portal' ? (
              <>
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleActionExplain}
                  className="w-full px-3.5 py-2 text-left text-xs font-medium text-[#1F1D1A] hover:bg-[#FBF8F1] hover:text-[#14532D] flex items-center gap-2.5 cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#92641E] shrink-0" aria-hidden="true" />
                  <span>Jelaskan portal ini</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={handleActionSummary}
                  className="w-full px-3.5 py-2 text-left text-xs font-medium text-[#1F1D1A] hover:bg-[#FBF8F1] hover:text-[#14532D] flex items-center gap-2.5 cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#92641E] shrink-0" aria-hidden="true" />
                  <span>Senarai kitab yang aktif (7/7)</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={handleActionQA}
                  className="w-full px-3.5 py-2 text-left text-xs font-medium text-[#1F1D1A] hover:bg-[#FBF8F1] hover:text-[#14532D] flex items-center gap-2.5 cursor-pointer"
                >
                  <HelpCircle className="h-3.5 w-3.5 text-[#14532D] shrink-0" aria-hidden="true" />
                  <span>Cara belajar di portal</span>
                </button>

                <div className="px-3.5 py-2 space-y-1.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-[#625B4F]">
                    Buka Kitab Aktif
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        { id: 'akhlak', label: 'Akhlak' },
                        { id: 'nahu', label: 'Nahu' },
                        { id: 'sirah', label: 'Sirah Nabawiah' },
                        { id: 'tauhid', label: 'Tauhid' },
                        { id: 'feqah', label: 'Feqah' },
                        { id: 'tafsir-nasafi', label: 'Tafsir Nasafi' },
                        { id: 'tafsir-ilmi', label: 'Tafsir Ilmi' },
                      ] as const
                    ).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setHoverOpen(false);
                          setHoverDismissed(true);
                          onExecuteAgentAction({
                            type: 'navigateAppPage',
                            page: 'home',
                            subjectId: item.id,
                          });
                        }}
                        className="rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2 py-1 text-left text-[11px] font-medium text-[#1F1D1A] hover:border-[#14532D] hover:text-[#14532D] flex items-center justify-between gap-1 cursor-pointer"
                      >
                        <span className="truncate">{item.label}</span>
                        <ChevronRight className="h-3 w-3 shrink-0 text-[#14532D]" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : activeView === 'lesson' ? (
              <>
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
                    onClick={handleBackToPortal}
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
              </>
            ) : (
              <>
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleActionExplain}
                  className="w-full px-3.5 py-2 text-left text-xs font-medium text-[#1F1D1A] hover:bg-[#FBF8F1] hover:text-[#14532D] flex items-center gap-2.5 cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#92641E] shrink-0" aria-hidden="true" />
                  <span>
                    {activeView === 'home'
                      ? 'Jelaskan subjek ini'
                      : activeView === 'fihris'
                      ? 'Jelaskan kandungan subjek ini'
                      : activeView === 'exercises'
                      ? 'Jelaskan halaman latihan ini'
                      : activeView === 'quiz'
                      ? 'Jelaskan halaman kad & kuiz'
                      : 'Jelaskan rekod kemajuan ini'}
                  </span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={handleActionSummary}
                  className="w-full px-3.5 py-2 text-left text-xs font-medium text-[#1F1D1A] hover:bg-[#FBF8F1] hover:text-[#14532D] flex items-center gap-2.5 cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#92641E] shrink-0" aria-hidden="true" />
                  <span>
                    {activeView === 'home' || activeView === 'fihris'
                      ? `Gambaran bab ${subjectDisplayName}`
                      : activeView === 'exercises'
                      ? `Tip menjawab soalan ${subjectDisplayName}`
                      : activeView === 'quiz'
                      ? `Tip ulang kaji ${subjectDisplayName}`
                      : `Cadangan ulang kaji ${subjectDisplayName}`}
                  </span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setHoverOpen(false);
                    setHoverDismissed(true);
                    onNavigateLesson(lesson.id, 'teks');
                  }}
                  className="w-full px-3.5 py-2 text-left text-xs font-medium text-[#1F1D1A] hover:bg-[#FBF8F1] hover:text-[#14532D] flex items-center gap-2.5 cursor-pointer"
                >
                  <ChevronRight className="h-3.5 w-3.5 text-[#14532D] shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    Buka Bab {lesson.numberLabel}: {lesson.malayTitle}
                  </span>
                </button>

                {activeView === 'home' ? (
                  <div className="grid grid-cols-3 divide-x divide-[#E5DEC9]">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setHoverOpen(false);
                        setHoverDismissed(true);
                        onExecuteAgentAction({ type: 'navigateAppPage', page: 'fihris' });
                      }}
                      className="px-2 py-2 text-center text-[11px] font-medium text-[#625B4F] hover:bg-[#FBF8F1] hover:text-[#14532D] cursor-pointer"
                    >
                      Kandungan
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setHoverOpen(false);
                        setHoverDismissed(true);
                        onExecuteAgentAction({ type: 'navigateAppPage', page: 'exercises' });
                      }}
                      className="px-2 py-2 text-center text-[11px] font-medium text-[#625B4F] hover:bg-[#FBF8F1] hover:text-[#14532D] cursor-pointer"
                    >
                      Latihan
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setHoverOpen(false);
                        setHoverDismissed(true);
                        onExecuteAgentAction({ type: 'navigateAppPage', page: 'quiz' });
                      }}
                      className="px-2 py-2 text-center text-[11px] font-medium text-[#625B4F] hover:bg-[#FBF8F1] hover:text-[#14532D] cursor-pointer"
                    >
                      Kuiz
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 divide-x divide-[#E5DEC9]">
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
                      Utama {subjectDisplayName}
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
                )}

                <button
                  type="button"
                  role="menuitem"
                  onClick={handleBackToPortal}
                  className="w-full px-3.5 py-2 text-left text-xs font-medium text-[#1F1D1A] hover:bg-[#FBF8F1] hover:text-[#14532D] flex items-center gap-2.5 cursor-pointer"
                >
                  <LayoutGrid className="h-3.5 w-3.5 text-[#625B4F] shrink-0" aria-hidden="true" />
                  <span>Kembali ke Portal</span>
                </button>
              </>
            )}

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
                <p className="text-xs font-semibold text-[#1F1D1A] truncate tabular-nums">
                  {compactStatusTitle}
                </p>
                {(readingLoading || liveVoice.isGeneratingVoice) &&
                activeProgressPercent !== null ? (
                  <div className="mt-1 h-1.5 w-full rounded-full bg-[#E5DEC9] overflow-hidden">
                    <div
                      className="h-full bg-[#14532D] transition-[width] duration-200"
                      style={{ width: `${activeProgressPercent}%` }}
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
                  download={`${
                    subjectId === 'nahu'
                      ? 'Taudhih_Nahwi'
                      : subjectId === 'tauhid'
                      ? 'Tauhid_Firaq'
                      : subjectId === 'tafsir-ilmi'
                      ? 'Tafsir_Ilmi'
                      : subjectId === 'tafsir-nasafi'
                      ? 'Taysir_Tafsir_Nasafi'
                      : subjectId === 'sirah'
                      ? 'Sirah_Nabawiyah'
                      : subjectId === 'feqah'
                      ? 'Feqah_Taqrib'
                      : 'Durus_Akhlaq'
                  }_Bab_${lesson.numberLabel}_${readingLang ?? 'ms'}_${selectedVoice}.wav`}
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

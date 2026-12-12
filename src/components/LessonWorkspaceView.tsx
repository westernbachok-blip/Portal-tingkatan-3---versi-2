import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Minus,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Plus,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  getBookMetadata,
  getExercisesForLessonBySubject,
  getFlashcardsForLessonBySubject,
  getLessonForSubject,
  getLessonsForSubject,
  getQuizzesForLessonBySubject,
} from '../data/curriculum';
import type { ReadingPreferences } from '../hooks/useStudentProgress';
import type {
  AgentClientAction,
  BookmarkEntry,
  FlashcardMastery,
  LessonModuleTab,
  QuizAttempt,
  ReadingMode,
  ReadingSyncState,
  StudentProgress,
  SubjectId,
  VoiceActorName,
} from '../types/curriculum';
import {
  buildWordTimeline,
  type WordTimingEntry,
} from '../utils/lessonSpeechScript';
import {
  isModuleAudioEnabled,
  playModuleSelectSound,
  playModuleStepChime,
  setModuleAudioEnabled,
  unlockAudioEffects,
} from '../utils/soundEffects';
import { BookplateVisual } from './BookplateVisual';
import { ExerciseCard } from './ExerciseCard';
import { FlashcardsAndQuizModule } from './FlashcardsAndQuizModule';
import { QuranMp3Links } from './QuranMp3Links';
import { KaraokeText } from './TashkeelColoredText';
import { TutorPanel } from './TutorPanel';

interface LessonWorkspaceViewProps {
  subjectId?: SubjectId;
  lessonId: number;
  activeTab: LessonModuleTab;
  initialTutorMode?: 'text' | 'voice';
  readingSync?: ReadingSyncState | null;
  selectedVoice: VoiceActorName;
  onChangeVoice: (voice: VoiceActorName) => void;
  onSpeakArabicText?: (
    text: string,
    titleLabel?: string,
    quranSource?: string
  ) => void;
  onOpenPdfModal?: (bookPage?: number) => void;
  progress: StudentProgress;
  prefs: ReadingPreferences;
  onSelectLesson: (lessonId: number, tab?: LessonModuleTab) => void;
  onSelectTab: (tab: LessonModuleTab) => void;
  onExecuteAgentAction?: (action: AgentClientAction) => void;
  onSetReadingMode: (mode: ReadingMode) => void;
  onSetShowHarakat: (show: boolean) => void;
  onAdjustArabicFontScale: (delta: number) => void;
  onToggleCompleted: (lessonId: number) => void;
  onSaveBookmark: (
    entry: Omit<BookmarkEntry, 'id' | 'updatedAt'> & { id?: string }
  ) => void;
  onRemoveBookmark: (bookmarkId: string) => void;
  onSetExerciseDraft: (exerciseId: string, text: string) => void;
  onMarkExercisePracticed: (exerciseId: string) => void;
  onSetFlashcardMastery: (cardId: string, mastery: FlashcardMastery) => void;
  onRecordQuizAttempt: (attempt: Omit<QuizAttempt, 'id' | 'completedAt'>) => void;
}

const AKHLAK_MODULE_TABS: Array<{ id: LessonModuleTab; label: string }> = [
  { id: 'teks', label: '1. Teks & Kosa Kata' },
  { id: 'dalil', label: '2. Dalil & Pengajaran' },
  { id: 'latihan', label: '3. Latihan Kitab' },
  { id: 'kuiz', label: '4. Kad & Kuiz' },
  { id: 'tutor', label: '5. Tutor & Suara' },
];

const NAHU_MODULE_TABS: Array<{ id: LessonModuleTab; label: string }> = [
  { id: 'teks', label: '1. Teks & Kaidah' },
  { id: 'dalil', label: "2. Nazam & I'rab" },
  { id: 'latihan', label: '3. Latihan & Tatbiqat' },
  { id: 'kuiz', label: '4. Kad & Kuiz' },
  { id: 'tutor', label: '5. Tutor & Suara' },
];

const TAUHID_MODULE_TABS: Array<{ id: LessonModuleTab; label: string }> = [
  { id: 'teks', label: '1. Teks & Huraian' },
  { id: 'dalil', label: '2. Dalil & Syarah' },
  { id: 'latihan', label: '3. Latihan & Exam' },
  { id: 'kuiz', label: '4. Kad & Kuiz' },
  { id: 'tutor', label: '5. Tutor & Suara' },
];

const TAFSIR_ILMI_MODULE_TABS: Array<{ id: LessonModuleTab; label: string }> = [
  { id: 'teks', label: '1. Teks & Mufradat' },
  { id: 'dalil', label: "2. Dalil & I'jaz" },
  { id: 'latihan', label: '3. Latihan Kitab' },
  { id: 'kuiz', label: '4. Kad & Kuiz' },
  { id: 'tutor', label: '5. Tutor & Suara' },
];

const TAFSIR_NASAFI_MODULE_TABS: Array<{ id: LessonModuleTab; label: string }> = [
  { id: 'teks', label: '1. Teks & Mufradat' },
  { id: 'dalil', label: '2. Ayat & Asrar' },
  { id: 'latihan', label: '3. Latihan Kitab' },
  { id: 'kuiz', label: '4. Kad & Kuiz' },
  { id: 'tutor', label: '5. Tutor & Suara' },
];

const SIRAH_MODULE_TABS: Array<{ id: LessonModuleTab; label: string }> = [
  { id: 'teks', label: '1. Teks & Peristiwa' },
  { id: 'dalil', label: '2. Dalil & Ibrah' },
  { id: 'latihan', label: '3. Latihan Kitab' },
  { id: 'kuiz', label: '4. Kad & Kuiz' },
  { id: 'tutor', label: '5. Tutor & Suara' },
];

const FEQAH_MODULE_TABS: Array<{ id: LessonModuleTab; label: string }> = [
  { id: 'teks', label: '1. Teks & Hukum' },
  { id: 'dalil', label: '2. Dalil & Hujah' },
  { id: 'latihan', label: '3. Latihan Kitab' },
  { id: 'kuiz', label: '4. Kad & Kuiz' },
  { id: 'tutor', label: '5. Tutor & Suara' },
];

export const LessonWorkspaceView: React.FC<LessonWorkspaceViewProps> = ({
  subjectId = 'akhlak',
  lessonId,
  activeTab,
  initialTutorMode = 'text',
  readingSync,
  selectedVoice,
  onChangeVoice,
  onSpeakArabicText,
  onOpenPdfModal,
  progress,
  prefs,
  onSelectLesson,
  onSelectTab,
  onExecuteAgentAction,
  onSetReadingMode,
  onSetShowHarakat,
  onAdjustArabicFontScale,
  onToggleCompleted,
  onSaveBookmark,
  onRemoveBookmark,
  onSetExerciseDraft,
  onMarkExercisePracticed,
  onSetFlashcardMastery,
  onRecordQuizAttempt,
}) => {
  const [railOpen, setRailOpen] = useState(true);
  const [railHoverOpen, setRailHoverOpen] = useState(false);
  const [controlsOpen, setControlsOpen] = useState(false);
  const [noteFeedback, setNoteFeedback] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() =>
    isModuleAudioEnabled()
  );
  const [revealedCount, setRevealedCount] = useState<number>(0);
  const [burstingIndices, setBurstingIndices] = useState<number[]>([]);
  const [revealSeed, setRevealSeed] = useState<number>(0);

  const isNahu = subjectId === 'nahu';
  const isTauhid = subjectId === 'tauhid';
  const isTafsirIlmi = subjectId === 'tafsir-ilmi';
  const isTafsirNasafi = subjectId === 'tafsir-nasafi';
  const isSirah = subjectId === 'sirah';
  const isFeqah = subjectId === 'feqah';
  const moduleTabs = isNahu
    ? NAHU_MODULE_TABS
    : isTauhid
    ? TAUHID_MODULE_TABS
    : isTafsirIlmi
    ? TAFSIR_ILMI_MODULE_TABS
    : isTafsirNasafi
    ? TAFSIR_NASAFI_MODULE_TABS
    : isSirah
    ? SIRAH_MODULE_TABS
    : isFeqah
    ? FEQAH_MODULE_TABS
    : AKHLAK_MODULE_TABS;
  const bookMeta = useMemo(() => getBookMetadata(subjectId), [subjectId]);
  const subjectLessons = useMemo(
    () => getLessonsForSubject(subjectId),
    [subjectId]
  );
  const lesson = useMemo(
    () => getLessonForSubject(subjectId, lessonId),
    [subjectId, lessonId]
  );
  const exercises = useMemo(
    () => getExercisesForLessonBySubject(subjectId, lesson.id),
    [subjectId, lesson.id]
  );
  const flashcards = useMemo(
    () => getFlashcardsForLessonBySubject(subjectId, lesson.id),
    [subjectId, lesson.id]
  );
  const quizzes = useMemo(
    () => getQuizzesForLessonBySubject(subjectId, lesson.id),
    [subjectId, lesson.id]
  );

  const wordTimeline = useMemo<WordTimingEntry[]>(() => {
    if (
      !readingSync?.active ||
      (readingSync.subjectId && readingSync.subjectId !== subjectId) ||
      readingSync.lessonId !== lesson.id
    ) {
      return [];
    }
    return buildWordTimeline(
      lesson,
      readingSync.lang,
      readingSync.timings,
      readingSync.durationSec
    );
  }, [
    readingSync?.active,
    readingSync?.subjectId,
    readingSync?.lessonId,
    readingSync?.lang,
    readingSync?.timings,
    readingSync?.durationSec,
    lesson,
    subjectId,
  ]);

  const activeWord = useMemo<{ segId: string; wordIdx: number } | null>(() => {
    if (!readingSync?.active || wordTimeline.length === 0) return null;

    if (
      readingSync.forcedChunkIdx !== null &&
      readingSync.forcedChunkIdx !== undefined &&
      readingSync.forcedLastWord
    ) {
      for (let i = wordTimeline.length - 1; i >= 0; i -= 1) {
        if (wordTimeline[i].chunkIdx === readingSync.forcedChunkIdx) {
          return {
            segId: wordTimeline[i].segId,
            wordIdx: wordTimeline[i].wordIdx,
          };
        }
      }
    }

    const t = readingSync.currentTimeSec;
    let lo = 0;
    let hi = wordTimeline.length - 1;
    let candidate = wordTimeline[0];
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      const item = wordTimeline[mid];
      if (item.startSec <= t) {
        candidate = item;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    return { segId: candidate.segId, wordIdx: candidate.wordIdx };
  }, [
    readingSync?.active,
    readingSync?.currentTimeSec,
    readingSync?.forcedChunkIdx,
    readingSync?.forcedLastWord,
    wordTimeline,
  ]);

  const getActiveWordIdxFor = (segId: string): number | null =>
    activeWord && activeWord.segId === segId ? activeWord.wordIdx : null;

  useEffect(() => {
    if (!activeWord?.segId) return;
    const el = document.querySelector(`[data-karaoke-seg="${activeWord.segId}"]`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [activeWord?.segId]);

  const existingBookmark = useMemo(
    () => progress.bookmarks.find((b) => b.lessonId === lesson.id),
    [progress.bookmarks, lesson.id]
  );

  const [bookmarkNote, setBookmarkNote] = useState(existingBookmark?.note ?? '');

  useEffect(() => {
    setBookmarkNote(existingBookmark?.note ?? '');
    setNoteFeedback(false);
  }, [lesson.id, existingBookmark?.note]);

  // Sequential one-by-one reveal for the 5 module tabs with firecracker visual + audio burst
  useEffect(() => {
    setRevealedCount(0);
    setBurstingIndices([]);

    const timers: number[] = [];
    const stepMs = 240;
    const burstDurationMs = 720;

    moduleTabs.forEach((_, idx) => {
      const delayMs = 80 + idx * stepMs;
      const startId = window.setTimeout(() => {
        setRevealedCount(idx + 1);
        setBurstingIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
        playModuleStepChime(idx);
      }, delayMs);
      timers.push(startId);

      const endId = window.setTimeout(() => {
        setBurstingIndices((prev) => prev.filter((item) => item !== idx));
      }, delayMs + burstDurationMs);
      timers.push(endId);
    });

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [lesson.id, revealSeed, subjectId]);

  const handleToggleModuleSound = async () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    setModuleAudioEnabled(next);
    if (next) {
      await unlockAudioEffects();
      playModuleStepChime(0);
    }
  };

  const handleReplayModules = async () => {
    if (soundEnabled) {
      await unlockAudioEffects();
    }
    setRevealSeed((prev) => prev + 1);
  };

  const handleTabClick = (tabId: LessonModuleTab, idx: number) => {
    if (soundEnabled) {
      playModuleSelectSound(idx);
    }
    onSelectTab(tabId);
  };

  const isCompleted = progress.completedLessons.includes(lesson.id);
  const arabicParagraphPx = Math.round(22 * prefs.arabicFontScale);
  const arabicHeadingPx = Math.round(24 * prefs.arabicFontScale);

  const currentLessonIdx = subjectLessons.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentLessonIdx > 0 ? subjectLessons[currentLessonIdx - 1] : null;
  const nextLesson =
    currentLessonIdx >= 0 && currentLessonIdx < subjectLessons.length - 1
      ? subjectLessons[currentLessonIdx + 1]
      : null;

  const handleSaveBookmark = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveBookmark({
      id: existingBookmark?.id,
      lessonId: lesson.id,
      sectionTitle: `${lesson.malayTitle} (${lesson.arabicTitle})`,
      note: bookmarkNote.trim(),
    });
    setNoteFeedback(true);
    window.setTimeout(() => setNoteFeedback(false), 2500);
  };

  const renderLessonNavList = (onPick?: () => void) => (
    <>
      <div className="border-b border-[#E5DEC9] bg-[#FBF8F1] px-4 py-3 flex items-center justify-between">
        <h2 className="font-display text-sm font-semibold text-[#1F1D1A]">
          Kandungan Ringkas
        </h2>
        <span className="tabular-nums text-xs text-[#625B4F]">
          {progress.completedLessons.length}/{subjectLessons.length}
        </span>
      </div>
      <nav className="max-h-[70vh] overflow-y-auto divide-y divide-[#E5DEC9]">
        {subjectLessons.map((item) => {
          const active = item.id === lesson.id;
          const done = progress.completedLessons.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectLesson(item.id, activeTab);
                onPick?.();
              }}
              className={`w-full text-left px-4 py-2.5 transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                active
                  ? 'bg-[#14532D] text-[#FBF8F1]'
                  : 'hover:bg-[#FBF8F1] text-[#1F1D1A]'
              }`}
            >
              <div className="min-w-0">
                <p
                  className={`text-xs font-medium truncate ${
                    active ? 'text-[#FBF8F1]' : 'text-[#1F1D1A]'
                  }`}
                >
                  <span className="tabular-nums opacity-75 mr-1.5">
                    {item.numberLabel}
                  </span>
                  {item.malayTitle}
                </p>
                <p
                  className={`font-arabic text-sm truncate ${
                    active ? 'text-[#E5DEC9]' : 'text-[#625B4F]'
                  }`}
                >
                  {item.arabicTitle}
                </p>
              </div>
              {done && (
                <CheckCircle2
                  className={`h-3.5 w-3.5 shrink-0 ${
                    active ? 'text-[#FBF8F1]' : 'text-[#14532D]'
                  }`}
                  aria-label="Selesai"
                />
              )}
            </button>
          );
        })}
      </nav>
    </>
  );

  const renderReadingControlsCard = () => (
    <div className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-5 space-y-4">
      <h2 className="font-display text-base font-semibold text-[#1F1D1A] pb-2.5 border-b border-[#E5DEC9]">
        Kawalan Bacaan
      </h2>

      {/* Reading Mode */}
      <div>
        <p className="text-xs font-medium text-[#625B4F] mb-1.5">
          Paparan Teks
        </p>
        <div className="grid grid-cols-3 gap-1 rounded-lg border border-[#E5DEC9] bg-[#F4EFE4] p-1">
          {(
            [
              { id: 'bilingual', label: 'Dwibahasa' },
              { id: 'arabic', label: 'Arab' },
              { id: 'malay', label: 'Melayu' },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => onSetReadingMode(mode.id)}
              className={`rounded-md py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                prefs.readingMode === mode.id
                  ? 'bg-[#FFFFFF] text-[#1F1D1A] shadow-xs'
                  : 'text-[#625B4F] hover:text-[#1F1D1A]'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Harakat Toggle */}
      <div>
        <p className="text-xs font-medium text-[#625B4F] mb-1.5">
          Baris Arab (Tashkeel)
        </p>
        <div className="grid grid-cols-2 gap-1 rounded-lg border border-[#E5DEC9] bg-[#F4EFE4] p-1">
          <button
            type="button"
            onClick={() => onSetShowHarakat(true)}
            className={`rounded-md py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
              prefs.showHarakat
                ? 'bg-[#FFFFFF] text-[#14532D] shadow-xs'
                : 'text-[#625B4F] hover:text-[#1F1D1A]'
            }`}
          >
            Dengan Baris
          </button>
          <button
            type="button"
            onClick={() => onSetShowHarakat(false)}
            className={`rounded-md py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
              !prefs.showHarakat
                ? 'bg-[#FFFFFF] text-[#1F1D1A] shadow-xs'
                : 'text-[#625B4F] hover:text-[#1F1D1A]'
            }`}
          >
            Tanpa Baris
          </button>
        </div>
      </div>

      {/* Font Size */}
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#625B4F]">
          Saiz Teks Arab
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Kecilkan teks Arab"
            onClick={() => onAdjustArabicFontScale(-0.1)}
            disabled={prefs.arabicFontScale <= 0.85}
            className="rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] p-1.5 text-[#1F1D1A] hover:bg-[#F4EFE4] disabled:opacity-40 cursor-pointer"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="tabular-nums text-xs font-medium text-[#1F1D1A] w-10 text-center">
            {Math.round(prefs.arabicFontScale * 100)}%
          </span>
          <button
            type="button"
            aria-label="Besarkan teks Arab"
            onClick={() => onAdjustArabicFontScale(0.1)}
            disabled={prefs.arabicFontScale >= 1.35}
            className="rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] p-1.5 text-[#1F1D1A] hover:bg-[#F4EFE4] disabled:opacity-40 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mark Lesson Complete */}
      <button
        type="button"
        onClick={() => onToggleCompleted(lesson.id)}
        className={`w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
          isCompleted
            ? 'border border-[#14532D] bg-[#14532D]/10 text-[#14532D]'
            : 'bg-[#14532D] text-[#FBF8F1] hover:bg-[#0f3f22]'
        }`}
      >
        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
        <span>
          {isCompleted ? 'Bab Telah Diselesaikan' : 'Tandai Bab Ini Selesai'}
        </span>
      </button>
    </div>
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      {/* Top Breadcrumb & Rail Toggle */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-lg leading-snug text-[#625B4F]">
          <span>
            {isNahu
              ? 'Kitab Nahu'
              : isTauhid
              ? 'Kitab Tauhid'
              : isTafsirIlmi
              ? 'Kitab Tafsir Ilmi'
              : isTafsirNasafi
              ? 'Kitab Tafsir Nasafi'
              : isSirah
              ? 'Kitab Sirah'
              : isFeqah
              ? 'Kitab Feqah'
              : 'Kitab Akhlak'}
          </span>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#1F1D1A]">
            Pelajaran {lesson.numberLabel}: {lesson.malayTitle}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setControlsOpen((prev) => !prev)}
            aria-pressed={controlsOpen}
            aria-expanded={controlsOpen}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] transition-colors cursor-pointer"
          >
            {controlsOpen ? (
              <>
                <PanelRightClose className="h-3.5 w-3.5 text-[#625B4F]" aria-hidden="true" />
                <span>Sembunyi Kawalan Bacaan</span>
              </>
            ) : (
              <>
                <PanelRightOpen className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
                <span>Tunjuk Kawalan Bacaan</span>
              </>
            )}
          </button>

          <div
            className="relative hidden lg:block"
            onMouseEnter={() => {
              if (!railOpen) setRailHoverOpen(true);
            }}
            onMouseLeave={() => setRailHoverOpen(false)}
          >
            <button
              type="button"
              onClick={() => {
                setRailOpen((prev) => !prev);
                setRailHoverOpen(false);
              }}
              aria-pressed={!railOpen}
              aria-expanded={!railOpen ? railHoverOpen : undefined}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] transition-colors cursor-pointer"
            >
              {railOpen ? (
                <>
                  <PanelLeftClose className="h-3.5 w-3.5 text-[#625B4F]" aria-hidden="true" />
                  <span>Sembunyi Kandungan</span>
                </>
              ) : (
                <>
                  <PanelLeftOpen className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
                  <span>Tunjuk Kandungan ({subjectLessons.length} Bab)</span>
                </>
              )}
            </button>

            {!railOpen && railHoverOpen && (
              <div className="absolute right-0 top-full pt-2 z-30 w-80">
                <div className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] shadow-xl overflow-hidden">
                  {renderLessonNavList(() => setRailHoverOpen(false))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3-Column Workspace Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Column 1: Collapsible Kandungan Ringkas Rail */}
        {railOpen && (
          <aside
            aria-label={`Kandungan Ringkas ${subjectLessons.length} Pelajaran`}
            className="hidden lg:block lg:col-span-3 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] overflow-hidden sticky top-20"
          >
            {renderLessonNavList()}
          </aside>
        )}

        {/* Column 2: Central Reading Stage */}
        <section
          className={`${
            railOpen && controlsOpen
              ? 'lg:col-span-6'
              : !railOpen && controlsOpen
              ? 'lg:col-span-8'
              : railOpen && !controlsOpen
              ? 'lg:col-span-9'
              : 'lg:col-span-12'
          } space-y-6 min-w-0`}
        >
          {/* Lesson Title Folio Header */}
          <div className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#625B4F]">
              <span>
                Pelajaran {lesson.numberLabel} ·{' '}
                <span
                  className={
                    lesson.category === 'mazmumah'
                      ? 'font-semibold text-[#991B1B]'
                      : 'font-semibold text-[#14532D]'
                  }
                >
                  {lesson.category === 'mahmudah'
                    ? 'Sifat Mahmudah'
                    : lesson.category === 'mazmumah'
                    ? 'Sifat Mazmumah'
                    : lesson.category === 'manhaj_sejarah_tauhid'
                    ? 'Unit 1 · Manhaj & Sejarah Kalam'
                    : lesson.category === 'mabadi_marifah_tauhid'
                    ? "Unit 2 · Mabadi' & Ma'rifah"
                    : lesson.category === 'iman_islam_alam'
                    ? 'Unit 3 · Iman, Islam & Alam'
                    : lesson.category === 'insan_kesihatan'
                    ? 'Unit 1 · Insan & Kesihatan'
                    : lesson.category === 'alam_laut_cuaca'
                    ? 'Unit 2 · Air, Lautan & Cuaca'
                    : lesson.category === 'falak_angkasa'
                    ? 'Unit 3 · Falak & Angkasa'
                    : lesson.category === 'ulum_al_quran'
                    ? "Unit 1 · Pengantar 'Ulum al-Quran"
                    : lesson.category === 'surah_akhirat_taklif'
                    ? 'Unit 2 · Surah Kiamat & Penciptaan'
                    : lesson.category === 'surah_tarbiyah_tazkiyah'
                    ? 'Unit 3 · Tarbiyah, Jiwa & Sejarah'
                    : lesson.category === 'surah_qisar_muawwidhat'
                    ? "Unit 4 · Surah Pendek & Mu'awwidhat"
                    : lesson.category === 'ghazawat_diplomasi'
                    ? 'Unit 1 · Diplomasi & Ghazawat (6H–9H)'
                    : lesson.category === 'wada_akhlak_nabawi'
                    ? "Unit 2 · Haji Wada', Kewafatan & Akhlak Kenabian"
                    : lesson.category === 'tokoh_sahabat'
                    ? 'Unit 3 · Biografi 7 Sahabat Agung'
                    : lesson.category === 'kitab_zakat'
                    ? 'Unit 1 · Kitab Ahkam al-Zakah (m.s. 1–18)'
                    : lesson.category === 'kitab_nikah'
                    ? 'Unit 2 · Kitab Ahkam al-Nikah (m.s. 19–56)'
                    : lesson.category === 'maarif'
                    ? 'Unit 3 · Al-Nakirah wal-Ma\'arif'
                    : lesson.category === 'jumlah_ismiyyah'
                    ? 'Unit 4 · Al-Jumlah al-Ismiyyah'
                    : lesson.category === 'irab_bina' && lesson.id >= 3
                    ? 'Unit 2 · Abwab al-I\'rab bil-Niyabah'
                    : 'Unit 1 · Muqaddimat al-Nahwi'}
                </span>
              </span>
              <span className="flex flex-wrap items-center gap-2 tabular-nums">
                <span>
                  {bookMeta.pdfPath
                    ? `Buku Teks ${lesson.pageRange} · PDF ${lesson.pdfPages}`
                    : `Buku Teks ${lesson.pageRange}`}
                </span>
                {Boolean(bookMeta.pdfPath) &&
                  (isNahu || isTafsirIlmi || isTafsirNasafi || isSirah || isFeqah) &&
                  onOpenPdfModal &&
                  lesson.startBookPage && (
                  <>
                    <span aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={() => onOpenPdfModal(lesson.startBookPage)}
                      className="font-semibold text-[#14532D] hover:underline cursor-pointer"
                    >
                      Buka PDF m.s. {lesson.startBookPage}
                    </button>
                  </>
                )}
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <h1
                data-karaoke-seg="title-ms"
                className="font-display text-2xl sm:text-3xl font-semibold text-[#1F1D1A] text-balance"
              >
                <KaraokeText
                  text={lesson.malayTitle}
                  activeWordIdx={getActiveWordIdxFor('title-ms')}
                />
              </h1>
              <div className="flex items-center gap-2 shrink-0">
                {onSpeakArabicText && (
                  <button
                    type="button"
                    onClick={() =>
                      onSpeakArabicText(
                        lesson.arabicTitle,
                        `Tajuk Arab · Bab ${lesson.numberLabel}`
                      )
                    }
                    title="Dengar sebutan tajuk Arab (300% Tashkeel)"
                    aria-label="Dengar sebutan tajuk Arab"
                    className="rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] p-1.5 text-[#14532D] hover:border-[#14532D] cursor-pointer"
                  >
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                <p
                  data-karaoke-seg="title-ar"
                  className="font-arabic text-3xl sm:text-4xl font-bold text-[#14532D] shrink-0"
                >
                  <KaraokeText
                    text={lesson.arabicTitle}
                    isArabic
                    showHarakat={prefs.showHarakat}
                    activeWordIdx={getActiveWordIdxFor('title-ar')}
                  />
                </p>
              </div>
            </div>

            <p
              data-karaoke-seg="summary-ms"
              className="mt-3 text-sm leading-relaxed text-[#625B4F]"
            >
              <KaraokeText
                text={lesson.summaryMalay}
                activeWordIdx={getActiveWordIdxFor('summary-ms')}
              />
            </p>

            {/* 5-Module Tabs with One-by-One Visual & Audio Entrance */}
            <div className="mt-6 border-t border-[#E5DEC9] pt-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-[#625B4F]">
                  Modul Pembelajaran Bab {lesson.numberLabel}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => void handleToggleModuleSound()}
                    aria-pressed={soundEnabled}
                    title={
                      soundEnabled
                        ? 'Senyapkan kesan bunyi modul'
                        : 'Aktifkan kesan bunyi modul'
                    }
                    className="inline-flex items-center gap-1 rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2 py-1 text-[11px] font-medium text-[#625B4F] hover:border-[#14532D] hover:text-[#14532D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {soundEnabled ? (
                      <Volume2 className="h-3 w-3 text-[#14532D]" aria-hidden="true" />
                    ) : (
                      <VolumeX className="h-3 w-3 text-[#625B4F]" aria-hidden="true" />
                    )}
                    <span>{soundEnabled ? 'Bunyi Aktif' : 'Senyap'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleReplayModules()}
                    title="Mainkan semula animasi dan bunyi kemunculan modul"
                    className="inline-flex items-center gap-1 rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2 py-1 text-[11px] font-medium text-[#625B4F] hover:border-[#92641E] hover:text-[#92641E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Main Semula</span>
                  </button>
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Modul pelajaran"
                className="flex flex-wrap gap-2 min-h-[36px] overflow-visible"
              >
                {moduleTabs.map((tab, idx) => {
                  const isSelected = activeTab === tab.id;
                  const isRevealed = idx < revealedCount;
                  const isBursting = burstingIndices.includes(idx);
                  return (
                    <div key={tab.id} className="relative overflow-visible">
                      {isBursting && (
                        <span
                          key={`fc-${revealSeed}-${lesson.id}-${idx}`}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 z-20 overflow-visible"
                        >
                          <span className="firecracker-flash" />
                          <span className="firecracker-ring" />
                          <span className="firecracker-spark firecracker-spark-0" />
                          <span className="firecracker-spark firecracker-spark-1" />
                          <span className="firecracker-spark firecracker-spark-2" />
                          <span className="firecracker-spark firecracker-spark-3" />
                          <span className="firecracker-spark firecracker-spark-4" />
                          <span className="firecracker-spark firecracker-spark-5" />
                          <span className="firecracker-spark firecracker-spark-6" />
                          <span className="firecracker-spark firecracker-spark-7" />
                          <span className="firecracker-spark firecracker-spark-8" />
                          <span className="firecracker-spark firecracker-spark-9" />
                          <span className="firecracker-spark firecracker-spark-10" />
                          <span className="firecracker-spark firecracker-spark-11" />
                          <span className="firecracker-ember firecracker-ember-0" />
                          <span className="firecracker-ember firecracker-ember-1" />
                          <span className="firecracker-ember firecracker-ember-2" />
                          <span className="firecracker-ember firecracker-ember-3" />
                          <span className="firecracker-ember firecracker-ember-4" />
                          <span className="firecracker-ember firecracker-ember-5" />
                        </span>
                      )}
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => handleTabClick(tab.id, idx)}
                        className={`relative z-10 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-[transform,opacity,background-color,color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isRevealed
                            ? 'opacity-100 translate-y-0 scale-100'
                            : 'opacity-0 translate-y-2.5 scale-75 pointer-events-none'
                        } ${
                          isBursting
                            ? 'firecracker-tab-pop ring-2 ring-[#F59E0B]/80 shadow-md'
                            : ''
                        } ${
                          isSelected
                            ? 'bg-[#14532D] text-[#FBF8F1]'
                            : 'bg-[#FBF8F1] text-[#625B4F] border border-[#E5DEC9] hover:text-[#1F1D1A]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile Quick Lesson Selector */}
          <div className="lg:hidden rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-3 flex items-center justify-between gap-3">
            <label htmlFor="mobile-lesson-select" className="text-xs font-medium text-[#625B4F] shrink-0">
              Tukar Bab:
            </label>
            <select
              id="mobile-lesson-select"
              value={lesson.id}
              onChange={(e) => onSelectLesson(Number(e.target.value), activeTab)}
              className="flex-1 rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-2.5 py-1.5 text-xs text-[#1F1D1A]"
            >
              {subjectLessons.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.numberLabel}. {l.malayTitle} ({l.arabicTitle})
                </option>
              ))}
            </select>
          </div>

          {/* Active Module Stage Wrapper */}
          <div key={`${lesson.id}-${activeTab}`} className="module-stage-enter space-y-6">
          {/* MODULE 1: TEKS & KOSA KATA */}
          {activeTab === 'teks' && (
            <div className="space-y-6">
              {lesson.sections.map((section) => (
                <article
                  key={section.id}
                  className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 sm:p-7 space-y-5"
                >
                  <div className="border-b border-[#E5DEC9] pb-3 space-y-1.5">
                    {prefs.readingMode !== 'malay' && (
                      <div className="flex items-start justify-between gap-2">
                        {onSpeakArabicText && (
                          <div className="mt-1 flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                onSpeakArabicText(
                                  section.headingArabic,
                                  `${section.headingMalay} · Tajuk Arab`
                                )
                              }
                              title="Dengar tajuk Arab (Paparan 300%)"
                              aria-label={`Dengar tajuk Arab ${section.headingMalay}`}
                              className="rounded-md border border-[#E5DEC9] bg-[#FBF8F1] p-1.5 text-[#14532D] hover:border-[#14532D] cursor-pointer"
                            >
                              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                const parts = [
                                  section.headingArabic,
                                  ...section.arabicParagraphs,
                                  ...(section.bulletPointsArabic ?? []),
                                ]
                                  .map((t) => {
                                    const s = t.trim();
                                    if (!s) return '';
                                    return /[.!؟؛:۔]$/.test(s) ? s : `${s}.`;
                                  })
                                  .filter(Boolean);
                                if (parts.length > 0) {
                                  onSpeakArabicText(
                                    parts.join(' '),
                                    `${section.headingMalay} · Baca Semua`
                                  );
                                }
                              }}
                              title="Baca keseluruhan teks Arab bahagian ini"
                              className="inline-flex items-center gap-1 rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2.5 py-1 text-xs font-medium text-[#14532D] hover:border-[#14532D] hover:bg-[#F4EFE4] transition-colors whitespace-nowrap cursor-pointer"
                            >
                              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Baca semua</span>
                            </button>
                          </div>
                        )}
                        <h2
                          data-karaoke-seg={`${section.id}-head-ar`}
                          className="flex-1 font-arabic font-bold text-[#14532D] text-right leading-relaxed"
                          style={{ fontSize: `${arabicHeadingPx}px` }}
                        >
                          <KaraokeText
                            text={section.headingArabic}
                            isArabic
                            showHarakat={prefs.showHarakat}
                            activeWordIdx={getActiveWordIdxFor(`${section.id}-head-ar`)}
                          />
                        </h2>
                      </div>
                    )}
                    {prefs.readingMode !== 'arabic' && (
                      <h3
                        data-karaoke-seg={`${section.id}-head-ms`}
                        className="font-display text-lg font-semibold text-[#1F1D1A]"
                      >
                        <KaraokeText
                          text={section.headingMalay}
                          activeWordIdx={getActiveWordIdxFor(`${section.id}-head-ms`)}
                        />
                      </h3>
                    )}
                  </div>

                  {/* Paragraphs paired or filtered by readingMode */}
                  <div className="space-y-5">
                    {section.arabicParagraphs.map((arPara, idx) => {
                      const msPara = section.malayParagraphs[idx];
                      const arSegId = `${section.id}-p-${idx}-ar`;
                      const msSegId = `${section.id}-p-${idx}-ms`;
                      return (
                        <div
                          key={idx}
                          className="space-y-2.5 pb-4 last:pb-0 border-b last:border-b-0 border-[#E5DEC9]/60"
                        >
                          {prefs.readingMode !== 'malay' && (
                            <div className="space-y-1">
                              <div className="flex items-start justify-between gap-2">
                                {onSpeakArabicText && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onSpeakArabicText(
                                        arPara,
                                        `${section.headingMalay} · Perenggan ${idx + 1}`
                                      )
                                    }
                                    title="Dengar perenggan Arab (Paparan 300% Tashkeel)"
                                    aria-label={`Dengar perenggan Arab ${idx + 1}`}
                                    className="mt-2 rounded-md border border-[#E5DEC9] bg-[#FBF8F1] p-1.5 text-[#14532D] hover:border-[#14532D] shrink-0 cursor-pointer"
                                  >
                                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  </button>
                                )}
                                <p
                                  data-karaoke-seg={arSegId}
                                  className="flex-1 font-arabic text-[#1F1D1A] leading-[2.05] text-right"
                                  style={{ fontSize: `${arabicParagraphPx}px` }}
                                >
                                  <KaraokeText
                                    text={arPara}
                                    isArabic
                                    showHarakat={prefs.showHarakat}
                                    activeWordIdx={getActiveWordIdxFor(arSegId)}
                                  />
                                </p>
                              </div>
                              <QuranMp3Links
                                text={arPara}
                                onPlayVerse={onSpeakArabicText}
                                compact
                              />
                            </div>
                          )}
                          {prefs.readingMode === 'malay' && (
                            <QuranMp3Links
                              text={arPara}
                              onPlayVerse={onSpeakArabicText}
                              compact
                            />
                          )}
                          {prefs.readingMode !== 'arabic' && msPara && (
                            <p
                              data-karaoke-seg={msSegId}
                              className="text-[15px] leading-relaxed text-[#625B4F]"
                            >
                              <KaraokeText
                                text={msPara}
                                activeWordIdx={getActiveWordIdxFor(msSegId)}
                              />
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Bullet points if present */}
                  {(section.bulletPointsArabic || section.bulletPointsMalay) && (
                    <div className="rounded-xl border border-[#E5DEC9] bg-[#FBF8F1] p-4 space-y-2.5">
                      {prefs.readingMode !== 'malay' &&
                        section.bulletPointsArabic && (
                          <div className="space-y-2">
                            {onSpeakArabicText && (
                              <div className="flex justify-start">
                                <button
                                  type="button"
                                  onClick={() =>
                                    onSpeakArabicText(
                                      section.bulletPointsArabic!.join('\n'),
                                      `${section.headingMalay} · Senarai Arab`
                                    )
                                  }
                                  className="inline-flex items-center gap-1 rounded-md border border-[#E5DEC9] bg-[#FFFFFF] px-2 py-1 text-[11px] font-medium text-[#14532D] hover:border-[#14532D] cursor-pointer"
                                >
                                  <Volume2 className="h-3 w-3" aria-hidden="true" />
                                  <span>Dengar Senarai Arab</span>
                                </button>
                              </div>
                            )}
                            <ul className="space-y-2 text-right font-arabic text-[#14532D] leading-loose">
                              {section.bulletPointsArabic.map((bp, i) => {
                                const bpArId = `${section.id}-bp-${i}-ar`;
                                return (
                                  <li
                                    key={i}
                                    data-karaoke-seg={bpArId}
                                    style={{
                                      fontSize: `${Math.max(18, arabicParagraphPx - 2)}px`,
                                    }}
                                  >
                                    •{' '}
                                    <KaraokeText
                                      text={bp}
                                      isArabic
                                      showHarakat={prefs.showHarakat}
                                      activeWordIdx={getActiveWordIdxFor(bpArId)}
                                    />
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        )}
                      {prefs.readingMode !== 'arabic' &&
                        section.bulletPointsMalay && (
                          <ul className="list-disc list-inside space-y-1.5 text-sm text-[#1F1D1A]">
                            {section.bulletPointsMalay.map((bp, i) => {
                              const bpMsId = `${section.id}-bp-${i}-ms`;
                              return (
                                <li key={i} data-karaoke-seg={bpMsId}>
                                  <KaraokeText
                                    text={bp}
                                    activeWordIdx={getActiveWordIdxFor(bpMsId)}
                                  />
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      {section.bulletPointsArabic && (
                        <QuranMp3Links
                          text={section.bulletPointsArabic.join('\n')}
                          onPlayVerse={onSpeakArabicText}
                          compact
                        />
                      )}
                    </div>
                  )}

                  {section.footnote && (
                    <p className="text-xs italic text-[#625B4F] pt-1">
                      Nota kaki: {section.footnote}
                    </p>
                  )}
                </article>
              ))}

              {/* Kosa Kata Penting */}
              <article className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 sm:p-7">
                <h2 className="font-display text-xl font-semibold text-[#1F1D1A] pb-3 border-b border-[#E5DEC9]">
                  {isNahu
                    ? 'Istilah Nahu & Kosa Kata Penting'
                    : isTauhid
                    ? 'Istilah Tauhid, Kalam & Firaq Penting'
                    : isTafsirNasafi
                    ? 'Mufradat, Balaghah & Istilah Tafsir'
                    : isTafsirIlmi
                    ? 'Mufradat & Istilah Penting'
                    : isSirah
                    ? 'Mufradat & Istilah Sirah'
                    : isFeqah
                    ? 'Istilah Fiqh & Kosa Kata'
                    : 'Kosa Kata & Istilah Penting (Hawamish)'}
                </h2>
                <div className="mt-4 divide-y divide-[#E5DEC9]">
                  {lesson.glossary.map((item, idx) => (
                    <div
                      key={idx}
                      className="py-3 first:pt-0 last:pb-0 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between"
                    >
                      <div className="sm:max-w-[60%]">
                        <p className="text-sm font-medium text-[#1F1D1A]">
                          {item.meaningMalay}
                        </p>
                        {item.note && (
                          <p className="text-xs text-[#625B4F] mt-0.5">{item.note}</p>
                        )}
                      </div>
                      <div className="text-right shrink-0 flex items-center justify-end gap-2">
                        {onSpeakArabicText && (
                          <button
                            type="button"
                            onClick={() =>
                              onSpeakArabicText(
                                item.termArabic,
                                `Istilah Arab · ${item.meaningMalay}`
                              )
                            }
                            title="Dengar sebutan istilah Arab"
                            aria-label={`Dengar istilah ${item.meaningMalay}`}
                            className="rounded-md border border-[#E5DEC9] bg-[#FBF8F1] p-1 text-[#14532D] hover:border-[#14532D] cursor-pointer"
                          >
                            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                        <div>
                          <span className="font-arabic text-xl font-bold text-[#14532D]">
                            <KaraokeText
                              text={item.termArabic}
                              isArabic
                              showHarakat={prefs.showHarakat}
                            />
                          </span>
                          {item.transliteration && (
                            <span className="block text-[11px] text-[#625B4F]">
                              {item.transliteration}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              {/* Penghayatan Praktikal */}
              <article className="rounded-2xl border border-[#E5DEC9] bg-[#F4EFE4] p-6 sm:p-7">
                <p className="text-xs font-medium text-[#92641E]">
                  Amalan &amp; Penghayatan Pelajar
                </p>
                <h2
                  data-karaoke-seg="ref-title-ms"
                  className="font-display mt-1 text-xl font-semibold text-[#1F1D1A]"
                >
                  <KaraokeText
                    text={lesson.practicalReflection.titleMalay}
                    activeWordIdx={getActiveWordIdxFor('ref-title-ms')}
                  />
                </h2>
                <ul className="mt-3 list-disc list-inside space-y-1.5 text-sm text-[#1F1D1A] leading-relaxed">
                  {lesson.practicalReflection.pointsMalay.map((pt, idx) => {
                    const refPtId = `ref-pt-${idx}-ms`;
                    return (
                      <li key={idx} data-karaoke-seg={refPtId}>
                        <KaraokeText
                          text={pt}
                          activeWordIdx={getActiveWordIdxFor(refPtId)}
                        />
                      </li>
                    );
                  })}
                </ul>
                <p
                  data-karaoke-seg="ref-action-ms"
                  className="mt-4 pt-3 border-t border-[#E5DEC9] text-sm font-medium text-[#14532D]"
                >
                  <KaraokeText
                    text={`Tindakan harian: ${lesson.practicalReflection.actionPromptMalay}`}
                    activeWordIdx={getActiveWordIdxFor('ref-action-ms')}
                  />
                </p>
              </article>
            </div>
          )}

          {/* MODULE 2: DALIL & PENGAJARAN / NAZAM & I'RAB */}
          {activeTab === 'dalil' && (
            <div className="space-y-4">
              {lesson.evidences.map((ev, idx) => {
                const evArId = `ev-${ev.id}-ar`;
                const evTransId = `ev-${ev.id}-trans-ms`;
                const evTakeId = `ev-${ev.id}-take-ms`;
                const evTypeLabel =
                  ev.type === 'quran'
                    ? 'Al-Quran al-Karim'
                    : ev.type === 'hadith'
                    ? 'Hadis Nabawi'
                    : ev.type === 'alfiyah'
                    ? 'Alfiyah Ibnu Malik'
                    : ev.type === 'syahid'
                    ? 'Syahid Nahu / Syair'
                    : 'Kata Hikmah / Athar';
                const evPrefix =
                  ev.type === 'alfiyah'
                    ? 'Nazam'
                    : ev.type === 'syahid'
                    ? 'Syahid'
                    : 'Dalil';

                return (
                  <article
                    key={ev.id}
                    className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 sm:p-7 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs pb-3 border-b border-[#E5DEC9]">
                      <span className="font-semibold text-[#92641E]">
                        {evPrefix} {idx + 1} · {evTypeLabel}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-[#625B4F]">{ev.sourceMalay}</span>
                        {onSpeakArabicText && (
                          <button
                            type="button"
                            onClick={() =>
                              onSpeakArabicText(
                                ev.arabicText,
                                `${evPrefix} ${idx + 1} · ${ev.sourceMalay}`,
                                ev.type === 'quran'
                                  ? `${ev.sourceMalay} · ${ev.sourceArabic}`
                                  : undefined
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2 py-1 text-[11px] font-medium text-[#14532D] hover:border-[#14532D] cursor-pointer"
                          >
                            <Volume2 className="h-3 w-3" aria-hidden="true" />
                            <span>{ev.type === 'alfiyah' ? 'Baca Bait' : 'Baca Dalil'}</span>
                          </button>
                        )}
                      </div>
                    </div>

                    <p
                      data-karaoke-seg={evArId}
                      className="font-arabic text-[#14532D] leading-[2.1] text-right"
                      style={{ fontSize: `${Math.max(22, arabicParagraphPx + 2)}px` }}
                    >
                      <KaraokeText
                        text={ev.arabicText}
                        isArabic
                        showHarakat={prefs.showHarakat}
                        activeWordIdx={getActiveWordIdxFor(evArId)}
                      />
                    </p>

                    <p className="font-arabic text-sm text-[#625B4F] text-right">
                      {ev.sourceArabic}
                    </p>

                    <div className="rounded-xl border border-[#E5DEC9] bg-[#FBF8F1] p-4 space-y-2">
                      <p
                        data-karaoke-seg={evTransId}
                        className="text-sm leading-relaxed text-[#1F1D1A]"
                      >
                        &quot;
                        <KaraokeText
                          text={ev.malayTranslation}
                          activeWordIdx={getActiveWordIdxFor(evTransId)}
                        />
                        &quot;
                      </p>
                      <p
                        data-karaoke-seg={evTakeId}
                        className="text-xs font-medium text-[#14532D]"
                      >
                        <KaraokeText
                          text={`Pengajaran utama: ${ev.takeawayMalay}`}
                          activeWordIdx={getActiveWordIdxFor(evTakeId)}
                        />
                      </p>
                    </div>

                    <QuranMp3Links
                      text={ev.arabicText}
                      fallbackSourceLabel={
                        ev.type === 'quran'
                          ? `${ev.sourceMalay} · ${ev.sourceArabic}`
                          : undefined
                      }
                      onPlayVerse={onSpeakArabicText}
                    />
                  </article>
                );
              })}

              {/* Nahu Model Analisis I'rab (Namazij lil-I'rab) */}
              {isNahu && lesson.irabModels && lesson.irabModels.length > 0 && (
                <section className="pt-2 space-y-4">
                  <div className="rounded-2xl border border-[#E5DEC9] bg-[#FBF8F1] px-6 py-4 flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-[#92641E]">
                        نَمَاذِجُ لِلْإِعْرَابِ · Analisis Tatabahasa Kata Demi Kata
                      </p>
                      <h2 className="font-display text-xl font-semibold text-[#1F1D1A]">
                        Model Analisis I&apos;rab Kitab
                      </h2>
                    </div>
                    <span className="font-arabic text-lg font-bold text-[#14532D]">
                      نَمَاذِجُ لِلْإِعْرَابِ
                    </span>
                  </div>

                  {lesson.irabModels.map((model, mIdx) => (
                    <article
                      key={model.id}
                      className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DEC9] pb-3">
                        <span className="text-xs font-semibold text-[#92641E]">
                          Model I&apos;rab {mIdx + 1} · {model.titleMalay}
                        </span>
                        {onSpeakArabicText && (
                          <button
                            type="button"
                            onClick={() =>
                              onSpeakArabicText(
                                model.sentenceArabic,
                                `Model I'rab ${mIdx + 1} · ${model.titleMalay}`
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-md border border-[#E5DEC9] bg-[#FBF8F1] px-2 py-1 text-[11px] font-medium text-[#14532D] hover:border-[#14532D] cursor-pointer"
                          >
                            <Volume2 className="h-3 w-3" aria-hidden="true" />
                            <span>Dengar Ayat</span>
                          </button>
                        )}
                      </div>

                      <div className="rounded-xl border border-[#E5DEC9] bg-[#FBF8F1] p-4 space-y-1.5">
                        <p
                          dir="rtl"
                          lang="ar"
                          className="font-arabic text-2xl font-bold text-[#14532D] text-right leading-relaxed"
                        >
                          <KaraokeText
                            text={model.sentenceArabic}
                            isArabic
                            showHarakat={prefs.showHarakat}
                          />
                        </p>
                        <p className="text-sm text-[#625B4F]">{model.contextMalay}</p>
                        <QuranMp3Links
                          text={model.sentenceArabic}
                          onPlayVerse={onSpeakArabicText}
                          compact
                        />
                      </div>

                      <div className="divide-y divide-[#E5DEC9] rounded-xl border border-[#E5DEC9] overflow-hidden">
                        {model.breakdown.map((row, rIdx) => (
                          <div
                            key={rIdx}
                            className="grid grid-cols-1 md:grid-cols-12 gap-2 px-4 py-3 bg-[#FFFFFF] hover:bg-[#FBF8F1]/60"
                          >
                            <div className="md:col-span-3 md:text-right">
                              <span
                                dir="rtl"
                                lang="ar"
                                className="font-arabic text-xl font-bold text-[#14532D]"
                              >
                                <KaraokeText
                                  text={row.wordArabic}
                                  isArabic
                                  showHarakat={prefs.showHarakat}
                                />
                              </span>
                            </div>
                            <div className="md:col-span-9 space-y-1">
                              <p
                                dir="rtl"
                                lang="ar"
                                className="font-arabic text-lg text-[#1F1D1A] text-right leading-relaxed"
                              >
                                <KaraokeText
                                  text={row.analysisArabic}
                                  isArabic
                                  showHarakat={prefs.showHarakat}
                                />
                              </p>
                              <p className="text-xs text-[#625B4F] leading-relaxed">
                                {row.analysisMalay}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </article>
                  ))}
                </section>
              )}
            </div>
          )}

          {/* MODULE 3: LATIHAN KITAB */}
          {activeTab === 'latihan' && (
            <div className="space-y-4">
              {exercises.length === 0 ? (
                <div className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 text-sm text-[#625B4F]">
                  Tiada soalan latihan berasingan direkodkan untuk bab ini.
                </div>
              ) : (
                exercises.map((ex) => (
                  <ExerciseCard
                    key={ex.id}
                    subjectId={subjectId}
                    exercise={ex}
                    draft={progress.exerciseDrafts[ex.id] ?? ''}
                    isPracticed={progress.practicedExercises.includes(ex.id)}
                    showHarakat={prefs.showHarakat}
                    arabicFontScale={prefs.arabicFontScale}
                    onDraftChange={(txt) => onSetExerciseDraft(ex.id, txt)}
                    onMarkPracticed={() => onMarkExercisePracticed(ex.id)}
                    onSpeakArabicText={onSpeakArabicText}
                  />
                ))
              )}
            </div>
          )}

          {/* MODULE 4: KAD IMBAS & KUIZ */}
          {activeTab === 'kuiz' && (
            <FlashcardsAndQuizModule
              scopeTitle={`Bab ${lesson.numberLabel}: ${lesson.malayTitle}`}
              lessonId={lesson.id}
              cards={flashcards}
              questions={quizzes}
              flashcardMastery={progress.flashcardMastery}
              showHarakat={prefs.showHarakat}
              onSetCardMastery={onSetFlashcardMastery}
              onRecordQuizAttempt={onRecordQuizAttempt}
              onSpeakArabicText={onSpeakArabicText}
            />
          )}

          {/* MODULE 5: TUTOR AI & SUARA */}
          {activeTab === 'tutor' && (
            <TutorPanel
              subjectId={subjectId}
              lesson={lesson}
              initialMode={initialTutorMode}
              selectedVoice={selectedVoice}
              onChangeVoice={onChangeVoice}
              onSpeakArabicText={onSpeakArabicText}
              pageContext={`Pelajar sedang membuka Ruang Bacaan Pelajaran (Modul 5: Tutor & Suara) bagi kitab ${bookMeta.malaySeriesTitle}, Pelajaran ${lesson.numberLabel}: ${lesson.malayTitle} (${lesson.arabicTitle}).`}
              onExecuteAgentAction={onExecuteAgentAction}
            />
          )}
          </div>

          {/* Bottom Prev / Next Lesson Footer */}
          <div className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-4 flex items-center justify-between gap-4">
            {prevLesson ? (
              <button
                type="button"
                onClick={() => onSelectLesson(prevLesson.id, 'teks')}
                className="inline-flex items-center gap-2 text-left text-xs font-medium text-[#1F1D1A] hover:text-[#14532D] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  Bab {prevLesson.numberLabel}: {prevLesson.malayTitle}
                </span>
              </button>
            ) : (
              <span />
            )}

            {nextLesson ? (
              <button
                type="button"
                onClick={() => onSelectLesson(nextLesson.id, 'teks')}
                className="inline-flex items-center gap-2 text-right text-xs font-medium text-[#14532D] hover:underline cursor-pointer"
              >
                <span>
                  Bab {nextLesson.numberLabel}: {nextLesson.malayTitle}
                </span>
                <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            ) : (
              <span className="text-xs text-[#625B4F]">
                {isNahu
                  ? 'Tamat Bab 10 (Semua 10 Bab Lengkap)'
                  : isTauhid
                  ? 'Tamat Bab 07 (Semua 7 Bab Lengkap)'
                  : isTafsirIlmi
                  ? 'Tamat Topik 10 (Semua 10 Topik Lengkap)'
                  : isTafsirNasafi
                  ? 'Tamat Pelajaran 38 (Semua 38 Pelajaran Lengkap)'
                  : isSirah
                  ? 'Tamat Pelajaran 17 (Semua 17 Pelajaran Lengkap)'
                  : isFeqah
                  ? 'Tamat Pelajaran 11 (Semua 11 Pelajaran Lengkap)'
                  : 'Tamat Bab 15'}
              </span>
            )}
          </div>
        </section>

        {/* Column 3: Right Reading Controls, Bookmark Note & Visual Aid */}
        {controlsOpen && (
          <aside
            aria-label="Kawalan bacaan dan ilustrasi"
            className={`${
              railOpen ? 'lg:col-span-3' : 'lg:col-span-4'
            } space-y-5 lg:sticky lg:top-20`}
          >
          {/* Reading Controls */}
          {renderReadingControlsCard()}

          {/* Visual Bookplate / Conceptual Diagram */}
          <BookplateVisual lesson={lesson} compact />

          {/* Bookmark & Personal Note */}
          <form
            onSubmit={handleSaveBookmark}
            className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-5 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="bookmark-note"
                className="font-display text-sm font-semibold text-[#1F1D1A]"
              >
                Penanda &amp; Nota Bab Ini
              </label>
              <Bookmark className="h-4 w-4 text-[#92641E]" aria-hidden="true" />
            </div>

            <textarea
              id="bookmark-note"
              rows={3}
              value={bookmarkNote}
              onChange={(e) => setBookmarkNote(e.target.value)}
              placeholder="Catat isi penting atau ayat dalil hafalan..."
              className="w-full rounded-xl border border-[#E5DEC9] bg-[#FBF8F1] px-3 py-2 text-xs text-[#1F1D1A] placeholder:text-[#625B4F] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20"
            />

            <div className="flex items-center justify-between gap-2">
              <button
                type="submit"
                className="rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3 py-1.5 text-xs font-semibold text-[#1F1D1A] hover:border-[#14532D] hover:text-[#14532D] cursor-pointer"
              >
                {existingBookmark ? 'Kemaskini Penanda' : 'Simpan Penanda'}
              </button>

              {existingBookmark && (
                <button
                  type="button"
                  onClick={() => onRemoveBookmark(existingBookmark.id)}
                  className="text-xs font-medium text-[#991B1B] hover:underline cursor-pointer"
                >
                  Padam
                </button>
              )}
            </div>

            {noteFeedback && (
              <p className="text-xs font-medium text-[#14532D]">
                Nota penanda disimpan secara lokal.
              </p>
            )}
          </form>
        </aside>
        )}
      </div>
    </main>
  );
};

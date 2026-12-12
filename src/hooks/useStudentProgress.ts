import { useCallback, useEffect, useState } from 'react';
import type {
  BookmarkEntry,
  FlashcardMastery,
  QuizAttempt,
  ReadingMode,
  StudentProgress,
  SubjectId,
} from '../types/curriculum';

const STORAGE_KEYS: Record<SubjectId, string> = {
  akhlak: 'durus_akhlaq_t3_progress_v1',
  nahu: 'taudhih_nahu_t3_progress_v1',
  tauhid: 'taudhih_tauhid_t3_progress_v1',
  'tafsir-ilmi': 'tafsir_ilmi_t3_progress_v1',
  'tafsir-nasafi': 'tafsir_nasafi_t3_progress_v1',
  sirah: 'sirah_nabawiyah_t3_progress_v1',
  feqah: 'feqah_taqrib_t3_progress_v1',
};
const PREFS_KEY = 'durus_akhlaq_t3_prefs_v1';

export interface ReadingPreferences {
  readingMode: ReadingMode;
  showHarakat: boolean;
  arabicFontScale: number; // 1 = standard (22px), range 0.85 to 1.35
}

const DEFAULT_PROGRESS: StudentProgress = {
  lastVisitedLessonId: 1,
  completedLessons: [],
  practicedExercises: [],
  exerciseDrafts: {},
  bookmarks: [],
  flashcardMastery: {},
  quizHistory: [],
};

const DEFAULT_PREFS: ReadingPreferences = {
  readingMode: 'bilingual',
  showHarakat: true,
  arabicFontScale: 1,
};

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') {
    return fallback;
  }
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    const parsed = JSON.parse(raw) as Partial<T>;
    return { ...fallback, ...parsed };
  } catch {
    return fallback;
  }
}

export function useStudentProgress(subjectId: SubjectId = 'akhlak') {
  const [progressBySubject, setProgressBySubject] = useState<
    Record<SubjectId, StudentProgress>
  >(() => ({
    akhlak: readStorage<StudentProgress>(STORAGE_KEYS.akhlak, DEFAULT_PROGRESS),
    nahu: readStorage<StudentProgress>(STORAGE_KEYS.nahu, DEFAULT_PROGRESS),
    tauhid: readStorage<StudentProgress>(STORAGE_KEYS.tauhid, DEFAULT_PROGRESS),
    'tafsir-ilmi': readStorage<StudentProgress>(
      STORAGE_KEYS['tafsir-ilmi'],
      DEFAULT_PROGRESS
    ),
    'tafsir-nasafi': readStorage<StudentProgress>(
      STORAGE_KEYS['tafsir-nasafi'],
      DEFAULT_PROGRESS
    ),
    sirah: readStorage<StudentProgress>(
      STORAGE_KEYS.sirah,
      DEFAULT_PROGRESS
    ),
    feqah: readStorage<StudentProgress>(
      STORAGE_KEYS.feqah,
      DEFAULT_PROGRESS
    ),
  }));

  const [prefs, setPrefs] = useState<ReadingPreferences>(() =>
    readStorage<ReadingPreferences>(PREFS_KEY, DEFAULT_PREFS)
  );

  const progress = progressBySubject[subjectId];

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.akhlak,
        JSON.stringify(progressBySubject.akhlak)
      );
      window.localStorage.setItem(
        STORAGE_KEYS.nahu,
        JSON.stringify(progressBySubject.nahu)
      );
      window.localStorage.setItem(
        STORAGE_KEYS.tauhid,
        JSON.stringify(progressBySubject.tauhid)
      );
      window.localStorage.setItem(
        STORAGE_KEYS['tafsir-ilmi'],
        JSON.stringify(progressBySubject['tafsir-ilmi'])
      );
      window.localStorage.setItem(
        STORAGE_KEYS['tafsir-nasafi'],
        JSON.stringify(progressBySubject['tafsir-nasafi'])
      );
      window.localStorage.setItem(
        STORAGE_KEYS.sirah,
        JSON.stringify(progressBySubject.sirah)
      );
      window.localStorage.setItem(
        STORAGE_KEYS.feqah,
        JSON.stringify(progressBySubject.feqah)
      );
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [progressBySubject]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [prefs]);

  const updateActiveProgress = useCallback(
    (updater: (prev: StudentProgress) => StudentProgress) => {
      setProgressBySubject((prevMap) => {
        const current = prevMap[subjectId];
        const next = updater(current);
        if (next === current) return prevMap;
        return {
          ...prevMap,
          [subjectId]: next,
        };
      });
    },
    [subjectId]
  );

  const setLastVisitedLesson = useCallback(
    (lessonId: number) => {
      updateActiveProgress((prev) =>
        prev.lastVisitedLessonId === lessonId
          ? prev
          : { ...prev, lastVisitedLessonId: lessonId }
      );
    },
    [updateActiveProgress]
  );

  const toggleLessonCompleted = useCallback(
    (lessonId: number) => {
      updateActiveProgress((prev) => {
        const exists = prev.completedLessons.includes(lessonId);
        const completedLessons = exists
          ? prev.completedLessons.filter((id) => id !== lessonId)
          : [...prev.completedLessons, lessonId].sort((a, b) => a - b);
        return { ...prev, completedLessons };
      });
    },
    [updateActiveProgress]
  );

  const setExerciseDraft = useCallback(
    (exerciseId: string, text: string) => {
      updateActiveProgress((prev) => ({
        ...prev,
        exerciseDrafts: {
          ...prev.exerciseDrafts,
          [exerciseId]: text,
        },
      }));
    },
    [updateActiveProgress]
  );

  const markExercisePracticed = useCallback(
    (exerciseId: string) => {
      updateActiveProgress((prev) => {
        if (prev.practicedExercises.includes(exerciseId)) {
          return prev;
        }
        return {
          ...prev,
          practicedExercises: [...prev.practicedExercises, exerciseId],
        };
      });
    },
    [updateActiveProgress]
  );

  const saveBookmark = useCallback(
    (entry: Omit<BookmarkEntry, 'id' | 'updatedAt'> & { id?: string }) => {
      const now = new Date().toISOString();
      updateActiveProgress((prev) => {
        const existingIndex = prev.bookmarks.findIndex(
          (b) =>
            (entry.id && b.id === entry.id) ||
            (b.lessonId === entry.lessonId &&
              (b.sectionId ?? '') === (entry.sectionId ?? ''))
        );
        if (existingIndex >= 0) {
          const updated = [...prev.bookmarks];
          updated[existingIndex] = {
            ...updated[existingIndex],
            sectionTitle: entry.sectionTitle,
            note: entry.note,
            updatedAt: now,
          };
          return { ...prev, bookmarks: updated };
        }
        const newEntry: BookmarkEntry = {
          id: entry.id ?? `bm-${entry.lessonId}-${Date.now()}`,
          lessonId: entry.lessonId,
          sectionId: entry.sectionId,
          sectionTitle: entry.sectionTitle,
          note: entry.note,
          updatedAt: now,
        };
        return { ...prev, bookmarks: [newEntry, ...prev.bookmarks] };
      });
    },
    [updateActiveProgress]
  );

  const updateBookmarkNote = useCallback(
    (bookmarkId: string, note: string) => {
      const now = new Date().toISOString();
      updateActiveProgress((prev) => ({
        ...prev,
        bookmarks: prev.bookmarks.map((b) =>
          b.id === bookmarkId ? { ...b, note, updatedAt: now } : b
        ),
      }));
    },
    [updateActiveProgress]
  );

  const removeBookmark = useCallback(
    (bookmarkId: string) => {
      updateActiveProgress((prev) => ({
        ...prev,
        bookmarks: prev.bookmarks.filter((b) => b.id !== bookmarkId),
      }));
    },
    [updateActiveProgress]
  );

  const setFlashcardMastery = useCallback(
    (cardId: string, mastery: FlashcardMastery) => {
      updateActiveProgress((prev) => ({
        ...prev,
        flashcardMastery: {
          ...prev.flashcardMastery,
          [cardId]: mastery,
        },
      }));
    },
    [updateActiveProgress]
  );

  const recordQuizAttempt = useCallback(
    (attempt: Omit<QuizAttempt, 'id' | 'completedAt'>) => {
      const entry: QuizAttempt = {
        ...attempt,
        id: `quiz-${Date.now()}`,
        completedAt: new Date().toISOString(),
      };
      updateActiveProgress((prev) => ({
        ...prev,
        quizHistory: [entry, ...prev.quizHistory].slice(0, 30),
      }));
    },
    [updateActiveProgress]
  );

  const resetProgress = useCallback(() => {
    setProgressBySubject((prevMap) => ({
      ...prevMap,
      [subjectId]: DEFAULT_PROGRESS,
    }));
    try {
      window.localStorage.removeItem(STORAGE_KEYS[subjectId]);
    } catch {
      // Ignore storage error
    }
  }, [subjectId]);

  const setReadingMode = useCallback((readingMode: ReadingMode) => {
    setPrefs((prev) => ({ ...prev, readingMode }));
  }, []);

  const setShowHarakat = useCallback((showHarakat: boolean) => {
    setPrefs((prev) => ({ ...prev, showHarakat }));
  }, []);

  const adjustArabicFontScale = useCallback((delta: number) => {
    setPrefs((prev) => {
      const next = Math.min(
        1.35,
        Math.max(0.85, Number((prev.arabicFontScale + delta).toFixed(2)))
      );
      return { ...prev, arabicFontScale: next };
    });
  }, []);

  return {
    progress,
    progressBySubject,
    prefs,
    setLastVisitedLesson,
    toggleLessonCompleted,
    setExerciseDraft,
    markExercisePracticed,
    saveBookmark,
    updateBookmarkNote,
    removeBookmark,
    setFlashcardMastery,
    recordQuizAttempt,
    resetProgress,
    setReadingMode,
    setShowHarakat,
    adjustArabicFontScale,
  };
}

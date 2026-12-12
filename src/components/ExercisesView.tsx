import React, { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  getBookMetadata,
  getExercisesForSubject,
  getLessonForSubject,
  getLessonsForSubject,
} from '../data/curriculum';
import type { ReadingPreferences } from '../hooks/useStudentProgress';
import type { StudentProgress, SubjectId } from '../types/curriculum';
import { normalizeSearchText } from '../utils/arabic';
import { ExerciseCard } from './ExerciseCard';

interface ExercisesViewProps {
  subjectId?: SubjectId;
  progress: StudentProgress;
  prefs: ReadingPreferences;
  onSetShowHarakat: (show: boolean) => void;
  onSetExerciseDraft: (exerciseId: string, text: string) => void;
  onMarkExercisePracticed: (exerciseId: string) => void;
  onOpenLesson: (lessonId: number) => void;
  onSpeakArabicText?: (
    text: string,
    titleLabel?: string,
    quranSource?: string
  ) => void;
}

export const ExercisesView: React.FC<ExercisesViewProps> = ({
  subjectId = 'akhlak',
  progress,
  prefs,
  onSetShowHarakat,
  onSetExerciseDraft,
  onMarkExercisePracticed,
  onOpenLesson,
  onSpeakArabicText,
}) => {
  const [selectedLessonId, setSelectedLessonId] = useState<number | 'all'>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    setSelectedLessonId('all');
    setQuery('');
  }, [subjectId]);

  const isNahu = subjectId === 'nahu';
  const isTauhid = subjectId === 'tauhid';
  const isTafsirIlmi = subjectId === 'tafsir-ilmi';
  const isTafsirNasafi = subjectId === 'tafsir-nasafi';
  const isSirah = subjectId === 'sirah';
  const isFeqah = subjectId === 'feqah';
  const bookMeta = useMemo(() => getBookMetadata(subjectId), [subjectId]);
  const lessons = useMemo(() => getLessonsForSubject(subjectId), [subjectId]);
  const exercises = useMemo(() => getExercisesForSubject(subjectId), [subjectId]);

  const filteredExercises = useMemo(() => {
    const normQuery = normalizeSearchText(query);
    return exercises.filter((ex) => {
      if (selectedLessonId !== 'all' && ex.lessonId !== selectedLessonId) {
        return false;
      }
      if (!normQuery) {
        return true;
      }
      const lesson = getLessonForSubject(subjectId, ex.lessonId);
      const haystack = normalizeSearchText(
        `${ex.arabicQuestion} ${ex.malayQuestion} ${ex.modelAnswerMalay} ${lesson.malayTitle} ${lesson.arabicTitle}`
      );
      return haystack.includes(normQuery);
    });
  }, [exercises, query, selectedLessonId, subjectId]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="flex flex-col gap-4 border-b border-[#E5DEC9] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-[#92641E]">
            {isNahu
              ? 'أَسْئِلَةٌ وَتَطْبِيْقَاتٌ · Bab 01–10 (m.s. 4–239)'
              : isTauhid
              ? 'أَسْئِلَةُ المُقَرَّرِ وَامْتِحَانَاتُ الأَزْهَرِ · Bab 01–07 (m.s. 3–35)'
              : isTafsirIlmi
              ? 'أَسْئِلَةُ التَّفْسِيْرِ العِلْمِيِّ · Topik 01–10 (m.s. 4–38)'
              : isTafsirNasafi
              ? "أَسْئِلَةُ تَيْسِيْرِ تَفْسِيْرِ النَّسَفِيِّ · Pelajaran 01–38 (m.s. 3–161)"
              : isSirah
              ? 'الأَسْئِلَةُ الشَّامِلَةُ فِي السِّيْرَةِ النَّبَوِيَّةِ · Pelajaran 01–17 (m.s. 73–79)'
              : isFeqah
              ? 'أَسْئِلَةُ الفِقْهِ الشَّافِعِيِّ · Pelajaran 01–11 (m.s. 1–56)'
              : 'نَمَاذِجُ الأَسْئِلَةِ وَالتَّمْرِيْنَاتُ · m.s. 40–49'}
          </p>
          <h1 className="font-display mt-1.5 text-3xl sm:text-4xl font-semibold text-[#1F1D1A] text-balance">
            {isNahu
              ? 'Latihan & Tatbiqat Nahu'
              : isTauhid
              ? 'Latihan Tauhid & Soalan Peperiksaan'
              : isTafsirIlmi
              ? "Latihan Tafsir & I'jaz 'Ilmi"
              : isTafsirNasafi
              ? "Latihan Taysir Tafsir al-Nasafi (Juzuk 'Amma)"
              : isSirah
              ? 'Latihan Rasmi Al-Sirah al-Nabawiyyah'
              : isFeqah
              ? "Latihan Fiqh Syafi'i (Zakat & Nikah)"
              : 'Latihan Buku Teks & Jawapan Contoh'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#625B4F]">
            Semua {exercises.length} soalan rasmi daripada kitab {bookMeta.malaySeriesTitle} lengkap dengan ruang jawapan pelajar, skema pemarkahan, dan semakan Tutor AI.
          </p>
        </div>

        <div className="text-sm text-[#625B4F] tabular-nums">
          <span className="font-semibold text-[#14532D]">
            {progress.practicedExercises.length} / {exercises.length}
          </span>{' '}
          soalan telah dilatih
        </div>
      </div>

      {/* Filter Toolbar */}
      <section className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <label htmlFor="exercise-lesson-filter" className="sr-only">
              Pilih pelajaran
            </label>
            <select
              id="exercise-lesson-filter"
              value={selectedLessonId}
              onChange={(e) => {
                const val = e.target.value;
                setSelectedLessonId(val === 'all' ? 'all' : Number(val));
              }}
              className="rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#1F1D1A] focus:border-[#14532D] focus:outline-none"
            >
              <option value="all">
                Semua {lessons.length} Pelajaran ({exercises.length} soalan)
              </option>
              {lessons.map((l) => (
                <option key={l.id} value={l.id}>
                  Bab {l.numberLabel}: {l.malayTitle} ({l.arabicTitle})
                </option>
              ))}
            </select>
          </div>

          <div className="inline-flex items-center gap-1 rounded-lg border border-[#E5DEC9] bg-[#F4EFE4] p-1">
            <button
              type="button"
              onClick={() => onSetShowHarakat(true)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                prefs.showHarakat
                  ? 'bg-[#FFFFFF] text-[#14532D] shadow-xs'
                  : 'text-[#625B4F]'
              }`}
            >
              Dengan Baris
            </button>
            <button
              type="button"
              onClick={() => onSetShowHarakat(false)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                !prefs.showHarakat
                  ? 'bg-[#FFFFFF] text-[#1F1D1A] shadow-xs'
                  : 'text-[#625B4F]'
              }`}
            >
              Tanpa Baris
            </button>
          </div>

          {selectedLessonId !== 'all' && (
            <button
              type="button"
              onClick={() => onOpenLesson(selectedLessonId)}
              className="text-xs font-semibold text-[#14532D] hover:underline cursor-pointer"
            >
              Baca Teks Bab {String(selectedLessonId).padStart(2, '0')}
            </button>
          )}
        </div>

        <div className="relative w-full lg:w-80">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#625B4F]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari soalan Arab atau Melayu..."
            aria-label="Cari soalan latihan"
            className="w-full rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] py-2 pl-9 pr-3 text-sm text-[#1F1D1A] placeholder:text-[#625B4F] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20"
          />
        </div>
      </section>

      {/* Exercise List */}
      <section className="mt-6 space-y-5">
        {filteredExercises.length === 0 ? (
          <div className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-10 text-center">
            <p className="font-display text-lg font-medium text-[#1F1D1A]">
              Tiada soalan latihan ditemui
            </p>
            <p className="mt-1 text-sm text-[#625B4F]">
              Cuba pilih semua pelajaran atau padamkan kata carian.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedLessonId('all');
                setQuery('');
              }}
              className="mt-4 rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-4 py-2 text-xs font-medium text-[#1F1D1A] cursor-pointer"
            >
              Set Semula Penapis
            </button>
          </div>
        ) : (
          filteredExercises.map((ex) => {
            const lesson = getLessonForSubject(subjectId, ex.lessonId);
            return (
              <ExerciseCard
                key={ex.id}
                subjectId={subjectId}
                exercise={ex}
                lessonTitleMalay={`Bab ${lesson.numberLabel}: ${lesson.malayTitle}`}
                draft={progress.exerciseDrafts[ex.id] ?? ''}
                isPracticed={progress.practicedExercises.includes(ex.id)}
                showHarakat={prefs.showHarakat}
                arabicFontScale={prefs.arabicFontScale}
                onDraftChange={(txt) => onSetExerciseDraft(ex.id, txt)}
                onMarkPracticed={() => onMarkExercisePracticed(ex.id)}
                onSpeakArabicText={onSpeakArabicText}
              />
            );
          })
        )}
      </section>
    </main>
  );
};

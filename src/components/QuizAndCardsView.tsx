import React, { useEffect, useMemo, useState } from 'react';
import {
  getFlashcardsForLessonBySubject,
  getFlashcardsForSubject,
  getLessonForSubject,
  getLessonsForSubject,
  getQuizzesForLessonBySubject,
  getQuizzesForSubject,
} from '../data/curriculum';
import type { ReadingPreferences } from '../hooks/useStudentProgress';
import type {
  FlashcardMastery,
  QuizAttempt,
  StudentProgress,
  SubjectId,
} from '../types/curriculum';
import { FlashcardsAndQuizModule } from './FlashcardsAndQuizModule';

interface QuizAndCardsViewProps {
  subjectId?: SubjectId;
  progress: StudentProgress;
  prefs: ReadingPreferences;
  onSetCardMastery: (cardId: string, mastery: FlashcardMastery) => void;
  onRecordQuizAttempt: (attempt: Omit<QuizAttempt, 'id' | 'completedAt'>) => void;
  onSpeakArabicText?: (
    text: string,
    titleLabel?: string,
    quranSource?: string
  ) => void;
}

export const QuizAndCardsView: React.FC<QuizAndCardsViewProps> = ({
  subjectId = 'akhlak',
  progress,
  prefs,
  onSetCardMastery,
  onRecordQuizAttempt,
  onSpeakArabicText,
}) => {
  const [scopeLessonId, setScopeLessonId] = useState<number | 'all'>('all');

  useEffect(() => {
    setScopeLessonId('all');
  }, [subjectId]);

  const lessons = useMemo(() => getLessonsForSubject(subjectId), [subjectId]);
  const allCards = useMemo(() => getFlashcardsForSubject(subjectId), [subjectId]);
  const allQuizzes = useMemo(() => getQuizzesForSubject(subjectId), [subjectId]);

  const cards = useMemo(
    () =>
      scopeLessonId === 'all'
        ? allCards
        : getFlashcardsForLessonBySubject(subjectId, scopeLessonId),
    [allCards, scopeLessonId, subjectId]
  );

  const questions = useMemo(
    () =>
      scopeLessonId === 'all'
        ? allQuizzes
        : getQuizzesForLessonBySubject(subjectId, scopeLessonId),
    [allQuizzes, scopeLessonId, subjectId]
  );

  const scopeTitle =
    scopeLessonId === 'all'
      ? `Simulasi Menyeluruh ${lessons.length} Bab`
      : `Bab ${getLessonForSubject(subjectId, scopeLessonId).numberLabel}: ${getLessonForSubject(subjectId, scopeLessonId).malayTitle}`;

  const masteredCount = Object.values(progress.flashcardMastery).filter(
    (m) => m === 'mastered'
  ).length;
  const reviewCount = Object.values(progress.flashcardMastery).filter(
    (m) => m === 'review'
  ).length;

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="flex flex-col gap-4 border-b border-[#E5DEC9] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-[#92641E]">
            المُرَاجَعَةُ وَالاِخْتِبَارُ الذَّاتِيُّ · Kad Imbas &amp; Ujian Kendiri
          </p>
          <h1 className="font-display mt-1.5 text-3xl sm:text-4xl font-semibold text-[#1F1D1A] text-balance">
            Kad Imbas &amp; Kuiz Ulang Kaji
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#625B4F]">
            {subjectId === 'nahu'
              ? `Hafal istilah nahu dan bait Alfiyah menggunakan kad imbas dwibahasa, kemudian uji penguasaan melalui kuiz Bab 01–${String(lessons.length).padStart(2, '0')}.`
              : subjectId === 'tauhid'
              ? `Hafal istilah tauhid, aliran firaq dan dalil akidah menggunakan kad imbas dwibahasa, kemudian uji penguasaan melalui kuiz Bab 01–${String(lessons.length).padStart(2, '0')}.`
              : subjectId === 'tafsir-ilmi'
              ? `Hafal mufradat al-Quran, fakta sains I'jaz 'Ilmi dan ayat kauniyyah menggunakan kad imbas dwibahasa, kemudian uji penguasaan melalui kuiz Topik 01–${String(lessons.length).padStart(2, '0')}.`
              : subjectId === 'tafsir-nasafi'
              ? `Hafal mufradat al-Quran, asrar balaghiyyah, dan pengajaran surah Juzuk 'Amma menggunakan kad imbas dwibahasa, kemudian uji penguasaan melalui kuiz Pelajaran 01–${String(lessons.length).padStart(2, '0')}.`
              : subjectId === 'sirah'
              ? `Hafal peristiwa ghazawat, khutbah Wada', sifat kepimpinan Nabi SAW, dan ketokohan 7 sahabat agung menggunakan kad imbas dwibahasa, kemudian uji penguasaan melalui kuiz Pelajaran 01–${String(lessons.length).padStart(2, '0')}.`
              : subjectId === 'feqah'
              ? `Hafal istilah fiqh al-Syafi'i, syarat sah zakat, hukum nikah, talak, rujuk dan iddah menggunakan kad imbas dwibahasa, kemudian uji penguasaan melalui kuiz Pelajaran 01–${String(lessons.length).padStart(2, '0')}.`
              : 'Hafal istilah Arab dan dalil teras menggunakan kad imbas dwibahasa, kemudian uji penguasaan melalui kuiz bab demi bab atau simulasi 15 bab.'}
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-[#625B4F] tabular-nums">
          <span>
            <strong className="text-[#14532D]">{masteredCount}</strong> dikuasai
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong className="text-[#92641E]">{reviewCount}</strong> perlu ulang
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong className="text-[#1F1D1A]">{allCards.length}</strong> jumlah kad
          </span>
        </div>
      </div>

      {/* Scope Selector */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <label
            htmlFor="quiz-scope-select"
            className="text-xs font-medium text-[#625B4F]"
          >
            Skop Ulang Kaji:
          </label>
          <select
            id="quiz-scope-select"
            value={scopeLessonId}
            onChange={(e) => {
              const val = e.target.value;
              setScopeLessonId(val === 'all' ? 'all' : Number(val));
            }}
            className="rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#1F1D1A] focus:border-[#14532D] focus:outline-none"
          >
            <option value="all">
              Simulasi Semua {lessons.length} Bab ({allCards.length} kad · {allQuizzes.length} soalan)
            </option>
            {lessons.map((l) => (
              <option key={l.id} value={l.id}>
                Bab {l.numberLabel}: {l.malayTitle} ({l.arabicTitle})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-8">
          <FlashcardsAndQuizModule
            scopeTitle={scopeTitle}
            lessonId={scopeLessonId}
            cards={cards}
            questions={questions}
            flashcardMastery={progress.flashcardMastery}
            showHarakat={prefs.showHarakat}
            onSetCardMastery={onSetCardMastery}
            onRecordQuizAttempt={onRecordQuizAttempt}
            onSpeakArabicText={onSpeakArabicText}
          />
        </div>

        {/* Recent Quiz Attempts Sidebar */}
        <aside className="lg:col-span-4 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6">
          <h2 className="font-display text-lg font-semibold text-[#1F1D1A] pb-3 border-b border-[#E5DEC9]">
            Rekod Kuiz Terkini
          </h2>
          {progress.quizHistory.length === 0 ? (
            <p className="mt-4 text-sm text-[#625B4F] leading-relaxed">
              Belum ada rekod kuiz. Lengkapkan kuiz kendiri dan tekan "Tamat &amp; Simpan Skor" untuk melihat catatan markah anda di sini.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-[#E5DEC9]">
              {progress.quizHistory.slice(0, 6).map((attempt) => {
                const pct = Math.round((attempt.score / attempt.total) * 100);
                return (
                  <li key={attempt.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#1F1D1A] truncate">
                        {attempt.scope}
                      </p>
                      <p className="text-[11px] text-[#625B4F]">
                        {new Date(attempt.completedAt).toLocaleDateString('ms-MY', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </p>
                    </div>
                    <div className="text-right shrink-0 tabular-nums">
                      <p className="text-sm font-semibold text-[#14532D]">
                        {attempt.score}/{attempt.total}
                      </p>
                      <p className="text-[11px] text-[#625B4F]">{pct}%</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </aside>
      </div>
    </main>
  );
};

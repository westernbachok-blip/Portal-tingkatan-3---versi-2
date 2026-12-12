import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, FileText, GraduationCap } from 'lucide-react';
import {
  getBookMetadata,
  getExercisesForSubject,
  getFlashcardsForSubject,
  getLessonForSubject,
  getLessonsForSubject,
  normalizeSubjectId,
} from '../data/curriculum';
import { NAHU_TOC_CHAPTERS } from '../data/nahuMetadata';
import type { AppView, LessonModuleTab, StudentProgress } from '../types/curriculum';
import { PORTAL_SUBJECTS } from './PortalView';
import { YikLogo } from './YikLogo';

interface HomeViewProps {
  selectedSubjectId: string;
  teacherName: string;
  progress: StudentProgress;
  onOpenLesson: (lessonId: number, initialTab?: LessonModuleTab) => void;
  onOpenVoiceTutor: (lessonId: number) => void;
  onNavigate: (view: AppView) => void;
  onOpenMuqaddimah: () => void;
  onOpenPdfModal: (bookPage?: number) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  selectedSubjectId,
  teacherName,
  progress,
  onOpenLesson,
  onOpenVoiceTutor,
  onNavigate,
  onOpenMuqaddimah,
  onOpenPdfModal,
}) => {
  const [heroImgError, setHeroImgError] = useState(false);

  useEffect(() => {
    setHeroImgError(false);
  }, [selectedSubjectId]);

  const selectedSubject =
    PORTAL_SUBJECTS.find((s) => s.id === selectedSubjectId) ?? PORTAL_SUBJECTS[0];
  const isInteractiveBook = selectedSubject.available;
  const subjectId = normalizeSubjectId(selectedSubject.id);
  const isNahu = subjectId === 'nahu' && isInteractiveBook;
  const isTauhid = subjectId === 'tauhid' && isInteractiveBook;
  const isTafsirIlmi = subjectId === 'tafsir-ilmi' && isInteractiveBook;
  const isTafsirNasafi = subjectId === 'tafsir-nasafi' && isInteractiveBook;
  const isSirah = subjectId === 'sirah' && isInteractiveBook;
  const isFeqah = subjectId === 'feqah' && isInteractiveBook;

  const bookMetadata = getBookMetadata(subjectId);
  const subjectLessons = getLessonsForSubject(subjectId);
  const subjectExercises = getExercisesForSubject(subjectId);
  const subjectFlashcards = getFlashcardsForSubject(subjectId);

  const activeLesson = getLessonForSubject(subjectId, progress.lastVisitedLessonId);
  const completedCount = progress.completedLessons.length;
  const practicedCount = progress.practicedExercises.length;
  const masteredCardsCount = Object.values(progress.flashcardMastery).filter(
    (m) => m === 'mastered'
  ).length;

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10 space-y-10">
      {/* Top Back to Portal Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('portal')}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
          <span>Kembali ke Portal Tingkatan 3</span>
        </button>

        <span className="text-xs font-medium text-[#625B4F]">
          Subjek Dipilih:{' '}
          <strong className="text-[#14532D]">{selectedSubject.malayName}</strong>
        </span>
      </div>

      {/* TIER 1: BOOK COVER FRONTISPIECE */}
      <section
        aria-label={`Kulit Buku ${selectedSubject.bookTitleMalay}`}
        className="mx-auto max-w-5xl rounded-2xl border-2 border-[#92641E]/45 bg-[#FFFFFF] p-3 sm:p-4 shadow-sm"
      >
        <div className="rounded-xl border border-[#E5DEC9] bg-[#FBF8F1]/60 px-6 py-8 sm:px-10 sm:py-10 flex flex-col items-center text-center">
          {/* Yayasan Islam Kelantan Logo & Institutional Header */}
          <YikLogo className="h-20 w-20 sm:h-24 sm:w-24" />

          <div className="mt-4 space-y-1">
            <p className="font-arabic text-lg sm:text-xl font-bold text-[#14532D]">
              المُؤَسَّسَةُ الإِسْلَامِيَّةُ بِكَلَنْتَان
            </p>
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#92641E]">
              Yayasan Islam Kelantan · Kitab Teks Digital Tingkatan 3
            </p>
          </div>

          <div className="my-6 h-px w-32 bg-[#92641E]/40" aria-hidden="true" />

          {/* Book Title in Arabic and Malay */}
          <div className="max-w-3xl space-y-2">
            <h1 className="font-arabic text-3xl sm:text-5xl font-bold text-[#14532D] leading-snug">
              {selectedSubject.bookTitleArabic}
            </h1>
            <p className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#1F1D1A] text-balance">
              {selectedSubject.bookTitleMalay}
            </p>
            <p className="text-sm sm:text-base text-[#625B4F] max-w-2xl mx-auto leading-relaxed">
              {isInteractiveBook
                ? isNahu
                  ? `Kitab teks rasmi sukatan Yayasan Islam Kelantan karya ${bookMetadata.authorMalay} dalam format aplikasi dwibahasa Arab & Bahasa Melayu bersama bimbingan ${teacherName}.`
                  : isTauhid
                  ? `Kitab teks rasmi sukatan Maahad Azhari & Yayasan Islam Kelantan karya ${bookMetadata.authorMalay} dalam format aplikasi dwibahasa Arab & Bahasa Melayu bersama bimbingan ${teacherName}.`
                  : isTafsirIlmi
                  ? `Kitab teks rasmi Maahad Tahfiz al-Quran Aliran Sains (YIK) dalam format aplikasi dwibahasa Arab & Bahasa Melayu berserta huraian I'jaz 'Ilmi dan bimbingan ${teacherName}.`
                  : isTafsirNasafi
                  ? `Kitab teks rasmi sukatan Tingkatan 3 YIK & Al-Azhar dalam format aplikasi dwibahasa Arab & Bahasa Melayu berserta Asrar Balaghiyyah dan bimbingan ${teacherName}.`
                  : isSirah
                  ? `Kitab teks rasmi sukatan Maahad Azhari & Yayasan Islam Kelantan karya ${bookMetadata.authorMalay} dalam format aplikasi dwibahasa Arab & Bahasa Melayu bersama bimbingan ${teacherName}.`
                  : isFeqah
                  ? `Kitab teks rasmi Fiqh Mazhab Syafi'i sukatan Maahad Azhari & Yayasan Islam Kelantan dalam format aplikasi dwibahasa Arab & Bahasa Melayu bersama bimbingan ${teacherName}.`
                  : `Kitab teks rasmi sukatan Yayasan Islam Kelantan dalam format aplikasi dwibahasa Arab dan Bahasa Melayu bersama bimbingan ${teacherName}.`
                : `${selectedSubject.subtitle}. Modul digital interaktif untuk kitab ini sedang disusun dalam Portal Tingkatan 3 Yayasan Islam Kelantan.`}
            </p>
          </div>

          {/* Uniform Postcard-Size Cover Artwork */}
          <div className="mt-6 w-full max-w-[360px] aspect-[3/2] overflow-hidden rounded-xl border border-[#E5DEC9] bg-[#F4EFE4] shadow-xs">
            {isInteractiveBook && Boolean(bookMetadata.subjectIllustration) && !heroImgError ? (
              <img
                src={bookMetadata.subjectIllustration}
                alt={`Kulit hadapan manuskrip ${selectedSubject.bookTitleMalay}`}
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center bg-[#F4EFE4]">
                <GraduationCap className="h-9 w-9 text-[#92641E] mb-2" aria-hidden="true" />
                <p className="font-arabic text-2xl text-[#14532D]">
                  {selectedSubject.bookTitleArabic}
                </p>
                <p className="font-display mt-1 text-xs font-semibold text-[#1F1D1A]">
                  Yayasan Islam Kelantan
                </p>
              </div>
            )}
          </div>

          {/* Primary Start Button "Mula" + Supporting Links */}
          {isInteractiveBook ? (
            <>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenLesson(activeLesson.id, 'teks')}
                  className="inline-flex items-center gap-2.5 rounded-lg bg-[#14532D] px-8 py-3 text-base font-semibold text-[#FBF8F1] hover:bg-[#0f3f22] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
                >
                  <span>Mula</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('fihris')}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] px-4 py-3 text-sm font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BookOpen className="h-4 w-4 text-[#92641E]" aria-hidden="true" />
                  <span>
                    {isNahu
                      ? `Kandungan ${NAHU_TOC_CHAPTERS.length} Bab`
                      : isTafsirNasafi || isSirah || isFeqah
                      ? `Kandungan ${subjectLessons.length} Pelajaran`
                      : isTafsirIlmi
                      ? `Kandungan ${subjectLessons.length} Topik`
                      : `Kandungan ${subjectLessons.length} Bab`}
                  </span>
                </button>
              </div>

              <p className="mt-3 text-xs text-[#625B4F]">
                Pelajaran aktif semasa: Bab {activeLesson.numberLabel} ·{' '}
                <span className="font-medium text-[#1F1D1A]">
                  {activeLesson.malayTitle}
                </span>
              </p>
            </>
          ) : (
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('portal')}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] px-5 py-3 text-sm font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
                <span>Pilih Subjek Lain di Portal</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenLesson(activeLesson.id, 'teks')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#14532D] px-6 py-3 text-sm font-semibold text-[#FBF8F1] hover:bg-[#0f3f22] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Buka Kitab Akhlak</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Developer Attribution & Cover Colophon */}
          <div className="mt-7 w-full border-t border-[#E5DEC9] pt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#625B4F]">
            <p className="font-semibold text-[#1F1D1A]">
              Apps dibangunkan oleh: Dr. Zukeri Ibrahim
            </p>
            {isInteractiveBook && (
              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={onOpenMuqaddimah}
                  className="font-medium text-[#14532D] hover:underline cursor-pointer"
                >
                  Muqaddimah Kitab
                </button>
                {Boolean(bookMetadata.pdfPath) && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenPdfModal(
                        isNahu
                          ? 4
                          : isTafsirIlmi || isTafsirNasafi || isSirah || isFeqah
                          ? 0
                          : undefined
                      )
                    }
                    className="inline-flex items-center gap-1 font-medium text-[#625B4F] hover:text-[#14532D] cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Kitab PDF Asal</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* TIER 2: 4-COLUMN PROGRESS & STUDY SHORTCUTS */}
      {isInteractiveBook && (
        <section
          aria-label={`Ringkasan kemajuan pelajar ${selectedSubject.malayName}`}
          className="grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          <button
            type="button"
            onClick={() => onNavigate('fihris')}
            className="text-left rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-5 hover:border-[#92641E] transition-colors cursor-pointer"
          >
            <p className="text-xs font-medium text-[#625B4F]">Pelajaran Selesai</p>
            <p className="font-display tabular-nums mt-2 text-2xl font-semibold text-[#1F1D1A]">
              {completedCount}{' '}
              <span className="text-base font-normal text-[#625B4F]">
                / {subjectLessons.length}
              </span>
            </p>
            <p className="mt-1 text-xs text-[#625B4F]">
              {isNahu
                ? `${subjectLessons.length} Bab Interaktif · ${NAHU_TOC_CHAPTERS.length} Bab Fihris`
                : isTauhid
                ? '7 Bab Interaktif · Akidah & Firaq'
                : isTafsirIlmi
                ? "10 Topik · Ayat Kauniyyah & I'jaz"
                : isTafsirNasafi
                ? "1 Pengantar · 37 Surah Juzuk 'Amma"
                : isSirah
                ? '10 Sirah/Akhlak · 7 Sahabat'
                : isFeqah
                ? '4 Kitab Zakat · 7 Kitab Nikah'
                : '10 Mahmudah · 5 Mazmumah'}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('exercises')}
            className="text-left rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-5 hover:border-[#92641E] transition-colors cursor-pointer"
          >
            <p className="text-xs font-medium text-[#625B4F]">Latihan Buku Teks</p>
            <p className="font-display tabular-nums mt-2 text-2xl font-semibold text-[#1F1D1A]">
              {practicedCount}{' '}
              <span className="text-base font-normal text-[#625B4F]">
                / {subjectExercises.length}
              </span>
            </p>
            <p className="mt-1 text-xs text-[#625B4F]">
              {isNahu
                ? 'Soalan & Tatbiqat Nahu'
                : isTauhid
                ? 'Soalan Kitab & Exam al-Azhar'
                : isTafsirIlmi
                ? "Soalan Al-As'ilah (Topik 1–10)"
                : isTafsirNasafi
                ? "Soalan Al-As'ilah (Pelajaran 1–38)"
                : isSirah
                ? 'Soalan Rasmi Kitab (m.s. 73–79)'
                : isFeqah
                ? "Soalan Fiqh Syafi'i (m.s. 1–56)"
                : "Soalan Namazij al-As'ilah"}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="text-left rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-5 hover:border-[#92641E] transition-colors cursor-pointer"
          >
            <p className="text-xs font-medium text-[#625B4F]">Kad Imbas Dikuasai</p>
            <p className="font-display tabular-nums mt-2 text-2xl font-semibold text-[#1F1D1A]">
              {masteredCardsCount}{' '}
              <span className="text-base font-normal text-[#625B4F]">
                / {subjectFlashcards.length}
              </span>
            </p>
            <p className="mt-1 text-xs text-[#625B4F]">
              {isNahu
                ? 'Istilah Nahu & Bait Alfiyah'
                : isTauhid
                ? 'Istilah Akidah & Dalil'
                : isTafsirIlmi
                ? "Mufradat & Fakta I'jaz 'Ilmi"
                : isTafsirNasafi
                ? 'Mufradat & Asrar Balaghiyyah'
                : isSirah
                ? 'Fakta Ghazawat & Sahabat'
                : isFeqah
                ? 'Hukum Zakat, Nikah & Talak'
                : 'Istilah & Dalil Teras'}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onOpenVoiceTutor(activeLesson.id)}
            className="text-left rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-5 hover:border-[#14532D] transition-colors cursor-pointer"
          >
            <p className="text-xs font-medium text-[#625B4F]">Bimbingan Suara AI</p>
            <p className="font-display mt-2 text-xl font-semibold text-[#14532D]">
              {teacherName}
            </p>
            <p className="mt-1 text-xs text-[#625B4F]">
              Soal jawab suara &amp; teks
            </p>
          </button>
        </section>
      )}
    </main>
  );
};

import React, { useMemo, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, FileText, Search } from 'lucide-react';
import { ALL_EXERCISES, ALL_LESSONS, getExercisesForSubject, getLessonsForSubject } from '../data/curriculum';
import { BOOK_METADATA } from '../data/muqaddimah';
import { NAHU_BOOK_METADATA, NAHU_TOC_CHAPTERS } from '../data/nahuMetadata';
import type { LessonModuleTab, MoralCategory, StudentProgress, SubjectId } from '../types/curriculum';
import { normalizeSearchText } from '../utils/arabic';

interface FihrisViewProps {
  subjectId?: SubjectId;
  progress: StudentProgress;
  onOpenLesson: (lessonId: number, initialTab?: LessonModuleTab) => void;
  onOpenMuqaddimah: () => void;
  onOpenPdfModal?: (bookPage?: number) => void;
}

type CategoryFilter = 'all' | MoralCategory;
type NahuUnitFilter = 'all' | 'unit1' | 'unit2' | 'unit3' | 'unit4';

export const FihrisView: React.FC<FihrisViewProps> = ({
  subjectId = 'akhlak',
  progress,
  onOpenLesson,
  onOpenMuqaddimah,
  onOpenPdfModal,
}) => {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [nahuUnitFilter, setNahuUnitFilter] = useState<NahuUnitFilter>('all');
  const [expandedNahuChapters, setExpandedNahuChapters] = useState<Record<number, boolean>>({
    1: true,
    2: true,
  });
  const [query, setQuery] = useState('');
  const [muqaddimahImgError, setMuqaddimahImgError] = useState(false);

  const isNahu = subjectId === 'nahu';

  const exerciseCounts = useMemo(() => {
    const map: Record<number, number> = {};
    const list = getExercisesForSubject(subjectId);
    for (const ex of list) {
      map[ex.lessonId] = (map[ex.lessonId] ?? 0) + 1;
    }
    return map;
  }, [subjectId]);

  const filteredLessons = useMemo(() => {
    const normQuery = normalizeSearchText(query);
    return ALL_LESSONS.filter((lesson) => {
      if (filter !== 'all' && lesson.category !== filter) {
        return false;
      }
      if (!normQuery) {
        return true;
      }
      const haystack = normalizeSearchText(
        `${lesson.numberLabel} ${lesson.arabicTitle} ${lesson.malayTitle} ${lesson.summaryMalay}`
      );
      return haystack.includes(normQuery);
    });
  }, [filter, query]);

  const filteredNahuChapters = useMemo(() => {
    const normQuery = normalizeSearchText(query);
    return NAHU_TOC_CHAPTERS.filter((entry) => {
      if (nahuUnitFilter === 'unit1' && !entry.unitLabelMalay.startsWith('Unit 1')) {
        return false;
      }
      if (nahuUnitFilter === 'unit2' && !entry.unitLabelMalay.startsWith('Unit 2')) {
        return false;
      }
      if (nahuUnitFilter === 'unit3' && !entry.unitLabelMalay.startsWith('Unit 3')) {
        return false;
      }
      if (nahuUnitFilter === 'unit4' && !entry.unitLabelMalay.startsWith('Unit 4')) {
        return false;
      }
      if (!normQuery) {
        return true;
      }
      const subtopicsText = entry.subtopics
        .map((st) => `${st.titleArabic} ${st.titleMalay}`)
        .join(' ');
      const haystack = normalizeSearchText(
        `${entry.numberLabel} ${entry.arabicTitle} ${entry.malayTitle} ${entry.summaryMalay} ${entry.unitLabelMalay} ${subtopicsText}`
      );
      return haystack.includes(normQuery);
    });
  }, [nahuUnitFilter, query]);

  const nahuInteractiveLessons = getLessonsForSubject('nahu');
  const nahuExercises = getExercisesForSubject('nahu');

  const mahmudahCount = ALL_LESSONS.filter((l) => l.category === 'mahmudah').length;
  const mazmumahCount = ALL_LESSONS.filter((l) => l.category === 'mazmumah').length;

  const toggleExpandChapter = (chapterNumber: number) => {
    setExpandedNahuChapters((prev) => ({
      ...prev,
      [chapterNumber]: !prev[chapterNumber],
    }));
  };

  if (isNahu) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {/* Nahu Page Title */}
        <div className="flex flex-col gap-4 border-b border-[#E5DEC9] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[#92641E]">
              فِهْرِسُ الكِتَابِ · Kandungan Taudhih al-Nahwi Tingkatan 3 · 10 Bab (240 m.s.)
            </p>
            <h1 className="font-display mt-1.5 text-3xl sm:text-4xl font-semibold text-[#1F1D1A] text-balance">
              Kandungan Kitab &amp; Muqaddimah
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#625B4F]">
              Teroka kesemua 10 bab utama Syarah Ibnu Aqil (44 subtopik lengkap). Bab 01–02 (Unit 1) tersedia dengan modul bacaan interaktif dan I&apos;rab; Bab 03–10 berpaut terus ke halaman PDF kitab asal.
            </p>
          </div>

          <div className="text-sm text-[#625B4F] tabular-nums">
            <span className="font-semibold text-[#1F1D1A]">
              {progress.completedLessons.length} / {nahuInteractiveLessons.length}
            </span>{' '}
            pelajaran Unit 1 selesai
          </div>
        </div>

        {/* 00 · Muqaddimah Kitab Banner (Dr. Abdul Aziz Muhammad Fakhir) */}
        <section className="mt-6 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] overflow-hidden">
          <div className="flex flex-col md:flex-row items-stretch">
            <div className="bg-[#F4EFE4] p-4 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#E5DEC9]">
              <div className="w-full max-w-[360px] md:w-[320px] aspect-[3/2] overflow-hidden rounded-xl border border-[#E5DEC9] bg-[#FBF8F1]">
                {!muqaddimahImgError ? (
                  <img
                    src={NAHU_BOOK_METADATA.manuscriptHeroPhoto}
                    alt="Kulit hadapan kitab Taudhih al-Nahwi: Syarah Ibnu Aqil Tingkatan 3"
                    referrerPolicy="no-referrer"
                    onError={() => setMuqaddimahImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                    <BookOpen className="h-7 w-7 text-[#92641E] mb-1.5" aria-hidden="true" />
                    <p className="font-arabic text-2xl text-[#14532D]">مُقَدِّمَةُ المُؤَلِّفِ</p>
                  </div>
                )}
              </div>
            </div>
            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#92641E]">
                    00 · Muqaddimah Pengarang (m.s. 3)
                  </span>
                  <span className="font-arabic text-xl text-[#14532D]">مُقَدِّمَةُ المُؤَلِّفِ</span>
                </div>
                <h2 className="font-display mt-2 text-xl font-semibold text-[#1F1D1A]">
                  Kata Pengantar {NAHU_BOOK_METADATA.authorMalay}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#625B4F]">
                  Metodologi penyusunan Taudhih al-Nahwi bagi memudahkan Syarah Ibnu Aqil dengan pendahuluan contoh (Amthilah), perbincangan kaedah, model I&apos;rab (Namazij lil-I&apos;rab), dan latihan Tatbiqat.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#625B4F]">
                  Penerbit: {NAHU_BOOK_METADATA.publisherMalay}
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {onOpenPdfModal && (
                    <button
                      type="button"
                      onClick={() => onOpenPdfModal(3)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3.5 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] transition-colors cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-[#92641E]" aria-hidden="true" />
                      <span>PDF Muqaddimah (m.s. 3)</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onOpenMuqaddimah}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-[#FBF8F1] hover:bg-[#0f3f22] transition-colors cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Baca Muqaddimah Penuh</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Unit Filter & Search Toolbar */}
        <section className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Penapis unit kitab Taudhih al-Nahwi"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#E5DEC9] bg-[#F4EFE4] p-1 self-start"
          >
            {[
              { id: 'all' as NahuUnitFilter, label: `Semua (${NAHU_TOC_CHAPTERS.length} Bab)` },
              { id: 'unit1' as NahuUnitFilter, label: 'Unit 1: Muqaddimah' },
              { id: 'unit2' as NahuUnitFilter, label: "Unit 2: I'rab Niyabah" },
              { id: 'unit3' as NahuUnitFilter, label: "Unit 3: Nakirah & Ma'rifah" },
              { id: 'unit4' as NahuUnitFilter, label: "Unit 4: Mubtada' & Khabar" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={nahuUnitFilter === tab.id}
                onClick={() => setNahuUnitFilter(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  nahuUnitFilter === tab.id
                    ? 'bg-[#FFFFFF] text-[#14532D] shadow-xs'
                    : 'text-[#625B4F] hover:text-[#1F1D1A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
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
              placeholder="Cari bab atau subtopik Nahu..."
              aria-label="Cari bab atau subtopik dalam Bahasa Arab atau Bahasa Melayu"
              className="w-full rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] py-2 pl-9 pr-3 text-sm text-[#1F1D1A] placeholder:text-[#625B4F] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20"
            />
          </div>
        </section>

        {/* 10-Chapter Nahu Fihris Table */}
        <section className="mt-6 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] overflow-hidden">
          {filteredNahuChapters.length === 0 ? (
            <div className="p-10 text-center">
              <p className="font-display text-lg font-medium text-[#1F1D1A]">
                Tiada bab sepadan dengan carian &quot;{query}&quot;
              </p>
              <p className="mt-1 text-sm text-[#625B4F]">
                Cuba kata kunci seperti &quot;الكلام&quot;, &quot;tanwin&quot;, &quot;mubtada&quot;, atau kosongkan penapis.
              </p>
              <button
                type="button"
                onClick={() => {
                  setNahuUnitFilter('all');
                  setQuery('');
                }}
                className="mt-4 rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-4 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] cursor-pointer"
              >
                Tunjuk Semua 10 Bab
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#E5DEC9]">
              {filteredNahuChapters.map((entry) => {
                const lessonId = entry.lessonId;
                const isInteractive = entry.interactiveAvailable && Boolean(lessonId);
                const isCompleted =
                  lessonId !== undefined && progress.completedLessons.includes(lessonId);
                const isCurrent =
                  lessonId !== undefined && progress.lastVisitedLessonId === lessonId;
                const exCount = lessonId !== undefined ? exerciseCounts[lessonId] ?? 0 : 0;
                const isExpanded = Boolean(expandedNahuChapters[entry.chapterNumber]);

                return (
                  <div
                    key={entry.chapterNumber}
                    className="p-5 sm:px-6 hover:bg-[#FBF8F1]/60 transition-colors"
                  >
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="flex items-start gap-4 min-w-0 flex-1">
                        <span className="font-display tabular-nums text-lg font-semibold text-[#92641E] pt-0.5 shrink-0 w-7">
                          {entry.numberLabel}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                            <h3 className="font-display text-lg font-semibold text-[#1F1D1A]">
                              {entry.malayTitle}
                            </h3>
                            <span dir="rtl" lang="ar" className="font-arabic text-xl font-bold text-[#14532D]">
                              {entry.arabicTitle}
                            </span>
                          </div>

                          <p className="mt-1 text-sm text-[#625B4F]">
                            {entry.summaryMalay}
                          </p>

                          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#625B4F]">
                            <span className="font-medium text-[#14532D]">
                              {entry.unitLabelMalay}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{entry.pageRange}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              {entry.subtopics.length} subtopik
                            </span>
                            <span aria-hidden="true">·</span>
                            {isInteractive ? (
                              <span
                                className={
                                  isCompleted
                                    ? 'font-semibold text-[#14532D]'
                                    : isCurrent
                                    ? 'font-medium text-[#92641E]'
                                    : 'text-[#14532D]'
                                }
                              >
                                {isCompleted
                                  ? 'Selesai (Modul Interaktif)'
                                  : isCurrent
                                  ? 'Terakhir dibaca'
                                  : `Modul Interaktif + ${exCount} Latihan`}
                              </span>
                            ) : (
                              <span className="text-[#625B4F]">
                                Sukatan Penuh · PDF Asal Tersedia
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0 pl-11 lg:pl-0">
                        <button
                          type="button"
                          onClick={() => toggleExpandChapter(entry.chapterNumber)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#625B4F] hover:text-[#1F1D1A] hover:bg-[#F4EFE4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>{isExpanded ? 'Tutup Subtopik' : 'Subtopik'}</span>
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>

                        {onOpenPdfModal && (
                          <button
                            type="button"
                            onClick={() => onOpenPdfModal(entry.startBookPage)}
                            className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isInteractive
                                ? 'border border-[#E5DEC9] bg-[#FBF8F1] text-[#1F1D1A] hover:bg-[#F4EFE4]'
                                : 'bg-[#14532D] font-semibold text-[#FBF8F1] hover:bg-[#0f3f22]'
                            }`}
                          >
                            {isInteractive
                              ? `PDF m.s. ${entry.startBookPage}`
                              : `Buka di PDF (m.s. ${entry.startBookPage})`}
                          </button>
                        )}

                        {isInteractive && lessonId !== undefined && (
                          <>
                            <button
                              type="button"
                              onClick={() => onOpenLesson(lessonId, 'latihan')}
                              className="rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3.5 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              Latihan ({exCount})
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenLesson(lessonId, 'teks')}
                              className="rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-[#FBF8F1] hover:bg-[#0f3f22] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              Buka Pelajaran
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Subtopics Roadmap Drawer */}
                    {isExpanded && (
                      <div className="mt-4 ml-11 rounded-xl border border-[#E5DEC9] bg-[#FBF8F1] divide-y divide-[#E5DEC9]/70">
                        {entry.subtopics.map((st, sIdx) => (
                          <div
                            key={`${entry.chapterNumber}-${sIdx}`}
                            className="flex flex-col gap-1.5 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between"
                          >
                            <div className="min-w-0 flex-1">
                              <p
                                dir="rtl"
                                lang="ar"
                                className="font-arabic text-base font-bold text-[#1F1D1A] text-right sm:text-left"
                              >
                                {st.titleArabic}
                              </p>
                              <p className="text-xs text-[#625B4F]">
                                {st.titleMalay}
                              </p>
                            </div>
                            {onOpenPdfModal ? (
                              <button
                                type="button"
                                onClick={() => onOpenPdfModal(st.bookPage)}
                                className="self-start sm:self-center text-xs font-medium text-[#14532D] hover:underline tabular-nums whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                Buka di PDF · m.s. {st.bookPage}
                              </button>
                            ) : (
                              <span className="text-xs text-[#625B4F] tabular-nums whitespace-nowrap shrink-0">
                                m.s. {st.bookPage}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Direct Banner to Unit 1 Exercises */}
        <section className="mt-6 rounded-xl border border-[#E5DEC9] bg-[#F4EFE4] p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-arabic text-xl text-[#14532D]">
              أَسْئِلَةٌ وَتَطْبِيْقَاتٌ وَنَمَاذِجُ الإِعْرَابِ
            </p>
            <p className="text-sm font-medium text-[#1F1D1A]">
              Himpunan Latihan Unit 1 (m.s. 4–42) · {nahuExercises.length} Soalan Rasmi
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenLesson(1, 'latihan')}
            className="rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#1F1D1A] hover:bg-[#FBF8F1] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            Mulakan Latihan Bab 01
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Page Title */}
      <div className="flex flex-col gap-4 border-b border-[#E5DEC9] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-[#92641E]">
            فِهْرِسُ الكِتَابِ · Kandungan Silsilah Durus al-Akhlaq Tingkatan 3
          </p>
          <h1 className="font-display mt-1.5 text-3xl sm:text-4xl font-semibold text-[#1F1D1A] text-balance">
            Kandungan Kitab &amp; Muqaddimah
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#625B4F]">
            Pilih mana-mana daripada 15 pelajaran teras atau baca kata pengantar asal Yayasan Islam Kelantan (1988).
          </p>
        </div>

        <div className="text-sm text-[#625B4F] tabular-nums">
          <span className="font-semibold text-[#1F1D1A]">
            {progress.completedLessons.length} / {ALL_LESSONS.length}
          </span>{' '}
          pelajaran selesai
        </div>
      </div>

      {/* 00 · Muqaddimah Kitab Banner */}
      <section className="mt-6 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] overflow-hidden">
        <div className="flex flex-col md:flex-row items-stretch">
          <div className="bg-[#F4EFE4] p-4 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#E5DEC9]">
            <div className="w-full max-w-[360px] md:w-[320px] aspect-[3/2] overflow-hidden rounded-xl border border-[#E5DEC9] bg-[#FBF8F1]">
              {!muqaddimahImgError ? (
                <img
                  src={BOOK_METADATA.manuscriptHeroPhoto}
                  alt="Foto manuskrip kitab Silsilah Durus al-Akhlaq"
                  referrerPolicy="no-referrer"
                  onError={() => setMuqaddimahImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                  <BookOpen className="h-7 w-7 text-[#92641E] mb-1.5" aria-hidden="true" />
                  <p className="font-arabic text-2xl text-[#14532D]">مُقَدِّمَةُ الكِتَابِ</p>
                </div>
              )}
            </div>
          </div>
          <div className="flex-1 p-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#92641E]">
                  00 · Muqaddimah Kitab (1988)
                </span>
                <span className="font-arabic text-xl text-[#14532D]">مُقَدِّمَةٌ</span>
              </div>
              <h2 className="font-display mt-2 text-xl font-semibold text-[#1F1D1A]">
                Kata Pengantar Jawatankuasa Buku-Buku Teks Sekolah YIK
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#625B4F]">
                Latar belakang penyusunan jilid ketiga Silsilah Durus al-Akhlaq mengikut sukatan baharu Yayasan Islam Kelantan tahun 1988 dengan gaya bahasa Arab yang sesuai untuk pelajar menengah agama.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#625B4F]">
                Pengarang: {BOOK_METADATA.authorMalay}
              </span>
              <button
                type="button"
                onClick={onOpenMuqaddimah}
                className="inline-flex items-center gap-2 rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-[#FBF8F1] hover:bg-[#0f3f22] transition-colors cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Baca Muqaddimah Penuh</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Penapis kategori akhlak"
          className="inline-flex items-center gap-1 rounded-lg border border-[#E5DEC9] bg-[#F4EFE4] p-1 self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'all'}
            onClick={() => setFilter('all')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === 'all'
                ? 'bg-[#FFFFFF] text-[#1F1D1A] shadow-xs'
                : 'text-[#625B4F] hover:text-[#1F1D1A]'
            }`}
          >
            Semua ({ALL_LESSONS.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'mahmudah'}
            onClick={() => setFilter('mahmudah')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === 'mahmudah'
                ? 'bg-[#FFFFFF] text-[#14532D] shadow-xs'
                : 'text-[#625B4F] hover:text-[#1F1D1A]'
            }`}
          >
            Sifat Mahmudah ({mahmudahCount})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'mazmumah'}
            onClick={() => setFilter('mazmumah')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === 'mazmumah'
                ? 'bg-[#FFFFFF] text-[#991B1B] shadow-xs'
                : 'text-[#625B4F] hover:text-[#1F1D1A]'
            }`}
          >
            Sifat Mazmumah ({mazmumahCount})
          </button>
        </div>

        <div className="relative w-full sm:w-80">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#625B4F]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari tajuk Arab atau Melayu..."
            aria-label="Cari pelajaran dalam Bahasa Arab atau Bahasa Melayu"
            className="w-full rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] py-2 pl-9 pr-3 text-sm text-[#1F1D1A] placeholder:text-[#625B4F] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20"
          />
        </div>
      </section>

      {/* 15-Lesson Index Table / Folio Rows */}
      <section className="mt-6 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] overflow-hidden">
        {filteredLessons.length === 0 ? (
          <div className="p-10 text-center">
            <p className="font-display text-lg font-medium text-[#1F1D1A]">
              Tiada pelajaran sepadan dengan carian &quot;{query}&quot;
            </p>
            <p className="mt-1 text-sm text-[#625B4F]">
              Cuba kata kunci lain seperti &quot;janji&quot;, &quot;riya&quot;, &quot;الوَفَاء&quot;, atau kosongkan penapis.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setQuery('');
              }}
              className="mt-4 rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-4 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] cursor-pointer"
            >
              Tunjuk Semua Pelajaran
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#E5DEC9]">
            {filteredLessons.map((lesson) => {
              const isCompleted = progress.completedLessons.includes(lesson.id);
              const isCurrent = progress.lastVisitedLessonId === lesson.id;
              const exCount = exerciseCounts[lesson.id] ?? 0;

              return (
                <div
                  key={lesson.id}
                  className="flex flex-col gap-4 p-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between hover:bg-[#FBF8F1]/80 transition-colors"
                >
                  <div className="flex items-start gap-4 min-w-0">
                    <span className="font-display tabular-nums text-lg font-semibold text-[#92641E] pt-0.5 shrink-0 w-7">
                      {lesson.numberLabel}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="font-display text-lg font-semibold text-[#1F1D1A]">
                          {lesson.malayTitle}
                        </h3>
                        <span className="font-arabic text-xl font-bold text-[#14532D]">
                          {lesson.arabicTitle}
                        </span>
                      </div>

                      <p className="mt-1 text-sm text-[#625B4F] line-clamp-2">
                        {lesson.summaryMalay}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#625B4F]">
                        <span
                          className={
                            lesson.category === 'mahmudah'
                              ? 'font-medium text-[#14532D]'
                              : 'font-medium text-[#991B1B]'
                          }
                        >
                          {lesson.category === 'mahmudah'
                            ? 'Akhlak Terpuji (Mahmudah)'
                            : 'Akhlak Tercela (Mazmumah)'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{lesson.pageRange}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{exCount} soalan latihan</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            isCompleted
                              ? 'font-semibold text-[#14532D]'
                              : isCurrent
                              ? 'font-medium text-[#92641E]'
                              : 'text-[#625B4F]'
                          }
                        >
                          {isCompleted
                            ? 'Selesai'
                            : isCurrent
                            ? 'Terakhir dibaca'
                            : 'Belum selesai'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0 pl-11 lg:pl-0">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(lesson.id, 'latihan')}
                      className="rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3.5 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Latihan ({exCount})
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenLesson(lesson.id, 'teks')}
                      className="rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-[#FBF8F1] hover:bg-[#0f3f22] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Buka Pelajaran
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Direct Banner to Textbook Exercise Bank */}
      <section className="mt-6 rounded-xl border border-[#E5DEC9] bg-[#F4EFE4] p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-arabic text-xl text-[#14532D]">
            نَمَاذِجُ الأَسْئِلَةِ وَالتَّمْرِيْنَاتُ
          </p>
          <p className="text-sm font-medium text-[#1F1D1A]">
            Himpunan Latihan Buku Teks (m.s. 40–49) · {ALL_EXERCISES.length} Soalan Rasmi
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenLesson(1, 'latihan')}
          className="rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#1F1D1A] hover:bg-[#FBF8F1] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
        >
          Mulakan Latihan Bab 01
        </button>
      </section>
    </main>
  );
};

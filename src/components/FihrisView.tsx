import React, { useMemo, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, FileText, Search } from 'lucide-react';
import { ALL_EXERCISES, ALL_LESSONS, getExercisesForSubject, getLessonsForSubject } from '../data/curriculum';
import { BOOK_METADATA } from '../data/muqaddimah';
import { NAHU_BOOK_METADATA, NAHU_TOC_CHAPTERS } from '../data/nahuMetadata';
import { TAFSIR_ILMI_BOOK_METADATA, TAFSIR_ILMI_TOC_CHAPTERS } from '../data/tafsirIlmiMetadata';
import {
  TAFSIR_NASAFI_BOOK_METADATA,
  TAFSIR_NASAFI_TOC_CHAPTERS,
} from '../data/tafsirNasafiMetadata';
import { TAUHID_BOOK_METADATA, TAUHID_TOC_CHAPTERS } from '../data/tauhidMetadata';
import { SIRAH_BOOK_METADATA, SIRAH_TOC_CHAPTERS } from '../data/sirahMetadata';
import { FEQAH_BOOK_METADATA, FEQAH_TOC_CHAPTERS } from '../data/feqahMetadata';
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
type TauhidUnitFilter = 'all' | 'unit1' | 'unit2' | 'unit3';
type TafsirIlmiUnitFilter = 'all' | 'unit1' | 'unit2' | 'unit3';
type TafsirNasafiUnitFilter = 'all' | 'unit1' | 'unit2' | 'unit3' | 'unit4';
type SirahUnitFilter = 'all' | 'unit1' | 'unit2' | 'unit3';
type FeqahUnitFilter = 'all' | 'unit1' | 'unit2';

export const FihrisView: React.FC<FihrisViewProps> = ({
  subjectId = 'akhlak',
  progress,
  onOpenLesson,
  onOpenMuqaddimah,
  onOpenPdfModal,
}) => {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [nahuUnitFilter, setNahuUnitFilter] = useState<NahuUnitFilter>('all');
  const [tauhidUnitFilter, setTauhidUnitFilter] = useState<TauhidUnitFilter>('all');
  const [tafsirUnitFilter, setTafsirUnitFilter] = useState<TafsirIlmiUnitFilter>('all');
  const [tafsirNasafiUnitFilter, setTafsirNasafiUnitFilter] =
    useState<TafsirNasafiUnitFilter>('all');
  const [sirahUnitFilter, setSirahUnitFilter] = useState<SirahUnitFilter>('all');
  const [feqahUnitFilter, setFeqahUnitFilter] = useState<FeqahUnitFilter>('all');
  const [expandedNahuChapters, setExpandedNahuChapters] = useState<Record<number, boolean>>({
    1: true,
    2: true,
  });
  const [expandedTauhidChapters, setExpandedTauhidChapters] = useState<Record<number, boolean>>({
    1: true,
    2: true,
  });
  const [expandedTafsirChapters, setExpandedTafsirChapters] = useState<Record<number, boolean>>({
    1: true,
    2: true,
  });
  const [expandedTafsirNasafiChapters, setExpandedTafsirNasafiChapters] = useState<
    Record<number, boolean>
  >({
    1: true,
    2: true,
  });
  const [expandedSirahChapters, setExpandedSirahChapters] = useState<Record<number, boolean>>({
    1: true,
    2: true,
  });
  const [expandedFeqahChapters, setExpandedFeqahChapters] = useState<Record<number, boolean>>({
    1: true,
    2: true,
  });
  const [query, setQuery] = useState('');
  const [muqaddimahImgError, setMuqaddimahImgError] = useState(false);

  const isNahu = subjectId === 'nahu';
  const isTauhid = subjectId === 'tauhid';
  const isTafsirIlmi = subjectId === 'tafsir-ilmi';
  const isTafsirNasafi = subjectId === 'tafsir-nasafi';
  const isSirah = subjectId === 'sirah';
  const isFeqah = subjectId === 'feqah';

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

  const filteredTauhidChapters = useMemo(() => {
    const normQuery = normalizeSearchText(query);
    return TAUHID_TOC_CHAPTERS.filter((entry) => {
      if (tauhidUnitFilter === 'unit1' && entry.unit !== 'manhaj_sejarah_tauhid') {
        return false;
      }
      if (tauhidUnitFilter === 'unit2' && entry.unit !== 'mabadi_marifah_tauhid') {
        return false;
      }
      if (tauhidUnitFilter === 'unit3' && entry.unit !== 'iman_islam_alam') {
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
  }, [tauhidUnitFilter, query]);

  const filteredTafsirChapters = useMemo(() => {
    const normQuery = normalizeSearchText(query);
    return TAFSIR_ILMI_TOC_CHAPTERS.filter((entry) => {
      if (tafsirUnitFilter === 'unit1' && entry.unit !== 'insan_kesihatan') {
        return false;
      }
      if (tafsirUnitFilter === 'unit2' && entry.unit !== 'alam_laut_cuaca') {
        return false;
      }
      if (tafsirUnitFilter === 'unit3' && entry.unit !== 'falak_angkasa') {
        return false;
      }
      if (!normQuery) {
        return true;
      }
      const subtopicsText = entry.subtopics
        .map((st) => `${st.titleArabic} ${st.titleMalay}`)
        .join(' ');
      const haystack = normalizeSearchText(
        `${entry.numberLabel} ${entry.arabicTitle} ${entry.malayTitle} ${entry.surahRef} ${entry.summaryMalay} ${entry.unitLabelMalay} ${subtopicsText}`
      );
      return haystack.includes(normQuery);
    });
  }, [tafsirUnitFilter, query]);

  const filteredTafsirNasafiChapters = useMemo(() => {
    const normQuery = normalizeSearchText(query);
    return TAFSIR_NASAFI_TOC_CHAPTERS.filter((entry) => {
      if (tafsirNasafiUnitFilter === 'unit1' && entry.unit !== 'ulum_al_quran') {
        return false;
      }
      if (tafsirNasafiUnitFilter === 'unit2' && entry.unit !== 'surah_akhirat_taklif') {
        return false;
      }
      if (tafsirNasafiUnitFilter === 'unit3' && entry.unit !== 'surah_tarbiyah_tazkiyah') {
        return false;
      }
      if (tafsirNasafiUnitFilter === 'unit4' && entry.unit !== 'surah_qisar_muawwidhat') {
        return false;
      }
      if (!normQuery) {
        return true;
      }
      const subtopicsText = entry.subtopics
        .map((st) => `${st.titleArabic} ${st.titleMalay}`)
        .join(' ');
      const haystack = normalizeSearchText(
        `${entry.numberLabel} ${entry.arabicTitle} ${entry.malayTitle} ${entry.surahMeta} ${entry.summaryMalay} ${entry.unitLabelMalay} ${subtopicsText}`
      );
      return haystack.includes(normQuery);
    });
  }, [tafsirNasafiUnitFilter, query]);

  const filteredSirahChapters = useMemo(() => {
    const normQuery = normalizeSearchText(query);
    return SIRAH_TOC_CHAPTERS.filter((entry) => {
      if (sirahUnitFilter === 'unit1' && entry.unit !== 'ghazawat_diplomasi') {
        return false;
      }
      if (sirahUnitFilter === 'unit2' && entry.unit !== 'wada_akhlak_nabawi') {
        return false;
      }
      if (sirahUnitFilter === 'unit3' && entry.unit !== 'tokoh_sahabat') {
        return false;
      }
      if (!normQuery) {
        return true;
      }
      const subtopicsText = entry.subtopics
        .map((st) => `${st.titleArabic} ${st.titleMalay}`)
        .join(' ');
      const haystack = normalizeSearchText(
        `${entry.numberLabel} ${entry.arabicTitle} ${entry.malayTitle} ${entry.periodMeta} ${entry.summaryMalay} ${entry.unitLabelMalay} ${subtopicsText}`
      );
      return haystack.includes(normQuery);
    });
  }, [sirahUnitFilter, query]);

  const filteredFeqahChapters = useMemo(() => {
    const normQuery = normalizeSearchText(query);
    return FEQAH_TOC_CHAPTERS.filter((entry) => {
      if (feqahUnitFilter === 'unit1' && entry.unit !== 'kitab_zakat') {
        return false;
      }
      if (feqahUnitFilter === 'unit2' && entry.unit !== 'kitab_nikah') {
        return false;
      }
      if (!normQuery) {
        return true;
      }
      const subtopicsText = entry.subtopics
        .map((st) => `${st.titleArabic} ${st.titleMalay}`)
        .join(' ');
      const haystack = normalizeSearchText(
        `${entry.numberLabel} ${entry.arabicTitle} ${entry.malayTitle} ${entry.topicMeta} ${entry.summaryMalay} ${entry.unitLabelMalay} ${subtopicsText}`
      );
      return haystack.includes(normQuery);
    });
  }, [feqahUnitFilter, query]);

  const nahuInteractiveLessons = getLessonsForSubject('nahu');
  const nahuExercises = getExercisesForSubject('nahu');
  const tauhidLessons = getLessonsForSubject('tauhid');
  const tauhidExercises = getExercisesForSubject('tauhid');
  const tafsirLessons = getLessonsForSubject('tafsir-ilmi');
  const tafsirExercises = getExercisesForSubject('tafsir-ilmi');
  const tafsirNasafiLessons = getLessonsForSubject('tafsir-nasafi');
  const tafsirNasafiExercises = getExercisesForSubject('tafsir-nasafi');
  const sirahLessons = getLessonsForSubject('sirah');
  const sirahExercises = getExercisesForSubject('sirah');
  const feqahLessons = getLessonsForSubject('feqah');
  const feqahExercises = getExercisesForSubject('feqah');

  const mahmudahCount = ALL_LESSONS.filter((l) => l.category === 'mahmudah').length;
  const mazmumahCount = ALL_LESSONS.filter((l) => l.category === 'mazmumah').length;

  const toggleExpandChapter = (chapterNumber: number) => {
    setExpandedNahuChapters((prev) => ({
      ...prev,
      [chapterNumber]: !prev[chapterNumber],
    }));
  };

  const toggleExpandTauhidChapter = (chapterNumber: number) => {
    setExpandedTauhidChapters((prev) => ({
      ...prev,
      [chapterNumber]: !prev[chapterNumber],
    }));
  };

  const toggleExpandTafsirChapter = (chapterNumber: number) => {
    setExpandedTafsirChapters((prev) => ({
      ...prev,
      [chapterNumber]: !prev[chapterNumber],
    }));
  };

  const toggleExpandTafsirNasafiChapter = (chapterNumber: number) => {
    setExpandedTafsirNasafiChapters((prev) => ({
      ...prev,
      [chapterNumber]: !prev[chapterNumber],
    }));
  };

  const toggleExpandSirahChapter = (chapterNumber: number) => {
    setExpandedSirahChapters((prev) => ({
      ...prev,
      [chapterNumber]: !prev[chapterNumber],
    }));
  };

  const toggleExpandFeqahChapter = (chapterNumber: number) => {
    setExpandedFeqahChapters((prev) => ({
      ...prev,
      [chapterNumber]: !prev[chapterNumber],
    }));
  };

  if (isSirah) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {/* Sirah Page Title */}
        <div className="flex flex-col gap-4 border-b border-[#E5DEC9] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[#92641E]">
              فِهْرِسُ الكِتَابِ · Kandungan Al-Sirah al-Nabawiyyah (Juzuk 3) · 17 Pelajaran (80 m.s.)
            </p>
            <h1 className="font-display mt-1.5 text-3xl sm:text-4xl font-semibold text-[#1F1D1A] text-balance">
              Kandungan Kitab &amp; Pengenalan
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#625B4F]">
              Teroka kesemua 17 pelajaran sejarah peperangan dan diplomasi Rasulullah SAW pasca Hudaybiyyah, Haji Wada&apos;, kewafatan, akhlak kepimpinan Baginda serta biografi 7 orang sahabat agung lengkap dengan 22 soalan rasmi kitab.
            </p>
          </div>

          <div className="text-sm text-[#625B4F] tabular-nums">
            <span className="font-semibold text-[#1F1D1A]">
              {progress.completedLessons.length} / {sirahLessons.length}
            </span>{' '}
            pelajaran selesai
          </div>
        </div>

        {/* 00 · Muqaddimah & Sukatan Rasmi Sirah */}
        <section className="mt-6 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] overflow-hidden">
          <div className="flex flex-col md:flex-row items-stretch">
            <div className="bg-[#F4EFE4] p-4 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#E5DEC9]">
              <div className="w-full max-w-[360px] md:w-[320px] aspect-[3/2] overflow-hidden rounded-xl border border-[#E5DEC9] bg-[#36717E] flex flex-col items-center justify-center p-5 text-center text-[#FBF8F1]">
                <p className="text-[11px] uppercase tracking-wider text-[#F4EFE4]/80 mb-1.5">
                  Sukatan Al-Azhar · YIK
                </p>
                <p dir="rtl" lang="ar" className="font-arabic text-2xl sm:text-3xl font-bold leading-snug">
                  السِّيْرَةُ النَّبَوِيَّةُ
                </p>
                <p className="mt-1.5 text-xs text-[#F4EFE4]/90">
                  Juzuk 3 · 17 Pelajaran Lengkap
                </p>
              </div>
            </div>
            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#92641E]">
                    00 · Muqaddimah Pengarang &amp; Sukatan Kitab (m.s. 3–6)
                  </span>
                  <span dir="rtl" lang="ar" className="font-arabic text-xl text-[#14532D]">
                    مُقَدِّمَةُ السِّيْرَةِ
                  </span>
                </div>
                <h2 className="font-display mt-2 text-xl font-semibold text-[#1F1D1A]">
                  {SIRAH_BOOK_METADATA.malaySeriesTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#625B4F]">
                  Membentangkan kronologi sirah madaniyah bermula pengiriman surat dakwah ke raja-raja dunia, Pembukaan Khaybar, Mu&apos;tah, Fath Makkah, Hunayn, Tabuk, Wufud, Haji Wada&apos;, 6 akhlak kenabian, serta biografi 7 tokoh sahabat unggul.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#625B4F]">
                  Pengarang: {SIRAH_BOOK_METADATA.authorMalay}
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {onOpenPdfModal && (
                    <button
                      type="button"
                      onClick={() => onOpenPdfModal(3)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3.5 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] transition-colors cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-[#92641E]" aria-hidden="true" />
                      <span>PDF Kitab (m.s. 3)</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onOpenMuqaddimah}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-[#FBF8F1] hover:bg-[#0f3f22] transition-colors cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Baca Muqaddimah &amp; Sukatan</span>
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
            aria-label="Penapis unit kitab Sirah Nabawiyyah"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#E5DEC9] bg-[#F4EFE4] p-1 self-start"
          >
            {[
              { id: 'all' as SirahUnitFilter, label: `Semua (${SIRAH_TOC_CHAPTERS.length})` },
              { id: 'unit1' as SirahUnitFilter, label: 'Unit 1: Diplomasi & Ghazawat' },
              { id: 'unit2' as SirahUnitFilter, label: "Unit 2: Haji Wada' & Akhlak" },
              { id: 'unit3' as SirahUnitFilter, label: 'Unit 3: 7 Sahabat Agung' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={sirahUnitFilter === tab.id}
                onClick={() => setSirahUnitFilter(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sirahUnitFilter === tab.id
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
              placeholder="Cari peristiwa, sahabat atau istilah..."
              aria-label="Cari pelajaran Sirah dalam Bahasa Arab atau Bahasa Melayu"
              className="w-full rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] py-2 pl-9 pr-3 text-sm text-[#1F1D1A] placeholder:text-[#625B4F] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20"
            />
          </div>
        </section>

        {/* 17-Lesson Sirah Fihris Table */}
        <section className="mt-6 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] overflow-hidden">
          {filteredSirahChapters.length === 0 ? (
            <div className="p-10 text-center">
              <p className="font-display text-lg font-medium text-[#1F1D1A]">
                Tiada pelajaran sepadan dengan carian &quot;{query}&quot;
              </p>
              <p className="mt-1 text-sm text-[#625B4F]">
                Cuba kata kunci seperti &quot;خَيْبَر&quot;, &quot;Fath Makkah&quot;, &quot;Khalid&quot;, atau kosongkan penapis.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSirahUnitFilter('all');
                  setQuery('');
                }}
                className="mt-4 rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-4 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] cursor-pointer"
              >
                Tunjuk Semua {SIRAH_TOC_CHAPTERS.length} Pelajaran
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#E5DEC9]">
              {filteredSirahChapters.map((entry) => {
                const lessonId = entry.lessonId;
                const isCompleted = progress.completedLessons.includes(lessonId);
                const isCurrent = progress.lastVisitedLessonId === lessonId;
                const exCount = exerciseCounts[lessonId] ?? 0;
                const isExpanded = Boolean(expandedSirahChapters[entry.chapterNumber]);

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
                            <span className="font-medium text-[#92641E]">
                              {entry.periodMeta}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{entry.pageRange}</span>
                            <span aria-hidden="true">·</span>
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
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0 pl-11 lg:pl-0">
                        <button
                          type="button"
                          onClick={() => toggleExpandSirahChapter(entry.chapterNumber)}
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
                            className="rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3.5 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            PDF m.s. {entry.startBookPage}
                          </button>
                        )}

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
                      </div>
                    </div>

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

        {/* Direct Banner to Sirah Exercises */}
        <section className="mt-6 rounded-xl border border-[#E5DEC9] bg-[#F4EFE4] p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-arabic text-xl text-[#14532D]">
              الأَسْئِلَةُ الشَّامِلَةُ فِي السِّيْرَةِ النَّبَوِيَّةِ
            </p>
            <p className="text-sm font-medium text-[#1F1D1A]">
              Himpunan Latihan Al-Sirah al-Nabawiyyah (m.s. 73–79) · {sirahExercises.length} Soalan Rasmi
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenLesson(1, 'latihan')}
            className="rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#1F1D1A] hover:bg-[#FBF8F1] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            Mulakan Latihan Pelajaran 01
          </button>
        </section>
      </main>
    );
  }

  if (isFeqah) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {/* Feqah Page Title */}
        <div className="flex flex-col gap-4 border-b border-[#E5DEC9] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[#92641E]">
              فِهْرِسُ الكِتَابِ · Kandungan Taqrib Fath al-Qarib (Tingkatan 3) · 11 Pelajaran (60 m.s.)
            </p>
            <h1 className="font-display mt-1.5 text-3xl sm:text-4xl font-semibold text-[#1F1D1A] text-balance">
              Kandungan Kitab &amp; Pengenalan
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#625B4F]">
              Teroka kesemua 11 pelajaran Fiqh Mazhab Syafi&apos;i meliputi dua kitab utama: Kitab Ahkam al-Zakah (Pelajaran 01–04, m.s. 1–18) dan Kitab Ahkam al-Nikah wa ma Yata&apos;allaqu bihi (Pelajaran 05–11, m.s. 19–56).
            </p>
          </div>

          <div className="text-sm text-[#625B4F] tabular-nums">
            <span className="font-semibold text-[#1F1D1A]">
              {progress.completedLessons.length} / {feqahLessons.length}
            </span>{' '}
            pelajaran selesai
          </div>
        </div>

        {/* 00 · Muqaddimah & Rujukan Muktabar Feqah */}
        <section className="mt-6 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] overflow-hidden">
          <div className="flex flex-col md:flex-row items-stretch">
            <div className="bg-[#F4EFE4] p-4 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#E5DEC9]">
              <div className="w-full max-w-[360px] md:w-[320px] aspect-[3/2] overflow-hidden rounded-xl border border-[#E5DEC9] bg-[#4F7243] flex flex-col items-center justify-center p-5 text-center text-[#FBF8F1]">
                <p className="text-[11px] uppercase tracking-wider text-[#F4EFE4]/80 mb-1.5">
                  Mazhab Syafi&apos;i · YIK
                </p>
                <p dir="rtl" lang="ar" className="font-arabic text-2xl sm:text-3xl font-bold leading-snug">
                  تَقْرِيْبُ فَتْحِ القَرِيْبِ
                </p>
                <p className="mt-1.5 text-xs text-[#F4EFE4]/90">
                  Zakat &amp; Munakahat · 11 Pelajaran Lengkap
                </p>
              </div>
            </div>
            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#92641E]">
                    00 · Muqaddimah Pengarang &amp; 12 Kitab Rujukan (m.s. 57)
                  </span>
                  <span dir="rtl" lang="ar" className="font-arabic text-xl text-[#14532D]">
                    مُقَدِّمَةُ الفِقْهِ
                  </span>
                </div>
                <h2 className="font-display mt-2 text-xl font-semibold text-[#1F1D1A]">
                  {FEQAH_BOOK_METADATA.malaySeriesTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#625B4F]">
                  Olahan mudah matan Fath al-Qarib al-Mujib oleh Ibn Qasim al-Ghazzi merangkumi nisab zakat ternakan/emas/tanaman/fitrah, 8 asnaf, rukun nikah, wali dan mahar, mendidik nushuz, khulu&apos;, talak sunni/bid&apos;i serta hukum rujuk.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#625B4F]">
                  Penyusun: {FEQAH_BOOK_METADATA.authorMalay}
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {onOpenPdfModal && (
                    <button
                      type="button"
                      onClick={() => onOpenPdfModal(1)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3.5 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] transition-colors cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-[#92641E]" aria-hidden="true" />
                      <span>PDF Kitab (m.s. 1)</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onOpenMuqaddimah}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-[#FBF8F1] hover:bg-[#0f3f22] transition-colors cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Baca Muqaddimah &amp; Rujukan</span>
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
            aria-label="Penapis kitab Feqah"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#E5DEC9] bg-[#F4EFE4] p-1 self-start"
          >
            {[
              { id: 'all' as FeqahUnitFilter, label: `Semua (${FEQAH_TOC_CHAPTERS.length})` },
              { id: 'unit1' as FeqahUnitFilter, label: 'Unit 1: Kitab Ahkam al-Zakah' },
              { id: 'unit2' as FeqahUnitFilter, label: 'Unit 2: Kitab Ahkam al-Nikah' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={feqahUnitFilter === tab.id}
                onClick={() => setFeqahUnitFilter(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  feqahUnitFilter === tab.id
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
              placeholder="Cari hukum zakat, nikah atau talak..."
              aria-label="Cari pelajaran Feqah dalam Bahasa Arab atau Bahasa Melayu"
              className="w-full rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] py-2 pl-9 pr-3 text-sm text-[#1F1D1A] placeholder:text-[#625B4F] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20"
            />
          </div>
        </section>

        {/* 11-Lesson Feqah Fihris Table */}
        <section className="mt-6 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] overflow-hidden">
          {filteredFeqahChapters.length === 0 ? (
            <div className="p-10 text-center">
              <p className="font-display text-lg font-medium text-[#1F1D1A]">
                Tiada pelajaran sepadan dengan carian &quot;{query}&quot;
              </p>
              <p className="mt-1 text-sm text-[#625B4F]">
                Cuba kata kunci seperti &quot;الزَّكَاة&quot;, &quot;Nikah&quot;, &quot;Talak&quot;, &quot;Rujuk&quot;, atau kosongkan penapis.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFeqahUnitFilter('all');
                  setQuery('');
                }}
                className="mt-4 rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-4 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] cursor-pointer"
              >
                Tunjuk Semua {FEQAH_TOC_CHAPTERS.length} Pelajaran
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#E5DEC9]">
              {filteredFeqahChapters.map((entry) => {
                const lessonId = entry.lessonId;
                const isCompleted = progress.completedLessons.includes(lessonId);
                const isCurrent = progress.lastVisitedLessonId === lessonId;
                const exCount = exerciseCounts[lessonId] ?? 0;
                const isExpanded = Boolean(expandedFeqahChapters[entry.chapterNumber]);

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
                            <span className="font-medium text-[#92641E]">
                              {entry.topicMeta}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{entry.pageRange}</span>
                            <span aria-hidden="true">·</span>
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
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0 pl-11 lg:pl-0">
                        <button
                          type="button"
                          onClick={() => toggleExpandFeqahChapter(entry.chapterNumber)}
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
                            className="rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3.5 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            PDF m.s. {entry.startBookPage}
                          </button>
                        )}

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
                      </div>
                    </div>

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

        {/* Direct Banner to Feqah Exercises */}
        <section className="mt-6 rounded-xl border border-[#E5DEC9] bg-[#F4EFE4] p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-arabic text-xl text-[#14532D]">
              أَسْئِلَةُ الفِقْهِ الشَّافِعِيِّ (الزَّكَاةُ وَالنِّكَاحُ)
            </p>
            <p className="text-sm font-medium text-[#1F1D1A]">
              Himpunan Latihan Taqrib Fath al-Qarib (Pelajaran 01–11 · m.s. 1–56) · {feqahExercises.length} Soalan
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenLesson(1, 'latihan')}
            className="rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#1F1D1A] hover:bg-[#FBF8F1] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            Mulakan Latihan Pelajaran 01
          </button>
        </section>
      </main>
    );
  }

  if (isTafsirNasafi) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {/* Tafsir Nasafi Page Title */}
        <div className="flex flex-col gap-4 border-b border-[#E5DEC9] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[#92641E]">
              فِهْرِسُ الكِتَابِ · Kandungan Taysir Tafsir al-Nasafi (Juzuk &apos;Amma) · 38 Pelajaran (170 m.s.)
            </p>
            <h1 className="font-display mt-1.5 text-3xl sm:text-4xl font-semibold text-[#1F1D1A] text-balance">
              Kandungan Kitab &amp; Pengenalan
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#625B4F]">
              Teroka pengantar &apos;Ulum al-Quran dan manhaj Imam al-Nasafi (Pelajaran 01) diikuti tafsiran lengkap kesemua 37 surah Juzuk &apos;Amma dari Surah Al-Naba&apos; hingga Surah Al-Nas berserta Asrar Balaghiyyah, Ma Yustafad, dan soalan Al-As&apos;ilah.
            </p>
          </div>

          <div className="text-sm text-[#625B4F] tabular-nums">
            <span className="font-semibold text-[#1F1D1A]">
              {progress.completedLessons.length} / {tafsirNasafiLessons.length}
            </span>{' '}
            pelajaran selesai
          </div>
        </div>

        {/* 00 · Muqaddimah & 9 Manhaj Tafsir Nasafi */}
        <section className="mt-6 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] overflow-hidden">
          <div className="flex flex-col md:flex-row items-stretch">
            <div className="bg-[#F4EFE4] p-4 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#E5DEC9]">
              <div className="w-full max-w-[360px] md:w-[320px] aspect-[3/2] overflow-hidden rounded-xl border border-[#E5DEC9] bg-[#2D346E] flex flex-col items-center justify-center p-5 text-center text-[#FBF8F1]">
                <p className="text-[11px] uppercase tracking-wider text-[#F4EFE4]/80 mb-1.5">
                  Sukatan Al-Azhar · YIK
                </p>
                <p dir="rtl" lang="ar" className="font-arabic text-2xl sm:text-3xl font-bold leading-snug">
                  تَيْسِيْرُ تَفْسِيْرِ النَّسَفِيِّ
                </p>
                <p className="mt-1.5 text-xs text-[#F4EFE4]/90">
                  Juzuk &apos;Amma · 38 Pelajaran Lengkap
                </p>
              </div>
            </div>
            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#92641E]">
                    00 · Muqaddimah Kitab &amp; 9 Manhaj Penyusunan (m.s. 3)
                  </span>
                  <span dir="rtl" lang="ar" className="font-arabic text-xl text-[#14532D]">
                    مُقَدِّمَةُ التَّيْسِيْرِ
                  </span>
                </div>
                <h2 className="font-display mt-2 text-xl font-semibold text-[#1F1D1A]">
                  {TAFSIR_NASAFI_BOOK_METADATA.malaySeriesTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#625B4F]">
                  Olahan mudah kitab tafsir muktabar Madarik al-Tanzil wa Haqa&apos;iq al-Ta&apos;wil susunan Imam Abu al-Barakat al-Nasafi (w. 710H), menghimpunkan qiraat mutawatirah, takhrij hadis, rahsia kesusasteraan balaghah (Asrar Balaghiyyah), dan pengajaran surah (Ma Yustafad).
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#625B4F]">
                  Penyusun: {TAFSIR_NASAFI_BOOK_METADATA.authorMalay}
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {onOpenPdfModal && (
                    <button
                      type="button"
                      onClick={() => onOpenPdfModal(3)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3.5 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] transition-colors cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-[#92641E]" aria-hidden="true" />
                      <span>PDF Kitab (m.s. 3)</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onOpenMuqaddimah}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-[#FBF8F1] hover:bg-[#0f3f22] transition-colors cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Baca Muqaddimah &amp; Manhaj</span>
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
            aria-label="Penapis unit kitab Taysir Tafsir al-Nasafi"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#E5DEC9] bg-[#F4EFE4] p-1 self-start"
          >
            {[
              { id: 'all' as TafsirNasafiUnitFilter, label: `Semua (${TAFSIR_NASAFI_TOC_CHAPTERS.length})` },
              { id: 'unit1' as TafsirNasafiUnitFilter, label: "Unit 1: 'Ulum al-Quran" },
              { id: 'unit2' as TafsirNasafiUnitFilter, label: 'Unit 2: Akhirat & Penciptaan' },
              { id: 'unit3' as TafsirNasafiUnitFilter, label: 'Unit 3: Tarbiyah & Jiwa' },
              { id: 'unit4' as TafsirNasafiUnitFilter, label: "Unit 4: Mu'awwidhat & Pendek" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={tafsirNasafiUnitFilter === tab.id}
                onClick={() => setTafsirNasafiUnitFilter(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tafsirNasafiUnitFilter === tab.id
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
              placeholder="Cari surah, mufradat atau balaghah..."
              aria-label="Cari pelajaran Tafsir Nasafi dalam Bahasa Arab atau Bahasa Melayu"
              className="w-full rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] py-2 pl-9 pr-3 text-sm text-[#1F1D1A] placeholder:text-[#625B4F] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20"
            />
          </div>
        </section>

        {/* 38-Lesson Tafsir Nasafi Fihris Table */}
        <section className="mt-6 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] overflow-hidden">
          {filteredTafsirNasafiChapters.length === 0 ? (
            <div className="p-10 text-center">
              <p className="font-display text-lg font-medium text-[#1F1D1A]">
                Tiada pelajaran sepadan dengan carian &quot;{query}&quot;
              </p>
              <p className="mt-1 text-sm text-[#625B4F]">
                Cuba kata kunci seperti &quot;النَّبَإ&quot;, &quot;Balaghah&quot;, &quot;Al-Asr&quot;, &quot;Ikhlas&quot;, atau kosongkan penapis.
              </p>
              <button
                type="button"
                onClick={() => {
                  setTafsirNasafiUnitFilter('all');
                  setQuery('');
                }}
                className="mt-4 rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-4 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] cursor-pointer"
              >
                Tunjuk Semua {TAFSIR_NASAFI_TOC_CHAPTERS.length} Pelajaran
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#E5DEC9]">
              {filteredTafsirNasafiChapters.map((entry) => {
                const lessonId = entry.lessonId;
                const isCompleted = progress.completedLessons.includes(lessonId);
                const isCurrent = progress.lastVisitedLessonId === lessonId;
                const exCount = exerciseCounts[lessonId] ?? 0;
                const isExpanded = Boolean(expandedTafsirNasafiChapters[entry.chapterNumber]);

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
                            <span className="font-medium text-[#92641E]">
                              {entry.surahMeta}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{entry.pageRange}</span>
                            <span aria-hidden="true">·</span>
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
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0 pl-11 lg:pl-0">
                        <button
                          type="button"
                          onClick={() => toggleExpandTafsirNasafiChapter(entry.chapterNumber)}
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
                            className="rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3.5 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            PDF m.s. {entry.startBookPage}
                          </button>
                        )}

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
                      </div>
                    </div>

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

        {/* Direct Banner to Tafsir Nasafi Exercises */}
        <section className="mt-6 rounded-xl border border-[#E5DEC9] bg-[#F4EFE4] p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-arabic text-xl text-[#14532D]">
              أَسْئِلَةُ تَيْسِيْرِ تَفْسِيْرِ النَّسَفِيِّ (جُزْءُ عَمَّ)
            </p>
            <p className="text-sm font-medium text-[#1F1D1A]">
              Himpunan Latihan Taysir Tafsir al-Nasafi (Pelajaran 01–38 · m.s. 3–161) · {tafsirNasafiExercises.length} Soalan Rasmi
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenLesson(1, 'latihan')}
            className="rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#1F1D1A] hover:bg-[#FBF8F1] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            Mulakan Latihan Pelajaran 01
          </button>
        </section>
      </main>
    );
  }

  if (isTafsirIlmi) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {/* Tafsir Ilmi Page Title */}
        <div className="flex flex-col gap-4 border-b border-[#E5DEC9] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[#92641E]">
              فِهْرِسُ الكِتَابِ · Kandungan Al-Tafsir al-&apos;Ilmi Tingkatan 3 · 10 Topik (40 m.s.)
            </p>
            <h1 className="font-display mt-1.5 text-3xl sm:text-4xl font-semibold text-[#1F1D1A] text-balance">
              Kandungan Kitab &amp; Pengenalan
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#625B4F]">
              Teroka kesemua 10 topik ayat-ayat kauniyyah dalam sukatan Al-Tafsir al-&apos;Ilmi Maahad Tahfiz al-Quran aliran Sains YIK meliputi embriologi dan kesihatan insan, kitaran air, lautan dan kilat, serta falak, peredaran bumi dan matahari.
            </p>
          </div>

          <div className="text-sm text-[#625B4F] tabular-nums">
            <span className="font-semibold text-[#1F1D1A]">
              {progress.completedLessons.length} / {tafsirLessons.length}
            </span>{' '}
            topik selesai
          </div>
        </div>

        {/* 00 · Pengenalan Kitab & 17 Rujukan Muktabar */}
        <section className="mt-6 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] overflow-hidden">
          <div className="flex flex-col md:flex-row items-stretch">
            <div className="bg-[#F4EFE4] p-4 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#E5DEC9]">
              <div className="w-full max-w-[360px] md:w-[320px] aspect-[3/2] overflow-hidden rounded-xl border border-[#E5DEC9] bg-[#1A4872] flex flex-col items-center justify-center p-5 text-center text-[#FBF8F1]">
                <p className="text-[11px] uppercase tracking-wider text-[#F4EFE4]/80 mb-1.5">
                  Maahad Tahfiz Sains · YIK
                </p>
                <p dir="rtl" lang="ar" className="font-arabic text-2xl sm:text-3xl font-bold leading-snug">
                  التَّفْسِيْرُ العِلْمِيُّ
                </p>
                <p className="mt-1.5 text-xs text-[#F4EFE4]/90">
                  10 Topik Ayat Kauniyyah &amp; I&apos;jaz &apos;Ilmi
                </p>
              </div>
            </div>
            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#92641E]">
                    00 · Pengenalan Kitab &amp; 17 Rujukan Muktabar (m.s. 39–40)
                  </span>
                  <span dir="rtl" lang="ar" className="font-arabic text-xl text-[#14532D]">
                    التَّعْرِيْفُ وَالمَرَاجِعُ
                  </span>
                </div>
                <h2 className="font-display mt-2 text-xl font-semibold text-[#1F1D1A]">
                  Sukatan Al-Tafsir al-&apos;Ilmi {TAFSIR_ILMI_BOOK_METADATA.publisherMalay}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#625B4F]">
                  Menghimpunkan tafsiran ayat al-Quran yang berkaitan dengan sains perubatan, embriologi, lautan, cuaca dan falak berserta Mufradat, Sabab Nuzul, I&apos;jaz &apos;Ilmi serta 17 kitab tafsir dan sains muktabar sebagai rujukan rasmi.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#625B4F]">
                  Penyusun: {TAFSIR_ILMI_BOOK_METADATA.authorMalay}
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {onOpenPdfModal && (
                    <button
                      type="button"
                      onClick={() => onOpenPdfModal(1)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3.5 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] transition-colors cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-[#92641E]" aria-hidden="true" />
                      <span>PDF Kitab (m.s. 1)</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onOpenMuqaddimah}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-[#FBF8F1] hover:bg-[#0f3f22] transition-colors cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Baca Pengenalan &amp; Rujukan</span>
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
            aria-label="Penapis unit kitab Tafsir Ilmi"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#E5DEC9] bg-[#F4EFE4] p-1 self-start"
          >
            {[
              { id: 'all' as TafsirIlmiUnitFilter, label: `Semua (${TAFSIR_ILMI_TOC_CHAPTERS.length} Topik)` },
              { id: 'unit1' as TafsirIlmiUnitFilter, label: 'Unit 1: Insan & Kesihatan' },
              { id: 'unit2' as TafsirIlmiUnitFilter, label: 'Unit 2: Air, Lautan & Cuaca' },
              { id: 'unit3' as TafsirIlmiUnitFilter, label: 'Unit 3: Falak & Angkasa' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={tafsirUnitFilter === tab.id}
                onClick={() => setTafsirUnitFilter(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tafsirUnitFilter === tab.id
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
              placeholder="Cari topik, surah atau tema sains..."
              aria-label="Cari topik Tafsir Ilmi dalam Bahasa Arab atau Bahasa Melayu"
              className="w-full rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] py-2 pl-9 pr-3 text-sm text-[#1F1D1A] placeholder:text-[#625B4F] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20"
            />
          </div>
        </section>

        {/* 10-Topic Tafsir Ilmi Fihris Table */}
        <section className="mt-6 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] overflow-hidden">
          {filteredTafsirChapters.length === 0 ? (
            <div className="p-10 text-center">
              <p className="font-display text-lg font-medium text-[#1F1D1A]">
                Tiada topik sepadan dengan carian &quot;{query}&quot;
              </p>
              <p className="mt-1 text-sm text-[#625B4F]">
                Cuba kata kunci seperti &quot;الرضاعة&quot;, &quot;embriologi&quot;, &quot;lautan&quot;, &quot;yasin&quot;, atau kosongkan penapis.
              </p>
              <button
                type="button"
                onClick={() => {
                  setTafsirUnitFilter('all');
                  setQuery('');
                }}
                className="mt-4 rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-4 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] cursor-pointer"
              >
                Tunjuk Semua 10 Topik
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#E5DEC9]">
              {filteredTafsirChapters.map((entry) => {
                const lessonId = entry.lessonId;
                const isCompleted = progress.completedLessons.includes(lessonId);
                const isCurrent = progress.lastVisitedLessonId === lessonId;
                const exCount = exerciseCounts[lessonId] ?? 0;
                const isExpanded = Boolean(expandedTafsirChapters[entry.chapterNumber]);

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
                            <span className="font-medium text-[#92641E]">
                              {entry.surahRef}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{entry.pageRange}</span>
                            <span aria-hidden="true">·</span>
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
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0 pl-11 lg:pl-0">
                        <button
                          type="button"
                          onClick={() => toggleExpandTafsirChapter(entry.chapterNumber)}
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
                            className="rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3.5 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            PDF m.s. {entry.startBookPage}
                          </button>
                        )}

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
                          Buka Topik
                        </button>
                      </div>
                    </div>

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

        {/* Direct Banner to Tafsir Ilmi Exercises */}
        <section className="mt-6 rounded-xl border border-[#E5DEC9] bg-[#F4EFE4] p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-arabic text-xl text-[#14532D]">
              أَسْئِلَةُ الكِتَابِ وَتَدْرِيْبَاتُ الإِعْجَازِ العِلْمِيِّ
            </p>
            <p className="text-sm font-medium text-[#1F1D1A]">
              Himpunan Latihan Al-Tafsir al-&apos;Ilmi (Topik 01–10 · m.s. 4–38) · {tafsirExercises.length} Soalan Rasmi
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenLesson(1, 'latihan')}
            className="rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#1F1D1A] hover:bg-[#FBF8F1] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            Mulakan Latihan Topik 01
          </button>
        </section>
      </main>
    );
  }

  if (isTauhid) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {/* Tauhid Page Title */}
        <div className="flex flex-col gap-4 border-b border-[#E5DEC9] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[#92641E]">
              فِهْرِسُ الكِتَابِ · Kandungan Ilmu Tauhid &amp; Firaq Islamiyyah · 7 Bab (35 m.s.)
            </p>
            <h1 className="font-display mt-1.5 text-3xl sm:text-4xl font-semibold text-[#1F1D1A] text-balance">
              Kandungan Kitab &amp; Muqaddimah
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#625B4F]">
              Teroka kesemua 7 bab lengkap Mudhakkirah &apos;Ilm al-Tauhid wal-Firaq al-Islamiyyah meliputi manhaj al-Quran, sejarah kemunculan Ilmu Kalam dan aliran firaq, prinsip Ahl al-Sunnah wal-Jamaah, mabadi&apos; ilmu tauhid, taklif serta hakikat iman dan bukti alam.
            </p>
          </div>

          <div className="text-sm text-[#625B4F] tabular-nums">
            <span className="font-semibold text-[#1F1D1A]">
              {progress.completedLessons.length} / {tauhidLessons.length}
            </span>{' '}
            pelajaran selesai
          </div>
        </div>

        {/* 00 · Muqaddimah & Tanbih Banner */}
        <section className="mt-6 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] overflow-hidden">
          <div className="flex flex-col md:flex-row items-stretch">
            <div className="bg-[#F4EFE4] p-4 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#E5DEC9]">
              <div className="w-full max-w-[360px] md:w-[320px] aspect-[3/2] overflow-hidden rounded-xl border border-[#E5DEC9] bg-[#FBF8F1]">
                {!muqaddimahImgError ? (
                  <img
                    src={TAUHID_BOOK_METADATA.manuscriptHeroPhoto}
                    alt="Kulit hadapan kitab Ilmu Tauhid & Firaq Islamiyyah Tingkatan 3"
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
                    00 · Muqaddimah &amp; Tanbih Manhaj (m.s. 1–2)
                  </span>
                  <span className="font-arabic text-xl text-[#14532D]">
                    مُقَدِّمَةٌ وَتَنْبِيْهٌ
                  </span>
                </div>
                <h2 className="font-display mt-2 text-xl font-semibold text-[#1F1D1A]">
                  Kata Pengantar {TAUHID_BOOK_METADATA.authorMalay}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#625B4F]">
                  Penjelasan manhaj pengajian Sifat Wajib mengikut aliran Ash&apos;ariyyah dan Maturidiyyah, pengenalan manhaj Salaf Ahl al-Hadith dalam bab Asma&apos; wa Sifat, serta peringatan tegas menjauhi amalan khurafat dan tilikan nasib.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#625B4F]">
                  Sukatan: {TAUHID_BOOK_METADATA.publisherMalay}
                </span>
                <button
                  type="button"
                  onClick={onOpenMuqaddimah}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-[#FBF8F1] hover:bg-[#0f3f22] transition-colors cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Baca Muqaddimah &amp; Tanbih</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Unit Filter & Search Toolbar */}
        <section className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Penapis unit kitab Tauhid"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#E5DEC9] bg-[#F4EFE4] p-1 self-start"
          >
            {[
              { id: 'all' as TauhidUnitFilter, label: `Semua (${TAUHID_TOC_CHAPTERS.length} Bab)` },
              { id: 'unit1' as TauhidUnitFilter, label: 'Unit 1: Manhaj & Sejarah' },
              { id: 'unit2' as TauhidUnitFilter, label: "Unit 2: Mabadi' & Ma'rifah" },
              { id: 'unit3' as TauhidUnitFilter, label: 'Unit 3: Iman, Islam & Alam' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={tauhidUnitFilter === tab.id}
                onClick={() => setTauhidUnitFilter(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tauhidUnitFilter === tab.id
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
              placeholder="Cari bab atau topik Tauhid..."
              aria-label="Cari bab atau subtopik Tauhid dalam Bahasa Arab atau Bahasa Melayu"
              className="w-full rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] py-2 pl-9 pr-3 text-sm text-[#1F1D1A] placeholder:text-[#625B4F] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20"
            />
          </div>
        </section>

        {/* 7-Chapter Tauhid Fihris Table */}
        <section className="mt-6 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] overflow-hidden">
          {filteredTauhidChapters.length === 0 ? (
            <div className="p-10 text-center">
              <p className="font-display text-lg font-medium text-[#1F1D1A]">
                Tiada bab sepadan dengan carian &quot;{query}&quot;
              </p>
              <p className="mt-1 text-sm text-[#625B4F]">
                Cuba kata kunci seperti &quot;الكلام&quot;, &quot;mu&apos;tazilah&quot;, &quot;iman&quot;, atau kosongkan penapis.
              </p>
              <button
                type="button"
                onClick={() => {
                  setTauhidUnitFilter('all');
                  setQuery('');
                }}
                className="mt-4 rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-4 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] cursor-pointer"
              >
                Tunjuk Semua 7 Bab
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#E5DEC9]">
              {filteredTauhidChapters.map((entry) => {
                const lessonId = entry.lessonId;
                const isCompleted = progress.completedLessons.includes(lessonId);
                const isCurrent = progress.lastVisitedLessonId === lessonId;
                const exCount = exerciseCounts[lessonId] ?? 0;
                const isExpanded = Boolean(expandedTauhidChapters[entry.chapterNumber]);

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
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0 pl-11 lg:pl-0">
                        <button
                          type="button"
                          onClick={() => toggleExpandTauhidChapter(entry.chapterNumber)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#625B4F] hover:text-[#1F1D1A] hover:bg-[#F4EFE4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>{isExpanded ? 'Tutup Subtopik' : 'Subtopik'}</span>
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>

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
                      </div>
                    </div>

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
                            <span className="text-xs text-[#625B4F] tabular-nums whitespace-nowrap shrink-0">
                              m.s. {st.bookPage}
                            </span>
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

        {/* Direct Banner to Tauhid Exercises */}
        <section className="mt-6 rounded-xl border border-[#E5DEC9] bg-[#F4EFE4] p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-arabic text-xl text-[#14532D]">
              أَسْئِلَةُ المُقَرَّرِ وَامْتِحَانَاتُ الأَزْهَرِ
            </p>
            <p className="text-sm font-medium text-[#1F1D1A]">
              Himpunan Latihan Tauhid &amp; Soalan Peperiksaan al-Azhar (Bab 01–07) · {tauhidExercises.length} Soalan Rasmi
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
              Teroka kesemua 10 bab utama Syarah Ibnu Aqil (47 subtopik lengkap). Keseluruhan Bab 01–10 (Unit 1 hingga Unit 4) tersedia lengkap dengan modul bacaan interaktif, dalil Alfiyah dan model I&apos;rab beserta pautan terus ke halaman PDF kitab asal.
            </p>
          </div>

          <div className="text-sm text-[#625B4F] tabular-nums">
            <span className="font-semibold text-[#1F1D1A]">
              {progress.completedLessons.length} / {nahuInteractiveLessons.length}
            </span>{' '}
            pelajaran interaktif selesai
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
              Himpunan Latihan Nahu Interaktif (Bab 01–10 · m.s. 4–239) · {nahuExercises.length} Soalan Rasmi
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

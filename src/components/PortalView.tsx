import React, { useId } from 'react';
import { getLessonForSubject } from '../data/curriculum';
import type { StudentProgress, SubjectId } from '../types/curriculum';
import { YikLogo } from './YikLogo';

export interface PortalSubject {
  id: string;
  malayName: string;
  arabicName: string;
  bookTitleMalay: string;
  bookTitleArabic: string;
  subtitle: string;
  available: boolean;
  coverTop: string;
  coverBottom: string;
}

export const PORTAL_SUBJECTS: PortalSubject[] = [
  {
    id: 'akhlak',
    malayName: 'Akhlak',
    arabicName: 'الأَخْلَاقُ',
    bookTitleMalay: 'Silsilah Durus al-Akhlaq (Tingkatan 3)',
    bookTitleArabic: 'سِلْسِلَةُ دُرُوْسِ الأَخْلَاقِ',
    subtitle: '15 Bab Lengkap · Dwibahasa Arab & Melayu',
    available: true,
    coverTop: '#2D6F56',
    coverBottom: '#1C4D3B',
  },
  {
    id: 'nahu',
    malayName: 'Nahu',
    arabicName: 'النَّحْوُ',
    bookTitleMalay: 'Taudhih al-Nahwi: Syarah Ibnu Aqil (Tingkatan 3)',
    bookTitleArabic: 'تَوْضِيْحُ النَّحْوِ — شَرْحُ ابْنِ عَقِيْلٍ',
    subtitle: '10 Bab Lengkap · 240 m.s. (Bab 01–10 Interaktif)',
    available: true,
    coverTop: '#1F4167',
    coverBottom: '#132A45',
  },
  {
    id: 'sirah',
    malayName: 'Sirah Nabawiah',
    arabicName: 'السِّيْرَةُ النَّبَوِيَّةُ',
    bookTitleMalay: 'Al-Sirah al-Nabawiyyah · Juzuk 3 (Tingkatan 3)',
    bookTitleArabic: 'السِّيْرَةُ النَّبَوِيَّةُ لِلسَّنَةِ الثَّالِثَةِ',
    subtitle: '17 Pelajaran Lengkap · Ghazawat, Akhlak & 7 Sahabat Agung',
    available: true,
    coverTop: '#36717E',
    coverBottom: '#224E58',
  },
  {
    id: 'tauhid',
    malayName: 'Tauhid',
    arabicName: 'التَّوْحِيْدُ',
    bookTitleMalay: 'Ilmu Tauhid & Firaq Islamiyyah (Tingkatan 3)',
    bookTitleArabic: 'عِلْمُ التَّوْحِيْدِ وَالفِرَقُ الإِسْلَامِيَّةُ',
    subtitle: '7 Bab Lengkap · Akidah Ahl al-Sunnah wal-Jamaah',
    available: true,
    coverTop: '#71282B',
    coverBottom: '#4E191B',
  },
  {
    id: 'feqah',
    malayName: 'Feqah',
    arabicName: 'الفِقْهُ',
    bookTitleMalay: "Taqrib Fath al-Qarib fi al-Fiqh al-Shafi'i (Tingkatan 3)",
    bookTitleArabic: 'تَقْرِيْبُ فَتْحِ القَرِيْبِ فِي الفِقْهِ الشَّافِعِيِّ',
    subtitle: '11 Pelajaran · Zakat, Nikah, Talak & Rujuk',
    available: true,
    coverTop: '#4F7243',
    coverBottom: '#36502E',
  },
  {
    id: 'tafsir-nasafi',
    malayName: 'Tafsir Nasafi',
    arabicName: 'تَفْسِيْرُ النَّسَفِيِّ',
    bookTitleMalay: "Taysir Tafsir al-Nasafi · Juzuk 'Amma (Tingkatan 3)",
    bookTitleArabic: 'تَيْسِيْرُ تَفْسِيْرِ النَّسَفِيِّ (جُزْءُ عَمَّ)',
    subtitle: "38 Pelajaran · 'Ulum al-Quran & 37 Surah Juzuk 'Amma",
    available: true,
    coverTop: '#2D346E',
    coverBottom: '#1D224D',
  },
  {
    id: 'tafsir-ilmi',
    malayName: 'Tafsir Ilmi',
    arabicName: 'التَّفْسِيْرُ العِلْمِيُّ',
    bookTitleMalay: "Al-Tafsir al-'Ilmi (Tingkatan 3)",
    bookTitleArabic: 'التَّفْسِيْرُ العِلْمِيُّ لِطُلَّابِ السَّنَةِ الثَّالِثَةِ',
    subtitle: "10 Topik Lengkap · Ayat Kauniyyah & I'jaz 'Ilmi",
    available: true,
    coverTop: '#1A4872',
    coverBottom: '#10304E',
  },
];

const KitabCartouche: React.FC<{ arabicTitle: string }> = ({ arabicTitle }) => {
  const gradId = `cartoucheGold-${useId().replace(/:/g, '')}`;

  return (
    <div className="relative flex w-full items-center justify-center px-1 py-1.5">
      <svg
        viewBox="0 0 320 76"
        className="w-full max-w-[260px] h-[64px] pointer-events-none select-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F2DA9A" />
            <stop offset="50%" stopColor="#CFA452" />
            <stop offset="100%" stopColor="#A97D32" />
          </linearGradient>
        </defs>

        {/* Left & Right Symmetrical Arabesque Scrollwork Wings */}
        <g stroke={`url(#${gradId})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Left ornament */}
          <path d="M 60 38 C 46 28, 36 16, 20 20 C 12 22, 10 30, 18 34 C 24 37, 29 31, 24 27" strokeWidth="1.7" />
          <path d="M 60 38 C 46 48, 36 60, 20 56 C 12 54, 10 46, 18 42 C 24 39, 29 45, 24 49" strokeWidth="1.7" />
          <path d="M 52 24 C 42 12, 26 10, 16 14" strokeWidth="1.2" opacity="0.85" />
          <path d="M 52 52 C 42 64, 26 66, 16 62" strokeWidth="1.2" opacity="0.85" />
          <circle cx="8" cy="38" r="2.2" fill="#E3BE6D" stroke="none" />
          <circle cx="38" cy="38" r="2" fill="#E3BE6D" stroke="none" />

          {/* Right ornament (mirrored) */}
          <path d="M 260 38 C 274 28, 284 16, 300 20 C 308 22, 310 30, 302 34 C 296 37, 291 31, 296 27" strokeWidth="1.7" />
          <path d="M 260 38 C 274 48, 284 60, 300 56 C 308 54, 310 46, 302 42 C 296 39, 291 45, 296 49" strokeWidth="1.7" />
          <path d="M 268 24 C 278 12, 294 10, 304 14" strokeWidth="1.2" opacity="0.85" />
          <path d="M 268 52 C 278 64, 294 66, 304 62" strokeWidth="1.2" opacity="0.85" />
          <circle cx="312" cy="38" r="2.2" fill="#E3BE6D" stroke="none" />
          <circle cx="282" cy="38" r="2" fill="#E3BE6D" stroke="none" />
        </g>

        {/* Central Ornate Medallion Frame */}
        <path
          d="M 74 11 L 246 11 C 254 11, 262 21, 271 38 C 262 55, 254 65, 246 65 L 74 65 C 66 65, 58 55, 49 38 C 58 21, 66 11, 74 11 Z"
          fill="rgba(12, 18, 19, 0.56)"
          stroke={`url(#${gradId})`}
          strokeWidth="2.1"
        />
        <path
          d="M 78 15 L 242 15 C 249 15, 256 23, 264 38 C 256 53, 249 61, 242 61 L 78 61 C 71 61, 64 53, 56 38 C 64 23, 71 15, 78 15 Z"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="0.95"
          opacity="0.75"
        />
      </svg>

      {/* Crisp Arabic Title Centered Inside Medallion */}
      <span
        dir="rtl"
        lang="ar"
        className="absolute inset-0 flex items-center justify-center font-arabic text-[24px] sm:text-[26px] font-bold text-[#F5E4B8] drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)] leading-none px-12"
      >
        {arabicTitle}
      </span>
    </div>
  );
};

interface PortalViewProps {
  selectedSubjectId: string;
  progress: StudentProgress;
  progressBySubject?: Record<SubjectId, StudentProgress>;
  onSelectSubject: (subject: PortalSubject) => void;
}

export const PortalView: React.FC<PortalViewProps> = ({
  selectedSubjectId,
  progress,
  progressBySubject,
  onSelectSubject,
}) => {
  const akhlakLesson = getLessonForSubject(
    'akhlak',
    (progressBySubject?.akhlak ?? progress).lastVisitedLessonId
  );
  const nahuProgress = progressBySubject?.nahu;
  const nahuLesson = nahuProgress
    ? getLessonForSubject('nahu', nahuProgress.lastVisitedLessonId)
    : null;
  const tauhidProgress = progressBySubject?.tauhid;
  const tauhidLesson = tauhidProgress
    ? getLessonForSubject('tauhid', tauhidProgress.lastVisitedLessonId)
    : null;
  const tafsirIlmiProgress = progressBySubject?.['tafsir-ilmi'];
  const tafsirIlmiLesson = tafsirIlmiProgress
    ? getLessonForSubject('tafsir-ilmi', tafsirIlmiProgress.lastVisitedLessonId)
    : null;
  const tafsirNasafiProgress = progressBySubject?.['tafsir-nasafi'];
  const tafsirNasafiLesson = tafsirNasafiProgress
    ? getLessonForSubject('tafsir-nasafi', tafsirNasafiProgress.lastVisitedLessonId)
    : null;
  const sirahProgress = progressBySubject?.sirah;
  const sirahLesson = sirahProgress
    ? getLessonForSubject('sirah', sirahProgress.lastVisitedLessonId)
    : null;
  const feqahProgress = progressBySubject?.feqah;
  const feqahLesson = feqahProgress
    ? getLessonForSubject('feqah', feqahProgress.lastVisitedLessonId)
    : null;

  return (
    <main className="mx-auto max-w-[1360px] px-4 py-5 sm:px-6 lg:px-8 lg:py-6 space-y-6">
      {/* Institutional Double-Bordered Gold Header Banner */}
      <section
        aria-label="Portal Tingkatan 3 Yayasan Islam Kelantan"
        className="rounded-[14px] border border-[#C6A769]/80 bg-[#FDFBF5] p-1.5 shadow-[0_8px_24px_-12px_rgba(65,48,20,0.22)]"
      >
        <div className="rounded-[10px] border border-[#DCC79B] bg-gradient-to-b from-[#FDFBF6] to-[#F7F1E2] px-5 py-4 sm:px-7 sm:py-5 flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
          {/* Left: YIK Crest & Bilingual Institution Lockup */}
          <div className="flex items-center justify-center md:justify-start gap-3.5 shrink-0">
            <YikLogo className="h-14 w-14 sm:h-16 sm:w-16 shrink-0" />
            <div className="text-left">
              <p
                dir="rtl"
                lang="ar"
                className="font-arabic text-base sm:text-lg font-bold text-[#1F1D1A] leading-snug"
              >
                المُؤَسَّسَةُ الإِسْلَامِيَّةُ بِكَلَنْتَان
              </p>
              <p className="text-xs sm:text-[13px] font-medium text-[#4A4338]">
                Yayasan Islam Kelantan
              </p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="hidden md:block h-12 w-px bg-[#D7C397] shrink-0"
          />

          {/* Center/Right: Portal Title, Description & Attribution */}
          <div className="flex-1 text-center md:pr-6">
            <h1 className="font-display text-2xl sm:text-[30px] font-bold tracking-tight text-[#1F1D1A] text-balance leading-tight">
              Portal Tingkatan 3
            </h1>
            <p className="mt-1.5 max-w-2xl mx-auto text-xs sm:text-[13.5px] text-[#3F3A31] leading-relaxed">
              Portal kitab teks digital rasmi sukatan Tingkatan 3 Yayasan Islam Kelantan. Pilih salah satu mata pelajaran di bawah untuk membuka halaman utama kitab tersebut.
            </p>
            <p className="mt-1 text-[11px] sm:text-xs font-medium text-[#6B5D4A]">
              Apps dibangunkan oleh: Dr. Zukeri Ibrahim
            </p>
          </div>
        </div>
      </section>

      {/* Hardcover Kitab Grid (7 Active Kitab) */}
      <section aria-label="Senarai Mata Pelajaran Portal Tingkatan 3">
        <h2 className="sr-only">Pilih Mata Pelajaran Tingkatan 3</h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PORTAL_SUBJECTS.map((subject, idx) => {
            const isSelected = subject.id === selectedSubjectId;
            const subtitleText =
              subject.id === 'akhlak'
                ? `Bab ${akhlakLesson.numberLabel}: ${akhlakLesson.malayTitle}`
                : subject.id === 'nahu' && nahuLesson
                ? `Bab ${nahuLesson.numberLabel}: ${nahuLesson.malayTitle}`
                : subject.id === 'tauhid' && tauhidLesson
                ? `Bab ${tauhidLesson.numberLabel}: ${tauhidLesson.malayTitle}`
                : subject.id === 'tafsir-ilmi' && tafsirIlmiLesson
                ? `Topik ${tafsirIlmiLesson.numberLabel}: ${tafsirIlmiLesson.malayTitle}`
                : subject.id === 'tafsir-nasafi' && tafsirNasafiLesson
                ? `Pelajaran ${tafsirNasafiLesson.numberLabel}: ${tafsirNasafiLesson.malayTitle}`
                : subject.id === 'sirah' && sirahLesson
                ? `Pelajaran ${sirahLesson.numberLabel}: ${sirahLesson.malayTitle}`
                : subject.id === 'feqah' && feqahLesson
                ? `Pelajaran ${feqahLesson.numberLabel}: ${feqahLesson.malayTitle}`
                : subject.subtitle;

            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => onSelectSubject(subject)}
                style={{
                  backgroundImage: `linear-gradient(155deg, ${subject.coverTop} 0%, ${subject.coverBottom} 100%)`,
                }}
                className={`group relative overflow-hidden rounded-[12px] text-center transition-[transform,box-shadow] duration-200 hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2 shadow-[0_12px_24px_-10px_rgba(15,23,42,0.45)] hover:shadow-[0_18px_32px_-12px_rgba(15,23,42,0.58)] ${
                  isSelected ? 'ring-2 ring-[#CFA452]/80 ring-offset-2 ring-offset-[#FBF8F1]' : ''
                }`}
              >
                {/* Left Hardcover Book-Spine Crease */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-3.5 bg-gradient-to-r from-black/30 via-black/10 to-transparent border-r border-black/25"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-3.5 w-px bg-white/15"
                />

                {/* Subtle Lower Vignette for Crisp White Text Contrast */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.04] via-transparent to-black/20"
                />

                {/* Top-Left Metallic Gold Number Plate */}
                <span className="absolute top-3 left-5 z-10 rounded-[4px] bg-gradient-to-b from-[#EED69A] to-[#C29642] px-2 py-0.5 text-[11px] font-bold tabular-nums text-[#2A1D0A] shadow-xs border border-[#F9E9BD]/65">
                  {String(idx + 1).padStart(2, '0')}
                </span>

                {/* Kitab Cover Content */}
                <div className="relative z-10 flex flex-col items-center justify-between pl-6 pr-4 pt-7 pb-5 min-h-[212px]">
                  <h3 className="font-display text-[20px] sm:text-[21px] font-bold tracking-tight text-[#EFD598] drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">
                    {subject.malayName}
                  </h3>

                  <div className="my-1.5 w-full">
                    <KitabCartouche arabicTitle={subject.arabicName} />
                  </div>

                  <div className="w-full space-y-0.5">
                    <p className="text-[12.5px] font-semibold text-white truncate drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)]">
                      {subject.bookTitleMalay}
                    </p>
                    <p className="text-[11px] font-medium text-white/85 truncate">
                      {subtitleText}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
};

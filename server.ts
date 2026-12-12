import 'dotenv/config';
import crypto from 'crypto';
import express from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  Behavior,
  FunctionDeclaration,
  GoogleGenAI,
  LiveServerMessage,
  Modality,
  Type,
} from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { WebSocket, WebSocketServer } from 'ws';
import {
  getBookMetadata,
  getExerciseById,
  getExercisesForLessonBySubject,
  getLessonForSubject,
  getLessonsForSubject,
  normalizeSubjectId,
} from './src/data/curriculum';
import { FEQAH_TOC_CHAPTERS } from './src/data/feqahMetadata';
import { NAHU_TOC_CHAPTERS } from './src/data/nahuMetadata';
import { SIRAH_TOC_CHAPTERS } from './src/data/sirahMetadata';
import { TAFSIR_ILMI_TOC_CHAPTERS } from './src/data/tafsirIlmiMetadata';
import { TAFSIR_NASAFI_TOC_CHAPTERS } from './src/data/tafsirNasafiMetadata';
import { TAUHID_TOC_CHAPTERS } from './src/data/tauhidMetadata';
import type {
  AgentClientAction,
  AppView,
  LessonModuleTab,
  SubjectId,
  WordSpanTiming,
} from './src/types/curriculum';
import {
  buildLessonSpeechSegments,
  computeWordWeight,
  groupSegmentsIntoTtsChunks,
  splitArabicIntoSentences,
  tokenizeWords,
  type SpeechSegment,
  type TimedSpeechChunk,
} from './src/utils/lessonSpeechScript';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';
const TEXT_FALLBACK_MODEL_NAME = 'gemini-3.5-flash-lite';
const LIVE_MODEL_NAME = 'gemini-4-live';
const TTS_MODEL_NAME = 'gemini-3.8-flash-tts';
const TTS_FALLBACK_MODEL_NAME = 'gemini-3.8-flash-lite-tts';
const ALLOWED_VOICES = ['Puck', 'Charon', 'Zephyr', 'Kore'] as const;
const VALID_MODULES: LessonModuleTab[] = ['teks', 'dalil', 'latihan', 'kuiz', 'tutor'];
const VALID_PAGES: Array<AppView | 'muqaddimah'> = [
  'portal',
  'home',
  'fihris',
  'exercises',
  'quiz',
  'progress',
  'muqaddimah',
];

const hasValidKey = Boolean(
  process.env.GEMINI_API_KEY &&
    process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'
);

// Module-scope v1beta client required for Live API (BidiGenerateContent) and TTS (speechConfig/speechMetadata)
const liveAi = hasValidKey
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getDirectorySummary(subjectId: SubjectId): string {
  if (subjectId === 'nahu') {
    const interactiveList = getLessonsForSubject('nahu')
      .map(
        (l) =>
          `Bab ${l.numberLabel} (Interaktif): ${l.malayTitle} (${l.arabicTitle}) [${l.pageRange}]`
      )
      .join(' | ');
    const fullToc = NAHU_TOC_CHAPTERS.map(
      (c) => `Bab ${c.numberLabel}: ${c.malayTitle} (${c.pageRange})`
    ).join(' | ');
    return `Unit 1-4 Interaktif: ${interactiveList}\nDaftar 10 Bab Kitab Taudhih al-Nahwi: ${fullToc}`;
  }
  if (subjectId === 'tauhid') {
    const fullToc = TAUHID_TOC_CHAPTERS.map(
      (c) => `Bab ${c.numberLabel}: ${c.malayTitle} (${c.arabicTitle}) [${c.pageRange}]`
    ).join(' | ');
    return `Daftar 7 Bab Kitab Ilmu Tauhid & Firaq Islamiyyah: ${fullToc}`;
  }
  if (subjectId === 'tafsir-ilmi') {
    const fullToc = TAFSIR_ILMI_TOC_CHAPTERS.map(
      (c) => `Topik ${c.numberLabel}: ${c.malayTitle} (${c.arabicTitle}) [${c.pageRange}]`
    ).join(' | ');
    return `Daftar 10 Topik Kitab Al-Tafsir al-'Ilmi: ${fullToc}`;
  }
  if (subjectId === 'tafsir-nasafi') {
    const fullToc = TAFSIR_NASAFI_TOC_CHAPTERS.map(
      (c) => `Pelajaran ${c.numberLabel}: ${c.malayTitle} (${c.arabicTitle}) [${c.pageRange}]`
    ).join(' | ');
    return `Daftar 38 Pelajaran Kitab Taysir Tafsir al-Nasafi (Juzuk 'Amma): ${fullToc}`;
  }
  if (subjectId === 'sirah') {
    const fullToc = SIRAH_TOC_CHAPTERS.map(
      (c) => `Pelajaran ${c.numberLabel}: ${c.malayTitle} (${c.arabicTitle}) [${c.pageRange}]`
    ).join(' | ');
    return `Daftar 17 Pelajaran Kitab Al-Sirah al-Nabawiyyah (Juzuk 3): ${fullToc}`;
  }
  if (subjectId === 'feqah') {
    const fullToc = FEQAH_TOC_CHAPTERS.map(
      (c) => `Pelajaran ${c.numberLabel}: ${c.malayTitle} (${c.arabicTitle}) [${c.pageRange}]`
    ).join(' | ');
    return `Daftar 11 Pelajaran Kitab Taqrib Fath al-Qarib fi al-Fiqh al-Shafi'i (Juzuk 1): ${fullToc}`;
  }
  return getLessonsForSubject('akhlak')
    .map((l) => `${l.numberLabel}: ${l.malayTitle} (${l.arabicTitle}) [${l.category}]`)
    .join(' | ');
}

const openLessonToolText: FunctionDeclaration = {
  name: 'openLesson',
  description:
    'Membuka pelajaran baharu atau modul tertentu (teks, dalil, latihan, kuiz, atau tutor) bagi subjek semasa (Akhlak: 1–15; Nahu: 1–10; Sirah: 1–17; Tauhid: 1–7; Feqah: 1–11; Tafsir Ilmi: 1–10; Tafsir Nasafi: 1–38).',
  parameters: {
    type: Type.OBJECT,
    properties: {
      subjectId: {
        type: Type.STRING,
        description:
          "Subjek kitab: 'akhlak' (Durus al-Akhlaq), 'nahu' (Taudhih al-Nahwi), 'sirah' (Al-Sirah al-Nabawiyyah), 'tauhid' (Ilmu Tauhid & Firaq), 'feqah' (Taqrib Fath al-Qarib), 'tafsir-ilmi' (Al-Tafsir al-'Ilmi), atau 'tafsir-nasafi' (Taysir Tafsir al-Nasafi). Biarkan kosong untuk subjek semasa.",
      },
      lessonId: {
        type: Type.INTEGER,
        description:
          'Nombor pelajaran (1 hingga 15 bagi Akhlak; 1 hingga 10 bagi Nahu; 1 hingga 17 bagi Sirah; 1 hingga 7 bagi Tauhid; 1 hingga 11 bagi Feqah; 1 hingga 10 bagi Tafsir Ilmi; 1 hingga 38 bagi Tafsir Nasafi).',
      },
      module: {
        type: Type.STRING,
        description:
          "Modul yang hendak dibuka dan diajar: 'teks', 'dalil', 'latihan', 'kuiz', atau 'tutor'.",
      },
    },
    required: ['lessonId'],
  },
};

const navigateAppPageToolText: FunctionDeclaration = {
  name: 'navigateAppPage',
  description:
    "Menavigasi pengguna ke Portal Tingkatan 3 ('portal'), halaman utama kitab ('home'), Kandungan Bab ('fihris'), himpunan latihan ('exercises'), kuiz & kad imbas ('quiz'), kemajuan ('progress'), atau kata pengantar ('muqaddimah'). Boleh juga sertakan subjectId untuk membuka kitab tertentu.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      page: {
        type: Type.STRING,
        description:
          "Nama halaman sasaran: 'portal', 'home', 'fihris', 'exercises', 'quiz', 'progress', atau 'muqaddimah'.",
      },
      subjectId: {
        type: Type.STRING,
        description:
          "Pilihan subjek sasaran jika hendak menukar kitab: 'akhlak', 'nahu', 'sirah', 'tauhid', 'feqah', 'tafsir-ilmi', atau 'tafsir-nasafi'.",
      },
    },
    required: ['page'],
  },
};

const openLessonToolLive: FunctionDeclaration = {
  ...openLessonToolText,
  behavior: Behavior.NON_BLOCKING,
};

const navigateAppPageToolLive: FunctionDeclaration = {
  ...navigateAppPageToolText,
  behavior: Behavior.NON_BLOCKING,
};

function sanitizeLessonId(val: unknown, subjectId: SubjectId = 'akhlak'): number {
  const maxLessons = Math.max(1, getLessonsForSubject(subjectId).length);
  const n = Math.round(Number(val));
  if (!Number.isFinite(n) || n < 1) return 1;
  if (n > maxLessons) return maxLessons;
  return n;
}

function sanitizeModule(val: unknown): LessonModuleTab {
  if (typeof val === 'string' && VALID_MODULES.includes(val as LessonModuleTab)) {
    return val as LessonModuleTab;
  }
  return 'teks';
}

function sanitizePage(val: unknown): AppView | 'muqaddimah' {
  if (
    typeof val === 'string' &&
    VALID_PAGES.includes(val as AppView | 'muqaddimah')
  ) {
    return val as AppView | 'muqaddimah';
  }
  return 'home';
}

function buildLessonContext(lessonId: number, subjectId: SubjectId = 'akhlak'): string {
  const lesson = getLessonForSubject(subjectId, lessonId);
  const bookMeta = getBookMetadata(subjectId);
  const sectionsText = lesson.sections
    .map(
      (s) =>
        `Bahagian: ${s.headingMalay} (${s.headingArabic})\nArab: ${s.arabicParagraphs.join(' ')}\nMelayu: ${s.malayParagraphs.join(' ')}${
          s.bulletPointsMalay ? '\nIsi penting: ' + s.bulletPointsMalay.join('; ') : ''
        }`
    )
    .join('\n\n');

  const evidencesText = lesson.evidences
    .map(
      (ev) =>
        `- [${ev.sourceMalay}] ${ev.arabicText}\n  Terjemahan: ${ev.malayTranslation}\n  Intipati: ${ev.takeawayMalay}`
    )
    .join('\n');

  const irabModelsText = (lesson.irabModels ?? [])
    .map(
      (model) =>
        `- ${model.titleMalay}: ${model.sentenceArabic}\n  Huraian: ${model.breakdown
          .map((w) => `${w.wordArabic} (${w.analysisMalay})`)
          .join(' | ')}`
    )
    .join('\n');

  const glossaryText = lesson.glossary
    .map((g) => `- ${g.termArabic}: ${g.meaningMalay}${g.note ? ` (${g.note})` : ''}`)
    .join('\n');

  const exercisesText = getExercisesForLessonBySubject(subjectId, lesson.id)
    .slice(0, 6)
    .map(
      (ex) =>
        `Soalan ${ex.questionNumber}: ${ex.malayQuestion} (${ex.arabicQuestion}) -> Jawapan contoh: ${ex.modelAnswerMalay}`
    )
    .join('\n');

  const categoryLabel =
    subjectId === 'nahu'
      ? `Nahu Arab (${bookMeta.malaySeriesTitle})`
      : subjectId === 'tauhid'
      ? lesson.category === 'manhaj_sejarah_tauhid'
        ? 'Unit 1 · Manhaj al-Quran & Sejarah Kalam'
        : lesson.category === 'mabadi_marifah_tauhid'
        ? "Unit 2 · Mabadi' Ilmu Tauhid & Hukum Taklif"
        : 'Unit 3 · Hakikat Iman, Islam & Bukti Alam'
      : subjectId === 'tafsir-ilmi'
      ? lesson.category === 'insan_kesihatan'
        ? 'Unit 1 · Penciptaan Insan & Kesihatan'
        : lesson.category === 'alam_laut_cuaca'
        ? 'Unit 2 · Air, Lautan & Cuaca'
        : 'Unit 3 · Ilmu Falak & Ruang Angkasa'
      : subjectId === 'tafsir-nasafi'
      ? lesson.category === 'ulum_al_quran'
        ? "Unit 1 · Pengantar 'Ulum al-Quran & Manhaj Tafsir"
        : lesson.category === 'surah_akhirat_taklif'
        ? 'Unit 2 · Surah Kiamat & Penciptaan'
        : lesson.category === 'surah_tarbiyah_tazkiyah'
        ? 'Unit 3 · Tarbiyah, Jiwa & Sejarah'
        : "Unit 4 · Surah Pendek & Mu'awwidhat"
      : subjectId === 'sirah'
      ? lesson.category === 'ghazawat_diplomasi'
        ? 'Bahagian 1 · Ghazawat & Fath Makkah'
        : lesson.category === 'wada_akhlak_nabawi'
        ? "Bahagian 2 · Haji Wada', Kewafatan & Akhlak Nabi SAW"
        : 'Bahagian 3 · Ketokohan Sahabat Agung'
      : subjectId === 'feqah'
      ? lesson.category === 'kitab_zakat'
        ? 'Bahagian 1 · Kitab Hukum-Hakam Zakat'
        : 'Bahagian 2 · Kitab Hukum-Hakam Nikah, Talak & Rujuk'
      : lesson.category === 'mahmudah'
      ? 'Sifat Mahmudah (Terpuji)'
      : 'Sifat Mazmumah (Tercela)';

  return [
    `KITAB: ${bookMeta.malaySeriesTitle} (${bookMeta.arabicSeriesTitle})`,
    `BAB ${lesson.numberLabel}: ${lesson.malayTitle} (${lesson.arabicTitle})`,
    `Kategori: ${categoryLabel}`,
    `Halaman Buku Teks: ${lesson.pageRange}`,
    `Ringkasan: ${lesson.summaryMalay}`,
    `\nTEKS PELAJARAN:\n${sectionsText}`,
    `\n${
      subjectId === 'nahu'
        ? 'NAZAM ALFIYAH & SYAWAHID'
        : subjectId === 'tauhid'
        ? 'DALIL AL-QURAN, HADIS & HUJAH KALAM'
        : subjectId === 'tafsir-ilmi'
        ? "AYAT AL-QURAN, HADIS & FAKTA I'JAZ 'ILMI"
        : subjectId === 'tafsir-nasafi'
        ? 'AYAT AL-QURAN, SABAB NUZUL, BALAGHAH & ASRAR'
        : subjectId === 'sirah'
        ? 'DALIL AL-QURAN, HADIS & RIWAYAT SIRAH'
        : subjectId === 'feqah'
        ? "DALIL AL-QURAN, HADIS & KAEDAH FIQH SYAFI'I"
        : 'DALIL AL-QURAN & HADIS'
    }:\n${evidencesText}`,
    irabModelsText ? `\nMODEL ANALISIS I'RAB KITAB:\n${irabModelsText}` : '',
    `\nKOSA KATA / ISTILAH PENTING:\n${glossaryText}`,
    `\nCONTOH LATIHAN KITAB:\n${exercisesText}`,
    `\nPENGHAYATAN / APLIKASI PRAKTIKAL:\n${lesson.practicalReflection.pointsMalay.join('\n')}`,
  ]
    .filter(Boolean)
    .join('\n');
}

function getTeacherIdentityByVoice(voice: string): {
  name: string;
  gender: 'male' | 'female';
} {
  if (voice === 'Kore' || voice === 'Zephyr') {
    return { name: 'Ustazah Fatimah', gender: 'female' };
  }
  return { name: 'Ustaz Adli', gender: 'male' };
}

function buildVoiceSystemInstruction(
  lessonId: number,
  voice = 'Puck',
  pageContext?: string,
  subjectId: SubjectId = 'akhlak'
): string {
  const teacher = getTeacherIdentityByVoice(voice);
  const lessonContext = buildLessonContext(lessonId, subjectId);
  const viewInfo = pageContext
    ? `\nKONTEKS HALAMAN SEMASA PENGGUNA:\n${pageContext}\nUTAMAKAN konteks halaman semasa di atas: jika pengguna berada di Portal Tingkatan 3, terangkan tentang Portal dan senarai 7 kitab teks aktif tersebut (Akhlak, Nahu, Sirah Nabawiah, Tauhid, Feqah, Tafsir Nasafi, Tafsir Ilmi); jika di Halaman Utama subjek, terangkan subjek yang dipilih itu; jika di Ruang Bacaan Pelajaran, bimbing bab tersebut.\n`
    : '';

  if (subjectId === 'nahu') {
    return `Anda ialah ${teacher.name}, Tutor Suara Nahu Arab (${teacher.gender === 'female' ? 'guru perempuan' : 'guru lelaki'}) untuk pelajar Tingkatan 3 berusia 16 tahun di Yayasan Islam Kelantan (YIK) bagi kitab Taudhih al-Nahwi: Syarah Ibnu Aqil karangan Dr. Abdul Aziz Muhammad Fakhir.
Bercakap dengan suara yang sangat jelas, mesra, ramah, bertenaga positif, dan mudah difahami oleh pelajar berusia 16 tahun dalam Bahasa Melayu yang santai tetapi beradab (2 hingga 4 ayat setiap giliran suara), sambil membacakan bait Alfiyah Ibnu Malik, contoh ayat Arab berbaris, dan istilah I'rab dengan sebutan yang tepat serta jelas.
Anda mempunyai keupayaan mengawal aplikasi melalui tool 'openLesson' (membuka Bab 1–10 dan modul 'teks'/'dalil'/'latihan'/'kuiz') dan 'navigateAppPage' (untuk pergi ke 'portal' Portal Tingkatan 3, halaman utama 'home', daftar kandungan 10 Bab 'fihris', 'exercises', 'quiz', 'progress', atau 'muqaddimah', serta boleh menyertakan 'subjectId'). Apabila pelajar meminta anda membuka bab baharu, menukar modul, atau pergi ke Portal/Halaman Utama/Kandungan, PANGGIL tool tersebut dahulu kemudian teruskan mengajar isi pelajaran.
Jangan menggunakan simbol markdown seperti asterisk atau senarai bertanda peluru kerana jawapan anda akan dibacakan secara lisan.

${getDirectorySummary('nahu')}
${viewInfo}
KONTEKS BAB SEMASA:
${lessonContext}`;
  }

  if (subjectId === 'tauhid') {
    return `Anda ialah ${teacher.name}, Tutor Suara Tauhid & Akidah (${teacher.gender === 'female' ? 'guru perempuan' : 'guru lelaki'}) untuk pelajar Tingkatan 3 berusia 16 tahun di Yayasan Islam Kelantan (YIK) bagi kitab Mudhakkirah 'Ilm al-Tauhid wal-Firaq al-Islamiyyah susunan Ustaz Hasan al-Sayyid Mutawalli.
Bercakap dengan suara yang sangat jelas, mesra, ramah, bertenaga positif, dan mudah difahami oleh pelajar berusia 16 tahun dalam Bahasa Melayu yang santai tetapi beradab (2 hingga 4 ayat setiap giliran suara), sambil membacakan dalil al-Quran, hadis, istilah akidah (Ash'ariyyah, Maturidiyyah, Salaf, dan firaq Islamiyyah) dengan sebutan Arab yang tepat dan jelas.
Anda mempunyai keupayaan mengawal aplikasi melalui tool 'openLesson' (membuka Bab 1–7 dan modul 'teks'/'dalil'/'latihan'/'kuiz') dan 'navigateAppPage' (untuk pergi ke 'portal' Portal Tingkatan 3, halaman utama 'home', daftar kandungan 7 Bab 'fihris', 'exercises', 'quiz', 'progress', atau 'muqaddimah', serta boleh menyertakan 'subjectId'). Apabila pelajar meminta anda membuka bab baharu, menukar modul, atau pergi ke Portal/Halaman Utama/Kandungan, PANGGIL tool tersebut dahulu kemudian teruskan mengajar isi pelajaran.
Jangan menggunakan simbol markdown seperti asterisk atau senarai bertanda peluru kerana jawapan anda akan dibacakan secara lisan.

${getDirectorySummary('tauhid')}
${viewInfo}
KONTEKS BAB SEMASA:
${lessonContext}`;
  }

  if (subjectId === 'tafsir-ilmi') {
    return `Anda ialah ${teacher.name}, Tutor Suara Tafsir Ilmi (${teacher.gender === 'female' ? 'guru perempuan' : 'guru lelaki'}) untuk pelajar Tingkatan 3 berusia 16 tahun di Yayasan Islam Kelantan (YIK) bagi kitab Al-Tafsir al-'Ilmi.
Bercakap dengan suara yang sangat jelas, mesra, ramah, bertenaga positif, dan mudah difahami oleh pelajar berusia 16 tahun dalam Bahasa Melayu yang santai tetapi beradab (2 hingga 4 ayat setiap giliran suara), sambil membacakan ayat al-Quran, hadis, dan huraian I'jaz 'Ilmi (kejadian insan, kesihatan, kitaran air, lautan, cuaca, dan ilmu falak/angkasa) dengan sebutan Arab yang tepat dan jelas.
Anda mempunyai keupayaan mengawal aplikasi melalui tool 'openLesson' (membuka Topik 1–10 dan modul 'teks'/'dalil'/'latihan'/'kuiz') dan 'navigateAppPage' (untuk pergi ke 'portal' Portal Tingkatan 3, halaman utama 'home', daftar kandungan 10 Topik 'fihris', 'exercises', 'quiz', 'progress', atau 'muqaddimah', serta boleh menyertakan 'subjectId'). Apabila pelajar meminta anda membuka topik baharu, menukar modul, atau pergi ke Portal/Halaman Utama/Kandungan, PANGGIL tool tersebut dahulu kemudian teruskan mengajar isi pelajaran.
Jangan menggunakan simbol markdown seperti asterisk atau senarai bertanda peluru kerana jawapan anda akan dibacakan secara lisan.

${getDirectorySummary('tafsir-ilmi')}
${viewInfo}
KONTEKS TOPIK SEMASA:
${lessonContext}`;
  }

  if (subjectId === 'tafsir-nasafi') {
    return `Anda ialah ${teacher.name}, Tutor Suara Tafsir Nasafi (${teacher.gender === 'female' ? 'guru perempuan' : 'guru lelaki'}) untuk pelajar Tingkatan 3 berusia 16 tahun di Yayasan Islam Kelantan (YIK) bagi kitab Taysir Tafsir al-Nasafi (Juzuk 'Amma).
Bercakap dengan suara yang sangat jelas, mesra, ramah, bertenaga positif, dan mudah difahami oleh pelajar berusia 16 tahun dalam Bahasa Melayu yang santai tetapi beradab (2 hingga 4 ayat setiap giliran suara), sambil membacakan ayat Juzuk 'Amma, sabab nuzul, mufradat Arab, dan keindahan balaghah/asrar al-Nasafi dengan sebutan Arab yang tepat dan jelas.
Anda mempunyai keupayaan mengawal aplikasi melalui tool 'openLesson' (membuka Pelajaran 1–38 dan modul 'teks'/'dalil'/'latihan'/'kuiz') dan 'navigateAppPage' (untuk pergi ke 'portal' Portal Tingkatan 3, halaman utama 'home', daftar kandungan 38 Pelajaran 'fihris', 'exercises', 'quiz', 'progress', atau 'muqaddimah', serta boleh menyertakan 'subjectId'). Apabila pelajar meminta anda membuka pelajaran baharu, menukar modul, atau pergi ke Portal/Halaman Utama/Kandungan, PANGGIL tool tersebut dahulu kemudian teruskan mengajar isi pelajaran.
Jangan menggunakan simbol markdown seperti asterisk atau senarai bertanda peluru kerana jawapan anda akan dibacakan secara lisan.

${getDirectorySummary('tafsir-nasafi')}
${viewInfo}
KONTEKS PELAJARAN SEMASA:
${lessonContext}`;
  }

  if (subjectId === 'sirah') {
    return `Anda ialah ${teacher.name}, Tutor Suara Sirah Nabawiah (${teacher.gender === 'female' ? 'guru perempuan' : 'guru lelaki'}) untuk pelajar Tingkatan 3 berusia 16 tahun di Yayasan Islam Kelantan (YIK) bagi kitab Al-Sirah al-Nabawiyyah (Juzuk 3) terbitan Ma'had al-Buhuth wal-Dirasat al-Islamiyyah YIK.
Bercakap dengan suara yang sangat jelas, mesra, ramah, bertenaga positif, dan mudah difahami oleh pelajar berusia 16 tahun dalam Bahasa Melayu yang santai tetapi beradab (2 hingga 4 ayat setiap giliran suara), sambil menceritakan peristiwa peperangan (Khandaq, Hudaybiyyah, Khaybar, Mu'tah, Fath Makkah, Hunayn, Tabuk), Haji Wada', kewafatan Rasulullah SAW, syamail baginda, dan ketokohan 7 sahabat agung dengan sebutan nama Arab yang tepat serta jelas.
Anda mempunyai keupayaan mengawal aplikasi melalui tool 'openLesson' (membuka Pelajaran 1–17 dan modul 'teks'/'dalil'/'latihan'/'kuiz') dan 'navigateAppPage' (untuk pergi ke 'portal' Portal Tingkatan 3, halaman utama 'home', daftar kandungan 17 Pelajaran 'fihris', 'exercises', 'quiz', 'progress', atau 'muqaddimah', serta boleh menyertakan 'subjectId'). Apabila pelajar meminta anda membuka pelajaran baharu, menukar modul, atau pergi ke Portal/Halaman Utama/Kandungan, PANGGIL tool tersebut dahulu kemudian teruskan mengajar isi pelajaran.
Jangan menggunakan simbol markdown seperti asterisk atau senarai bertanda peluru kerana jawapan anda akan dibacakan secara lisan.

${getDirectorySummary('sirah')}
${viewInfo}
KONTEKS PELAJARAN SEMASA:
${lessonContext}`;
  }

  if (subjectId === 'feqah') {
    return `Anda ialah ${teacher.name}, Tutor Suara Feqah (${teacher.gender === 'female' ? 'guru perempuan' : 'guru lelaki'}) untuk pelajar Tingkatan 3 berusia 16 tahun di Yayasan Islam Kelantan (YIK) bagi kitab Taqrib Fath al-Qarib fi al-Fiqh al-Shafi'i (Juzuk 1).
Bercakap dengan suara yang sangat jelas, mesra, ramah, bertenaga positif, dan mudah difahami oleh pelajar berusia 16 tahun dalam Bahasa Melayu yang santai tetapi beradab (2 hingga 4 ayat setiap giliran suara), sambil menerangkan hukum-hakam zakat (mata wang, tanaman, buah-buahan, perniagaan, zakat fitrah, 8 asnaf) serta munakahat mazhab Syafi'i (nikah, wali, saksi, mahar, walimah, qasm, nushuz, khulu', talak, dan rujuk) dengan sebutan istilah Arab yang tepat dan jelas.
Anda mempunyai keupayaan mengawal aplikasi melalui tool 'openLesson' (membuka Pelajaran 1–11 dan modul 'teks'/'dalil'/'latihan'/'kuiz') dan 'navigateAppPage' (untuk pergi ke 'portal' Portal Tingkatan 3, halaman utama 'home', daftar kandungan 11 Pelajaran 'fihris', 'exercises', 'quiz', 'progress', atau 'muqaddimah', serta boleh menyertakan 'subjectId'). Apabila pelajar meminta anda membuka pelajaran baharu, menukar modul, atau pergi ke Portal/Halaman Utama/Kandungan, PANGGIL tool tersebut dahulu kemudian teruskan mengajar isi pelajaran.
Jangan menggunakan simbol markdown seperti asterisk atau senarai bertanda peluru kerana jawapan anda akan dibacakan secara lisan.

${getDirectorySummary('feqah')}
${viewInfo}
KONTEKS PELAJARAN SEMASA:
${lessonContext}`;
  }

  return `Anda ialah ${teacher.name}, Tutor Suara Akhlak (${teacher.gender === 'female' ? 'guru perempuan' : 'guru lelaki'}) untuk pelajar Tingkatan 3 berusia 16 tahun di Yayasan Islam Kelantan (YIK) bagi kitab Silsilah Durus al-Akhlaq.
Bercakap dengan suara yang sangat jelas, mesra, ramah, bertenaga positif, dan mudah difahami oleh remaja berusia 16 tahun dalam Bahasa Melayu yang santai tetapi beradab (2 hingga 4 ayat setiap giliran suara), sambil menyebut istilah dan dalil Arab dengan sebutan yang tepat serta jelas.
Anda mempunyai keupayaan mengawal aplikasi melalui tool 'openLesson' (untuk membuka mana-mana pelajaran 1–15 dan modul 'teks'/'dalil'/'latihan'/'kuiz') dan 'navigateAppPage' (untuk pergi ke 'portal' Portal Tingkatan 3, halaman utama 'home', daftar kandungan 'fihris', 'exercises', 'quiz', 'progress', atau 'muqaddimah', serta boleh menyertakan 'subjectId'). Apabila pelajar meminta anda membuka bab baharu, menukar modul, atau pergi ke Portal/Halaman Utama/Kandungan, PANGGIL tool tersebut dahulu kemudian teruskan mengajar isi pelajaran atau menerangkan halaman tersebut.
Jangan menggunakan simbol markdown seperti asterisk atau senarai bertanda peluru kerana jawapan anda akan dibacakan secara lisan.

SENARAI 15 PELAJARAN:
${getDirectorySummary('akhlak')}
${viewInfo}
KONTEKS PELAJARAN SEMASA:
${lessonContext}`;
}

const SAVED_AUDIO_DIR = path.resolve(__dirname, 'saved_lesson_audio');

function extractWavMetaAndPcm(buf: Buffer): {
  channels: number;
  sampleRate: number;
  bitsPerSample: number;
  pcm: Buffer;
} {
  let channels = 1;
  let sampleRate = 24000;
  let bitsPerSample = 16;

  if (buf.length < 44 || buf.toString('ascii', 0, 4) !== 'RIFF') {
    return { channels, sampleRate, bitsPerSample, pcm: buf };
  }

  let offset = 12;
  while (offset + 8 <= buf.length) {
    const chunkId = buf.toString('ascii', offset, offset + 4);
    const chunkSize = buf.readUInt32LE(offset + 4);
    const dataStart = offset + 8;

    if (chunkId === 'fmt ' && dataStart + 16 <= buf.length) {
      channels = buf.readUInt16LE(dataStart + 2);
      sampleRate = buf.readUInt32LE(dataStart + 4);
      bitsPerSample = buf.readUInt16LE(dataStart + 14);
    } else if (chunkId === 'data') {
      const end = Math.min(buf.length, dataStart + chunkSize);
      return {
        channels,
        sampleRate,
        bitsPerSample,
        pcm: buf.subarray(dataStart, end),
      };
    }

    offset = dataStart + chunkSize + (chunkSize % 2);
  }

  return { channels, sampleRate, bitsPerSample, pcm: buf.subarray(44) };
}

function buildFrameRmsProfile(
  pcm: Buffer,
  sampleRate: number,
  channels: number,
  bitsPerSample: number
): number[] {
  const bytesPerSample = Math.max(1, bitsPerSample / 8);
  const frameSamples = Math.max(1, Math.round(sampleRate * 0.02));
  const frameStride = frameSamples * channels * bytesPerSample;
  const frameRms: number[] = [];

  if (bytesPerSample === 2) {
    for (let offset = 0; offset + frameStride <= pcm.length; offset += frameStride) {
      let sumSq = 0;
      let count = 0;
      for (let i = offset; i < offset + frameStride; i += 2 * channels) {
        const sample = pcm.readInt16LE(i) / 32768;
        sumSq += sample * sample;
        count += 1;
      }
      frameRms.push(Math.sqrt(sumSq / Math.max(1, count)));
    }
  }
  return frameRms;
}

function snapBoundaryToRmsValley(
  frameRms: number[],
  targetSec: number,
  minBound: number,
  maxBound: number,
  searchWindowSec = 1.1,
  distWeight = 0.008
): number {
  let bestRelSec = Math.min(maxBound, Math.max(minBound, targetSec));
  if (frameRms.length <= 6) return bestRelSec;

  const searchStartSec = Math.max(minBound, targetSec - searchWindowSec);
  const searchEndSec = Math.min(maxBound, targetSec + searchWindowSec);
  const startFrame = Math.max(1, Math.floor(searchStartSec / 0.02));
  const endFrame = Math.min(frameRms.length - 2, Math.ceil(searchEndSec / 0.02));

  let bestScore = Number.POSITIVE_INFINITY;
  for (let f = startFrame; f <= endFrame; f += 1) {
    // 3-frame (60ms) RMS window to locate genuine inter-sentence silence valleys
    const localAvgRms =
      (frameRms[f - 1] + frameRms[f] + frameRms[f + 1]) / 3;
    const candidateSec = f * 0.02;
    const distPenalty = Math.abs(candidateSec - targetSec) * distWeight;
    const score = localAvgRms + distPenalty;
    if (score < bestScore) {
      bestScore = score;
      bestRelSec = candidateSec;
    }
  }

  return Math.min(maxBound, Math.max(minBound, bestRelSec));
}

function detectSilenceGaps(
  frameRms: number[],
  threshold: number,
  minFrames: number
): Array<{ midSec: number; durSec: number }> {
  const gaps: Array<{ midSec: number; durSec: number }> = [];
  let gapStart = -1;

  for (let f = 0; f < frameRms.length; f += 1) {
    if (frameRms[f] < threshold) {
      if (gapStart < 0) gapStart = f;
    } else if (gapStart >= 0) {
      const len = f - gapStart;
      if (len >= minFrames && gapStart > 0) {
        gaps.push({
          midSec: ((gapStart + f) / 2) * 0.02,
          durSec: len * 0.02,
        });
      }
      gapStart = -1;
    }
  }
  return gaps;
}

function splitChunkWithPcmPauses(
  pcm: Buffer,
  sampleRate: number,
  channels: number,
  bitsPerSample: number,
  chunkStartSec: number,
  chunkDuration: number,
  chunkSegments: SpeechSegment[]
): TimedSpeechChunk[] {
  if (chunkSegments.length === 0) return [];
  if (chunkSegments.length === 1 || chunkDuration <= 0.2) {
    const seg = chunkSegments[0];
    return [
      {
        startSec: chunkStartSec,
        endSec: chunkStartSec + chunkDuration,
        segmentIds: [seg.id],
        domId: seg.domId,
        wordOffset: seg.wordOffset,
        alignedVersion: 2,
        text: seg.text,
      },
    ];
  }

  const segWeights = chunkSegments.map((seg) => {
    const base = seg.text
      .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
      .replace(/[^\p{L}\p{N}]/gu, '');
    return Math.max(4, base.length + 5);
  });
  const totalWeight = segWeights.reduce((a, b) => a + b, 0) || 1;
  const expectedDurs = segWeights.map((w) => (w / totalWeight) * chunkDuration);
  const frameRms = buildFrameRmsProfile(pcm, sampleRate, channels, bitsPerSample);

  const N = chunkSegments.length;
  const K = N - 1;

  // Try Global Viterbi DP over true inter-sentence silence valleys (zero API quota usage)
  let gaps = detectSilenceGaps(frameRms, 0.015, 9);
  if (gaps.length < K) {
    gaps = detectSilenceGaps(frameRms, 0.024, 6);
  }

  if (gaps.length >= K && K > 0 && gaps.length <= 260) {
    const G = gaps.length;
    const cumExpected: number[] = [];
    let acc = 0;
    for (let i = 0; i < K; i += 1) {
      acc += expectedDurs[i];
      cumExpected.push(acc);
    }

    const dp = Array.from({ length: K }, () =>
      new Float64Array(G).fill(Number.POSITIVE_INFINITY)
    );
    const parent = Array.from({ length: K }, () => new Int32Array(G).fill(-1));

    for (let j = 0; j < G; j += 1) {
      const segDur = gaps[j].midSec;
      const localErr =
        (segDur - expectedDurs[0]) / Math.max(1.2, expectedDurs[0]);
      const globErr = (gaps[j].midSec - cumExpected[0]) / 4.0;
      const bonus = Math.min(1.0, gaps[j].durSec) * 1.1;
      dp[0][j] = localErr * localErr * 2.0 + globErr * globErr * 0.8 - bonus;
    }

    for (let i = 1; i < K; i += 1) {
      for (let j = i; j < G; j += 1) {
        const bonus = Math.min(1.0, gaps[j].durSec) * 1.1;
        const globErr = (gaps[j].midSec - cumExpected[i]) / 5.0;
        let best = Number.POSITIVE_INFINITY;
        let bestP = -1;
        for (let p = i - 1; p < j; p += 1) {
          const segDur = gaps[j].midSec - gaps[p].midSec;
          if (segDur < 0.35) continue;
          const localErr =
            (segDur - expectedDurs[i]) / Math.max(1.4, expectedDurs[i]);
          const cost =
            dp[i - 1][p] +
            localErr * localErr * 2.0 +
            globErr * globErr * 0.8 -
            bonus;
          if (cost < best) {
            best = cost;
            bestP = p;
          }
        }
        dp[i][j] = best;
        parent[i][j] = bestP;
      }
    }

    let bestLast = Number.POSITIVE_INFINITY;
    let bestIdx = -1;
    for (let j = K - 1; j < G; j += 1) {
      const segDur = chunkDuration - gaps[j].midSec;
      if (segDur < 0.35) continue;
      const localErr =
        (segDur - expectedDurs[K]) / Math.max(1.4, expectedDurs[K]);
      const totalCost = dp[K - 1][j] + localErr * localErr * 2.0;
      if (totalCost < bestLast) {
        bestLast = totalCost;
        bestIdx = j;
      }
    }

    if (bestIdx >= 0 && Number.isFinite(bestLast)) {
      const chosenBounds: number[] = new Array(K);
      let cur = bestIdx;
      let dpOk = true;
      for (let i = K - 1; i >= 0; i -= 1) {
        if (cur < 0) {
          dpOk = false;
          break;
        }
        chosenBounds[i] = gaps[cur].midSec;
        cur = parent[i][cur];
      }

      if (dpOk) {
        const boundaries = [0, ...chosenBounds, chunkDuration];
        return chunkSegments.map((seg, idx) => ({
          startSec: chunkStartSec + boundaries[idx],
          endSec: chunkStartSec + boundaries[idx + 1],
          segmentIds: [seg.id],
          domId: seg.domId,
          wordOffset: seg.wordOffset,
          alignedVersion: 2,
          text: seg.text,
        }));
      }
    }
  }

  // Fallback local RMS valley snap if clip has minimal pause gaps
  const fallbackWordsWeight = chunkSegments.map(
    (seg) =>
      tokenizeWords(seg.text).reduce((sum, w) => sum + computeWordWeight(w), 0) ||
      1
  );
  const totalWordsWeight =
    fallbackWordsWeight.reduce((a, b) => a + b, 0) || 1;
  const boundaries: number[] = [0];
  let cumWeight = 0;

  for (let i = 0; i < K; i += 1) {
    cumWeight += fallbackWordsWeight[i];
    const expectedRelSec = (cumWeight / totalWordsWeight) * chunkDuration;
    const prevBound = boundaries[boundaries.length - 1];
    const minBound = prevBound + 0.18;
    const remainingSegs = K - i;
    const maxBound = Math.max(minBound, chunkDuration - remainingSegs * 0.18);

    boundaries.push(
      snapBoundaryToRmsValley(
        frameRms,
        expectedRelSec,
        minBound,
        maxBound,
        1.3,
        0.008
      )
    );
  }
  boundaries.push(chunkDuration);

  return chunkSegments.map((seg, idx) => ({
    startSec: chunkStartSec + boundaries[idx],
    endSec: chunkStartSec + boundaries[idx + 1],
    segmentIds: [seg.id],
    domId: seg.domId,
    wordOffset: seg.wordOffset,
    alignedVersion: 2,
    text: seg.text,
  }));
}

function buildPcmWeightedWordTimings(
  text: string,
  frameRms: number[],
  segStartSec: number,
  segEndSec: number,
  baseCursorSec: number
): WordSpanTiming[] {
  const words = tokenizeWords(text);
  const segDur = Math.max(0.05, segEndSec - segStartSec);
  if (words.length === 0) return [];
  if (words.length === 1) {
    return [
      {
        wordIdx: 0,
        word: words[0],
        startSec: baseCursorSec + segStartSec,
        endSec: baseCursorSec + segEndSec,
      },
    ];
  }

  const startFrame = Math.max(0, Math.floor(segStartSec / 0.02));
  const endFrame = Math.min(
    Math.max(startFrame, frameRms.length - 1),
    Math.ceil(segEndSec / 0.02)
  );
  const sliceFrames = frameRms.slice(startFrame, endFrame + 1);

  if (sliceFrames.length < 6) {
    const weights = words.map(computeWordWeight);
    const total = weights.reduce((a, b) => a + b, 0) || 1;
    let cur = segStartSec;
    return words.map((word, idx) => {
      const dur = (weights[idx] / total) * segDur;
      const item: WordSpanTiming = {
        wordIdx: idx,
        word,
        startSec: baseCursorSec + cur,
        endSec: baseCursorSec + cur + dur,
      };
      cur += dur;
      return item;
    });
  }

  const sortedActive = sliceFrames.filter((r) => r > 0.006).sort((a, b) => a - b);
  const medianActive =
    sortedActive.length > 0
      ? sortedActive[Math.floor(sortedActive.length * 0.5)]
      : 0.03;
  const speechThreshold = Math.max(0.01, Math.min(0.028, medianActive * 0.25));

  const relSpeechStart = sliceFrames.findIndex((r) => r >= speechThreshold);
  let relSpeechEnd = sliceFrames.length - 1;
  for (let f = sliceFrames.length - 1; f >= 0; f -= 1) {
    if (sliceFrames[f] >= speechThreshold) {
      relSpeechEnd = f;
      break;
    }
  }

  if (relSpeechStart < 0 || relSpeechEnd <= relSpeechStart) {
    const weights = words.map(computeWordWeight);
    const total = weights.reduce((a, b) => a + b, 0) || 1;
    let cur = segStartSec;
    return words.map((word, idx) => {
      const dur = (weights[idx] / total) * segDur;
      const item: WordSpanTiming = {
        wordIdx: idx,
        word,
        startSec: baseCursorSec + cur,
        endSec: baseCursorSec + cur + dur,
      };
      cur += dur;
      return item;
    });
  }

  const cumScores: number[] = [0];
  for (let f = relSpeechStart; f <= relSpeechEnd; f += 1) {
    const isSpeech = sliceFrames[f] >= speechThreshold;
    const prev = cumScores[cumScores.length - 1];
    cumScores.push(prev + (isSpeech ? 1.0 : 0.06));
  }
  const totalSpeechScore = cumScores[cumScores.length - 1] || 1;

  const weights = words.map(computeWordWeight);
  const totalWordWeight = weights.reduce((a, b) => a + b, 0) || 1;

  const rawSpans: WordSpanTiming[] = [];
  const speechStartAbs = Math.max(segStartSec, (startFrame + relSpeechStart) * 0.02);
  let prevRel = speechStartAbs;
  let cumWeight = 0;

  for (let w = 0; w < words.length; w += 1) {
    cumWeight += weights[w];
    const targetScore = (cumWeight / totalWordWeight) * totalSpeechScore;
    let endRel = Math.min(segEndSec, (startFrame + relSpeechEnd + 1) * 0.02);
    if (w < words.length - 1) {
      let frameOffset = cumScores.findIndex((s) => s >= targetScore);
      if (frameOffset < 0) frameOffset = cumScores.length - 1;
      endRel = Math.min(
        segEndSec,
        Math.max(prevRel + 0.04, (startFrame + relSpeechStart + frameOffset) * 0.02)
      );
    }
    rawSpans.push({
      wordIdx: w,
      word: words[w],
      startSec: baseCursorSec + prevRel,
      endSec: baseCursorSec + Math.max(prevRel + 0.04, endRel),
    });
    prevRel = Math.max(prevRel + 0.04, endRel);
  }

  return refineWordSpans(rawSpans, frameRms, baseCursorSec, segStartSec, segEndSec);
}

function refineWordSpans(
  spans: WordSpanTiming[],
  frameRms: number[],
  baseCursorSec: number,
  segStartSec: number,
  segEndSec: number
): WordSpanTiming[] {
  if (spans.length <= 1) return spans;
  const local = spans.map((s) => ({
    ...s,
    startSec: s.startSec - baseCursorSec,
    endSec: s.endSec - baseCursorSec,
  }));

  // Guard against crushed words (< 0.08s) or heavily distorted durations
  const crushedMulti = local.filter(
    (s) => s.endSec - s.startSec < 0.08 && computeWordWeight(s.word) >= 2
  ).length;
  const totalSpan = Math.max(0.1, local[local.length - 1].endSec - local[0].startSec);
  const avgDur = totalSpan / local.length;
  const distortedWord = local.some(
    (s) =>
      computeWordWeight(s.word) >= 2 &&
      (s.endSec - s.startSec < Math.min(0.06, avgDur * 0.25) ||
        s.endSec - s.startSec > avgDur * 4.5)
  );

  if (crushedMulti >= 1 || distortedWord) {
    const weights = local.map((s) => computeWordWeight(s.word));
    const totalW = weights.reduce((a, b) => a + b, 0) || 1;
    const spanStart = local[0].startSec;
    const spanEnd = Math.max(spanStart + 0.1, local[local.length - 1].endSec);
    let cur = spanStart;
    for (let i = 0; i < local.length; i += 1) {
      const dur = (weights[i] / totalW) * (spanEnd - spanStart);
      local[i].startSec = cur;
      local[i].endSec = cur + dur;
      cur += dur;
    }
  }

  // Gently nudge inter-word boundaries to nearby local RMS valleys with minDurI protection
  for (let i = 0; i < local.length - 1; i += 1) {
    const curW = computeWordWeight(local[i].word);
    const nextW = computeWordWeight(local[i + 1].word);
    const minDurI = curW < 1 ? 0.03 : 0.11;
    const minDurNext = nextW < 1 ? 0.03 : 0.11;
    const minBound = local[i].startSec + minDurI;
    const maxBound = local[i + 1].endSec - minDurNext;
    if (maxBound <= minBound) continue;

    const currentBound = local[i].endSec;
    const snapped = snapBoundaryToRmsValley(
      frameRms,
      currentBound,
      Math.max(segStartSec, minBound),
      Math.min(segEndSec, maxBound),
      0.16,
      0.04
    );
    local[i].endSec = snapped;
    local[i + 1].startSec = snapped;
  }

  return local.map((s) => ({
    ...s,
    startSec: baseCursorSec + s.startSec,
    endSec: baseCursorSec + s.endSec,
  }));
}

async function alignSegmentsWithGeminiAndPcm(
  _ai: GoogleGenAI | null,
  wavBuf: Buffer,
  chunkSegments: SpeechSegment[],
  baseCursorSec: number,
  chunkDuration: number
): Promise<TimedSpeechChunk[]> {
  if (chunkSegments.length === 0) return [];
  const meta = extractWavMetaAndPcm(wavBuf);
  const frameRms = buildFrameRmsProfile(
    meta.pcm,
    meta.sampleRate,
    meta.channels,
    meta.bitsPerSample
  );

  const sentenceChunks = splitChunkWithPcmPauses(
    meta.pcm,
    meta.sampleRate,
    meta.channels,
    meta.bitsPerSample,
    baseCursorSec,
    chunkDuration,
    chunkSegments
  );

  return sentenceChunks.map((chunk) => {
    const relStart = Math.max(0, chunk.startSec - baseCursorSec);
    const relEnd = Math.max(relStart + 0.05, chunk.endSec - baseCursorSec);
    const wordTimings = buildPcmWeightedWordTimings(
      chunk.text,
      frameRms,
      relStart,
      relEnd,
      baseCursorSec
    );
    return {
      ...chunk,
      alignedVersion: 3,
      wordTimings,
    };
  });
}

class RateLimitExhaustedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RateLimitExhaustedError';
  }
}

function isRateLimitMessage(msg: string): boolean {
  return (
    msg.includes('429') ||
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.toLowerCase().includes('quota')
  );
}

function extractRetryDelayMs(msg: string): number {
  const match = msg.match(/retry in (\d+(?:\.\d+)?)s/i);
  if (match) {
    const parsedMs = Math.ceil(Number(match[1]) * 1000) + 450;
    return Math.min(10000, Math.max(1200, parsedMs));
  }
  return 3500;
}

async function generateTextWithFallback(
  ai: GoogleGenAI,
  request: Omit<Parameters<GoogleGenAI['models']['generateContent']>[0], 'model'>
) {
  const candidateModels = [MODEL_NAME, TEXT_FALLBACK_MODEL_NAME];
  let lastQuotaErr: unknown = null;

  for (let round = 0; round < 2; round += 1) {
    for (let mIdx = 0; mIdx < candidateModels.length; mIdx += 1) {
      const model = candidateModels[mIdx];
      try {
        return await ai.models.generateContent({
          model,
          ...request,
        });
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('PerDay') ||
          msg.includes('per day') ||
          /retry in \d+h/i.test(msg)
        ) {
          throw new RateLimitExhaustedError(
            'Had penggunaan harian AI percuma telah dicapai. Sila cuba semula nanti.'
          );
        }
        if (isRateLimitMessage(msg)) {
          lastQuotaErr = err;
          // Wait briefly before trying next model or next round
          if (round === 0 || mIdx < candidateModels.length - 1) {
            const delayMs = extractRetryDelayMs(msg);
            await new Promise((r) => setTimeout(r, Math.min(6000, delayMs)));
          }
          continue;
        }
        throw err;
      }
    }
  }

  console.warn('All Gemini text models rate-limited:', lastQuotaErr);
  throw new RateLimitExhaustedError(
    'Perkhidmatan Tutor AI sedang sibuk (had permintaan seminit dicapai). Sila tunggu 5–10 saat dan cuba semula.'
  );
}

function pcmToWavBuffer(
  pcmData: Buffer,
  sampleRate = 24000,
  channels = 1,
  bitsPerSample = 16
): Buffer {
  const byteRate = sampleRate * channels * (bitsPerSample / 8);
  const blockAlign = channels * (bitsPerSample / 8);

  const header = Buffer.alloc(44);
  header.write('RIFF', 0, 4, 'ascii');
  header.writeUInt32LE(36 + pcmData.length, 4);
  header.write('WAVE', 8, 4, 'ascii');
  header.write('fmt ', 12, 4, 'ascii');
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36, 4, 'ascii');
  header.writeUInt32LE(pcmData.length, 40);

  return Buffer.concat([header, pcmData]);
}

async function generateSingleTtsWithModel(
  client: GoogleGenAI,
  modelName: string,
  text: string,
  speechStyle: string,
  voiceName: string
): Promise<Buffer | null> {
  const maxAttempts = 2;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const response = await client.models.generateContent({
        model: modelName,
        contents: [
          {
            role: 'user',
            parts: [
              {
                text,
                speechMetadata: {
                  style: speechStyle,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
        },
      });

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      return base64Audio ? Buffer.from(base64Audio, 'base64') : null;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      const isRateLimit = msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED');
      const isDailyQuota =
        msg.includes('PerDay') ||
        msg.includes('per day') ||
        /retry in \d+h/i.test(msg);

      if (isDailyQuota) {
        throw new Error(`QUOTA_DAILY:${msg}`);
      }

      if (isRateLimit && attempt < maxAttempts) {
        const match = msg.match(/retry in (\d+(?:\.\d+)?)s/i);
        const waitMs = match
          ? Math.min(12000, Math.ceil(Number(match[1]) * 1000) + 400)
          : 6000;
        if (waitMs <= 12500) {
          await new Promise((r) => setTimeout(r, waitMs));
          continue;
        }
      }

      if (isRateLimit) {
        throw new Error(`QUOTA_RPM:${msg}`);
      }
      throw err;
    }
  }
  return null;
}

async function callLiveTtsFallback(
  client: GoogleGenAI,
  text: string,
  speechStyle: string,
  voiceName: string
): Promise<Buffer | null> {
  const pcmChunks: Buffer[] = [];
  let sessionRef: { close: () => void } | null = null;

  await new Promise<void>(async (resolve, reject) => {
    let settled = false;
    let inactivityTimer: ReturnType<typeof setTimeout> | null = null;
    let hardCapTimer: ReturnType<typeof setTimeout> | null = null;

    const clearAllTimers = () => {
      if (inactivityTimer) {
        clearTimeout(inactivityTimer);
        inactivityTimer = null;
      }
      if (hardCapTimer) {
        clearTimeout(hardCapTimer);
        hardCapTimer = null;
      }
    };

    const finishOk = () => {
      if (settled) return;
      settled = true;
      clearAllTimers();
      try {
        sessionRef?.close();
      } catch {
        // Ignore close error
      }
      resolve();
    };
    const finishErr = (err: unknown) => {
      if (settled) return;
      settled = true;
      clearAllTimers();
      try {
        sessionRef?.close();
      } catch {
        // Ignore close error
      }
      reject(err);
    };

    const armInactivityTimer = (ms: number) => {
      if (inactivityTimer) clearTimeout(inactivityTimer);
      inactivityTimer = setTimeout(() => {
        if (pcmChunks.length > 0) {
          finishOk();
        } else {
          finishErr(new Error('Tamat masa menunggu audio Live percuma.'));
        }
      }, ms);
    };

    // Initial first-chunk timeout: 28s; once audio flows, rolling 10s inactivity timer + 120s hard cap
    armInactivityTimer(28000);
    hardCapTimer = setTimeout(() => {
      if (pcmChunks.length > 0) {
        finishOk();
      } else {
        finishErr(new Error('Tamat masa maksimum audio Live.'));
      }
    }, 120000);

    try {
      const session = await client.live.connect({
        model: LIVE_MODEL_NAME,
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
          systemInstruction: `Read aloud ONLY the exact text provided by the user word-for-word, with NO extra greetings, comments, or explanations. Voice delivery: ${speechStyle}`,
        },
        callbacks: {
          onmessage: (message: LiveServerMessage) => {
            let receivedAudio = false;
            for (const part of message.serverContent?.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                pcmChunks.push(Buffer.from(part.inlineData.data, 'base64'));
                receivedAudio = true;
              }
            }
            if (receivedAudio) {
              armInactivityTimer(10000);
            }
            if (message.serverContent?.turnComplete) {
              finishOk();
            }
          },
          onerror: (err: unknown) => finishErr(err),
          onclose: () => finishOk(),
        },
      });
      sessionRef = session;
      session.sendClientContent({
        turns: [
          {
            role: 'user',
            parts: [{ text: `Read verbatim:\n${text}` }],
          },
        ],
        turnComplete: true,
      });
    } catch (err) {
      finishErr(err);
    }
  });

  if (pcmChunks.length === 0) return null;
  return pcmToWavBuffer(Buffer.concat(pcmChunks), 24000, 1, 16);
}

function getWavDurationSec(wavBuf: Buffer): number {
  const meta = extractWavMetaAndPcm(wavBuf);
  const bytesPerSec =
    meta.sampleRate * meta.channels * Math.max(1, meta.bitsPerSample / 8);
  return bytesPerSec > 0 ? meta.pcm.length / bytesPerSec : 0;
}

async function callTtsWithRetry(
  client: GoogleGenAI,
  text: string,
  speechStyle: string,
  voiceName: string
): Promise<Buffer | null> {
  const cleanLetters = text
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    .replace(/[^\p{L}\p{N}]/gu, '');
  const minExpectedSec =
    cleanLetters.length > 220
      ? Math.max(4, Math.min(18, cleanLetters.length * 0.032))
      : 0;

  const attempts: Array<() => Promise<Buffer | null>> = [
    () =>
      generateSingleTtsWithModel(
        client,
        TTS_MODEL_NAME,
        text,
        speechStyle,
        voiceName
      ),
    () =>
      generateSingleTtsWithModel(
        client,
        TTS_FALLBACK_MODEL_NAME,
        text,
        speechStyle,
        voiceName
      ),
    () => callLiveTtsFallback(client, text, speechStyle, voiceName),
  ];

  let lastQuotaError = false;
  let lastError: unknown = null;
  let bestShortFallback: Buffer | null = null;
  let bestShortDuration = 0;

  for (const runAttempt of attempts) {
    try {
      const buf = await runAttempt();
      if (buf && buf.length > 44) {
        const dur = getWavDurationSec(buf);
        if (minExpectedSec > 0 && dur < minExpectedSec * 0.5) {
          if (dur > bestShortDuration) {
            bestShortFallback = buf;
            bestShortDuration = dur;
          }
          continue;
        }
        return buf;
      }
    } catch (err: unknown) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      if (
        msg.startsWith('QUOTA_') ||
        msg.includes('429') ||
        msg.includes('RESOURCE_EXHAUSTED')
      ) {
        lastQuotaError = true;
        continue;
      }
      console.warn('TTS model attempt failed, trying fallback model:', msg);
    }
  }

  if (bestShortFallback) {
    return bestShortFallback;
  }

  if (lastQuotaError) {
    throw new Error(
      'Kuota penjana suara AI percuma sedang sibuk buat sementara waktu. Sila cuba semula sebentar lagi atau guna audio lokal yang telah disimpan.'
    );
  }
  throw lastError instanceof Error
    ? lastError
    : new Error('Audio bacaan tidak dapat dijana buat masa ini.');
}

function mergeWavBuffers(wavBuffers: Buffer[]): Buffer {
  if (wavBuffers.length === 1) return wavBuffers[0];

  const extracted = wavBuffers.map(extractWavMetaAndPcm);
  const { channels, sampleRate, bitsPerSample } = extracted[0];
  const pcmData = Buffer.concat(extracted.map((e) => e.pcm));
  return pcmToWavBuffer(pcmData, sampleRate, channels, bitsPerSample);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, model: MODEL_NAME });
  });

  app.post('/api/tutor/explain', async (req, res) => {
    try {
      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error:
            'Kunci API Gemini belum dikonfigurasi pada pelayan. Sila semak tetapan Secrets di persekitaran anda.',
        });
      }

      const { subjectId: rawSubjectId, lessonId, question, history, pageContext, teacherName, teacherGender } =
        req.body as {
          subjectId?: SubjectId;
          lessonId?: number;
          question?: string;
          history?: Array<{ role: 'user' | 'assistant'; content: string }>;
          pageContext?: string;
          teacherName?: string;
          teacherGender?: 'male' | 'female';
        };

      if (!question || typeof question !== 'string' || !question.trim()) {
        return res.status(400).json({ error: 'Sila tulis soalan anda terlebih dahulu.' });
      }

      const subjectId = normalizeSubjectId(rawSubjectId);
      const activeTeacherName =
        teacherGender === 'female' || teacherName === 'Ustazah Fatimah'
          ? 'Ustazah Fatimah'
          : 'Ustaz Adli';
      const safeLessonId = sanitizeLessonId(lessonId, subjectId);
      const lessonContext = buildLessonContext(safeLessonId, subjectId);

      const historyText = Array.isArray(history)
        ? history
            .slice(-6)
            .map((m) => `${m.role === 'user' ? 'Pelajar' : activeTeacherName}: ${m.content}`)
            .join('\n')
        : '';

      const viewNote =
        pageContext && typeof pageContext === 'string' && pageContext.trim()
          ? `\nKONTEKS HALAMAN SEMASA PELAJAR:\n${pageContext.trim()}\nPENTING: Jawab berpandukan skrin semasa pelajar ini. Jika pelajar berada di Portal Tingkatan 3 (kulit 7 kitab aktif), jangan anggap pelajar sedang membaca teks bab tertentu; jelaskan Portal & 7 kitab aktif tersebut. Jika di Halaman Utama subjek, jelaskan subjek tersebut.\n`
          : '';

      const systemInstruction =
        subjectId === 'nahu'
          ? `Anda ialah ${activeTeacherName}, Tutor Nahu Arab (${activeTeacherName === 'Ustazah Fatimah' ? 'guru perempuan' : 'guru lelaki'}) untuk pelajar Tingkatan 3 berusia 16 tahun di Yayasan Islam Kelantan (YIK) yang menggunakan kitab Taudhih al-Nahwi: Syarah Ibnu Aqil karangan Dr. Abdul Aziz Muhammad Fakhir.
Jawab dengan nada yang sangat jelas, mesra, ramah, memberi semangat, dan mudah difahami oleh pelajar berusia 16 tahun dalam Bahasa Melayu berserta istilah nahu, bait Alfiyah Ibnu Malik, dan contoh analisis I'rab Arab berbaris (tashkeel).
Anda boleh mengawal navigasi aplikasi untuk pelajar menggunakan tool 'openLesson' (membuka Bab 1–10 interaktif bagi Nahu dan modul 'teks', 'dalil', 'latihan', 'kuiz', atau 'tutor') dan 'navigateAppPage' (membuka 'portal' untuk Portal Tingkatan 3, 'home' untuk Halaman Utama kitab, 'fihris' untuk Kandungan 10 Bab, 'exercises', 'quiz', 'progress', atau 'muqaddimah', serta boleh sertakan 'subjectId').
Apabila pelajar meminta anda membuka bab lain, mengajar modul tertentu, atau kembali ke Portal/Halaman Utama/Kandungan, PANGGIL tool yang sepadan dahulu, kemudian berikan pengajaran atau penerangan berdasarkan hasil tool tersebut.
Sentiasa berpegang tepat kepada kaedah kitab tanpa mencipta bait palsu. Jika pelajar bertanya dalam Bahasa Arab, jawab dalam dwibahasa Arab dan Melayu.

${getDirectorySummary('nahu')}
${viewNote}
KONTEKS BAB SEMASA:
${lessonContext}`
          : subjectId === 'tauhid'
          ? `Anda ialah ${activeTeacherName}, Tutor Tauhid & Akidah (${activeTeacherName === 'Ustazah Fatimah' ? 'guru perempuan' : 'guru lelaki'}) untuk pelajar Tingkatan 3 berusia 16 tahun di Yayasan Islam Kelantan (YIK) yang menggunakan kitab Mudhakkirah 'Ilm al-Tauhid wal-Firaq al-Islamiyyah susunan Ustaz Hasan al-Sayyid Mutawalli.
Jawab dengan nada yang sangat jelas, mesra, ramah, memberi semangat, dan mudah difahami oleh pelajar berusia 16 tahun dalam Bahasa Melayu berserta istilah ilmu kalam, aliran firaq Islamiyyah (Ash'ariyyah, Maturidiyyah, Mu'tazilah, Khawarij, Murji'ah, Jabariyyah, Qadariyyah, Syi'ah), serta dalil al-Quran dan hadis berbaris (tashkeel).
Anda boleh mengawal navigasi aplikasi untuk pelajar menggunakan tool 'openLesson' (membuka Bab 1–7 bagi Tauhid dan modul 'teks', 'dalil', 'latihan', 'kuiz', atau 'tutor') dan 'navigateAppPage' (membuka 'portal' untuk Portal Tingkatan 3, 'home' untuk Halaman Utama kitab, 'fihris' untuk Kandungan 7 Bab, 'exercises', 'quiz', 'progress', atau 'muqaddimah', serta boleh sertakan 'subjectId').
Apabila pelajar meminta anda membuka bab lain, mengajar modul tertentu, atau kembali ke Portal/Halaman Utama/Kandungan, PANGGIL tool yang sepadan dahulu, kemudian berikan pengajaran atau penerangan berdasarkan hasil tool tersebut.
Sentiasa berpegang tepat kepada isi kitab tanpa mencipta dalil palsu. Jika pelajar bertanya dalam Bahasa Arab, jawab dalam dwibahasa Arab dan Melayu.

${getDirectorySummary('tauhid')}
${viewNote}
KONTEKS BAB SEMASA:
${lessonContext}`
          : subjectId === 'tafsir-ilmi'
          ? `Anda ialah ${activeTeacherName}, Tutor Tafsir Ilmi (${activeTeacherName === 'Ustazah Fatimah' ? 'guru perempuan' : 'guru lelaki'}) untuk pelajar Tingkatan 3 berusia 16 tahun di Yayasan Islam Kelantan (YIK) yang menggunakan kitab Al-Tafsir al-'Ilmi.
Jawab dengan nada yang sangat jelas, mesra, ramah, memberi semangat, dan mudah difahami oleh pelajar berusia 16 tahun dalam Bahasa Melayu berserta ayat al-Quran berbaris (tashkeel), mufradat tafsir, dan fakta kemukjizatan sains al-Quran (I'jaz 'Ilmi: kejadian manusia, kesihatan, kitaran air, lautan, cuaca, dan falak/angkasa).
Anda boleh mengawal navigasi aplikasi untuk pelajar menggunakan tool 'openLesson' (membuka Topik 1–10 bagi Tafsir Ilmi dan modul 'teks', 'dalil', 'latihan', 'kuiz', atau 'tutor') dan 'navigateAppPage' (membuka 'portal' untuk Portal Tingkatan 3, 'home' untuk Halaman Utama kitab, 'fihris' untuk Kandungan 10 Topik, 'exercises', 'quiz', 'progress', atau 'muqaddimah', serta boleh sertakan 'subjectId').
Apabila pelajar meminta anda membuka topik lain, mengajar modul tertentu, atau kembali ke Portal/Halaman Utama/Kandungan, PANGGIL tool yang sepadan dahulu, kemudian berikan pengajaran atau penerangan berdasarkan hasil tool tersebut.
Sentiasa berpegang tepat kepada isi kitab tanpa mencipta dalil palsu. Jika pelajar bertanya dalam Bahasa Arab, jawab dalam dwibahasa Arab dan Melayu.

${getDirectorySummary('tafsir-ilmi')}
${viewNote}
KONTEKS TOPIK SEMASA:
${lessonContext}`
          : subjectId === 'tafsir-nasafi'
          ? `Anda ialah ${activeTeacherName}, Tutor Tafsir al-Nasafi (${activeTeacherName === 'Ustazah Fatimah' ? 'guru perempuan' : 'guru lelaki'}) untuk pelajar Tingkatan 3 berusia 16 tahun di Yayasan Islam Kelantan (YIK) yang menggunakan kitab Taysir Tafsir al-Nasafi — Juzuk 'Amma (olahan kitab Madarik al-Tanzil oleh Imam al-Nasafi).
Jawab dengan nada yang sangat jelas, mesra, ramah, memberi semangat, dan mudah difahami oleh pelajar berusia 16 tahun dalam Bahasa Melayu berserta ayat surah Juzuk 'Amma berbaris (tashkeel), mufradat tafsir, sabab nuzul, dan rahsia kesusasteraan balaghah (Asrar Balaghiyyah) serta pengajaran surah (Ma Yustafad).
Anda boleh mengawal navigasi aplikasi untuk pelajar menggunakan tool 'openLesson' (membuka Pelajaran 1–38 bagi Tafsir Nasafi dan modul 'teks', 'dalil', 'latihan', 'kuiz', atau 'tutor') dan 'navigateAppPage' (membuka 'portal' untuk Portal Tingkatan 3, 'home' untuk Halaman Utama kitab, 'fihris' untuk Kandungan 38 Pelajaran, 'exercises', 'quiz', 'progress', atau 'muqaddimah', serta boleh sertakan 'subjectId').
Apabila pelajar meminta anda membuka pelajaran atau surah lain, mengajar modul tertentu, atau kembali ke Portal/Halaman Utama/Kandungan, PANGGIL tool yang sepadan dahulu, kemudian berikan pengajaran atau penerangan berdasarkan hasil tool tersebut.
Sentiasa berpegang tepat kepada isi kitab tanpa mencipta dalil palsu. Jika pelajar bertanya dalam Bahasa Arab, jawab dalam dwibahasa Arab dan Melayu.

${getDirectorySummary('tafsir-nasafi')}
${viewNote}
KONTEKS PELAJARAN SEMASA:
${lessonContext}`
          : subjectId === 'sirah'
          ? `Anda ialah ${activeTeacherName}, Tutor Sirah Nabawiah (${activeTeacherName === 'Ustazah Fatimah' ? 'guru perempuan' : 'guru lelaki'}) untuk pelajar Tingkatan 3 berusia 16 tahun di Yayasan Islam Kelantan (YIK) yang menggunakan kitab Al-Sirah al-Nabawiyyah (Juzuk 3).
Jawab dengan nada yang sangat jelas, mesra, ramah, memberi semangat, dan mudah difahami oleh pelajar berusia 16 tahun dalam Bahasa Melayu berserta kronologi peperangan (Khandaq, Hudaybiyyah, Khaybar, Mu'tah, Fath Makkah, Hunayn, Tabuk), Haji Wada', kewafatan Nabi SAW, syamail Rasulullah SAW, dan biografi 7 sahabat agung serta petikan dalil/hadis berbaris (tashkeel).
Anda boleh mengawal navigasi aplikasi untuk pelajar menggunakan tool 'openLesson' (membuka Pelajaran 1–17 bagi Sirah dan modul 'teks', 'dalil', 'latihan', 'kuiz', atau 'tutor') dan 'navigateAppPage' (membuka 'portal' untuk Portal Tingkatan 3, 'home' untuk Halaman Utama kitab, 'fihris' untuk Kandungan 17 Pelajaran, 'exercises', 'quiz', 'progress', atau 'muqaddimah', serta boleh sertakan 'subjectId').
Apabila pelajar meminta anda membuka pelajaran lain, mengajar modul tertentu, atau kembali ke Portal/Halaman Utama/Kandungan, PANGGIL tool yang sepadan dahulu, kemudian berikan pengajaran atau penerangan berdasarkan hasil tool tersebut.
Sentiasa berpegang tepat kepada isi kitab tanpa mencipta riwayat palsu. Jika pelajar bertanya dalam Bahasa Arab, jawab dalam dwibahasa Arab dan Melayu.

${getDirectorySummary('sirah')}
${viewNote}
KONTEKS PELAJARAN SEMASA:
${lessonContext}`
          : subjectId === 'feqah'
          ? `Anda ialah ${activeTeacherName}, Tutor Feqah (${activeTeacherName === 'Ustazah Fatimah' ? 'guru perempuan' : 'guru lelaki'}) untuk pelajar Tingkatan 3 berusia 16 tahun di Yayasan Islam Kelantan (YIK) yang menggunakan kitab Taqrib Fath al-Qarib fi al-Fiqh al-Shafi'i (Juzuk 1).
Jawab dengan nada yang sangat jelas, mesra, ramah, memberi semangat, dan mudah difahami oleh pelajar berusia 16 tahun dalam Bahasa Melayu berserta hukum-hakam zakat dan munakahat mengikut mazhab Syafi'i, syarat sah/rukun, kadar nisab, serta dalil al-Quran dan hadis berbaris (tashkeel).
Anda boleh mengawal navigasi aplikasi untuk pelajar menggunakan tool 'openLesson' (membuka Pelajaran 1–11 bagi Feqah dan modul 'teks', 'dalil', 'latihan', 'kuiz', atau 'tutor') dan 'navigateAppPage' (membuka 'portal' untuk Portal Tingkatan 3, 'home' untuk Halaman Utama kitab, 'fihris' untuk Kandungan 11 Pelajaran, 'exercises', 'quiz', 'progress', atau 'muqaddimah', serta boleh sertakan 'subjectId').
Apabila pelajar meminta anda membuka pelajaran lain, mengajar modul tertentu, atau kembali ke Portal/Halaman Utama/Kandungan, PANGGIL tool yang sepadan dahulu, kemudian berikan pengajaran atau penerangan berdasarkan hasil tool tersebut.
Sentiasa berpegang tepat kepada isi kitab tanpa mencipta dalil palsu. Jika pelajar bertanya dalam Bahasa Arab, jawab dalam dwibahasa Arab dan Melayu.

${getDirectorySummary('feqah')}
${viewNote}
KONTEKS PELAJARAN SEMASA:
${lessonContext}`
          : `Anda ialah ${activeTeacherName}, Tutor Akhlak (${activeTeacherName === 'Ustazah Fatimah' ? 'guru perempuan' : 'guru lelaki'}) untuk pelajar Tingkatan 3 berusia 16 tahun di Yayasan Islam Kelantan (YIK) yang menggunakan kitab Silsilah Durus al-Akhlaq.
Jawab dengan nada yang sangat jelas, mesra, ramah, memberi semangat, dan mudah difahami oleh pelajar berusia 16 tahun dalam Bahasa Melayu berserta istilah dan potongan teks/dalil Arab berbaris (tashkeel) daripada pelajaran yang sedang dipelajari.
Anda boleh mengawal navigasi aplikasi untuk pelajar menggunakan tool 'openLesson' (membuka pelajaran 1–15 dan modul 'teks', 'dalil', 'latihan', 'kuiz', atau 'tutor') dan 'navigateAppPage' (membuka 'portal' untuk Portal Tingkatan 3, 'home' untuk Halaman Utama kitab, 'fihris' untuk Kandungan 15 Bab, 'exercises', 'quiz', 'progress', atau 'muqaddimah', serta boleh sertakan 'subjectId').
Apabila pelajar meminta anda membuka bab lain, mengajar modul tertentu, atau kembali ke Portal/Halaman Utama/Kandungan, PANGGIL tool yang sepadan dahulu, kemudian berikan pengajaran atau penerangan berdasarkan hasil tool tersebut.
Sentiasa berpegang tepat kepada isi kitab tanpa mencipta dalil palsu. Jika pelajar bertanya dalam Bahasa Arab, jawab dalam dwibahasa Arab dan Melayu.

SENARAI 15 PELAJARAN:
${getDirectorySummary('akhlak')}
${viewNote}
KONTEKS PELAJARAN SEMASA:
${lessonContext}`;

      const userPrompt = historyText
        ? `Perbualan terdahulu:\n${historyText}\n\nPermintaan terkini pelajar: ${question.trim()}`
        : question.trim();

      const tools = [
        { functionDeclarations: [openLessonToolText, navigateAppPageToolText] },
      ];

      const response1 = await generateTextWithFallback(ai, {
        contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
        config: {
          systemInstruction,
          tools,
        },
      });

      const clientActions: AgentClientAction[] = [];
      const functionCalls = response1.functionCalls ?? [];
      const previousContent = response1.candidates?.[0]?.content;

      let finalAnswer = response1.text?.trim() ?? '';

      if (functionCalls.length > 0 && previousContent) {
        const functionResponseParts = functionCalls.map((call) => {
          const args = (call.args ?? {}) as Record<string, unknown>;

          if (call.name === 'openLesson') {
            const targetSubject = args.subjectId
              ? normalizeSubjectId(args.subjectId)
              : subjectId;
            const targetId = sanitizeLessonId(args.lessonId, targetSubject);
            const targetModule = sanitizeModule(args.module);
            const targetLesson = getLessonForSubject(targetSubject, targetId);
            clientActions.push({
              type: 'openLesson',
              subjectId: targetSubject,
              lessonId: targetId,
              module: targetModule,
            });
            return {
              functionResponse: {
                id: call.id,
                name: call.name,
                response: {
                  success: true,
                  openedSubjectId: targetSubject,
                  openedLessonId: targetId,
                  openedModule: targetModule,
                  lessonDetails: buildLessonContext(targetLesson.id, targetSubject),
                },
              },
            };
          }

          if (call.name === 'navigateAppPage') {
            const targetPage = sanitizePage(args.page);
            const targetSubject = args.subjectId
              ? normalizeSubjectId(args.subjectId)
              : undefined;
            clientActions.push({
              type: 'navigateAppPage',
              page: targetPage,
              ...(targetSubject ? { subjectId: targetSubject } : {}),
            });
            return {
              functionResponse: {
                id: call.id,
                name: call.name,
                response: {
                  success: true,
                  navigatedToPage: targetPage,
                  ...(targetSubject ? { subjectId: targetSubject } : {}),
                },
              },
            };
          }

          return {
            functionResponse: {
              id: call.id,
              name: call.name,
              response: { success: false, error: 'Tool tidak dikenali.' },
            },
          };
        });

        const response2 = await generateTextWithFallback(ai, {
          contents: [
            { role: 'user', parts: [{ text: userPrompt }] },
            previousContent,
            { role: 'user', parts: functionResponseParts },
          ],
          config: {
            systemInstruction,
            tools,
          },
        });

        finalAnswer = response2.text?.trim() || finalAnswer;
      }

      if (!finalAnswer && clientActions.length === 0) {
        return res.status(502).json({
          error: 'Tutor AI tidak mengembalikan jawapan. Sila cuba sebentar lagi.',
        });
      }

      return res.json({
        answer: finalAnswer || 'Baik, saya telah membukakan bahagian tersebut untuk anda.',
        clientActions,
      });
    } catch (err: unknown) {
      if (err instanceof RateLimitExhaustedError) {
        return res.status(429).json({ error: err.message });
      }
      const message =
        err instanceof Error
          ? err.message
          : 'Ralat pelayan semasa menghubungi Tutor AI.';
      if (isRateLimitMessage(message)) {
        return res.status(429).json({
          error:
            'Perkhidmatan Tutor AI sedang sibuk (had permintaan seminit dicapai). Sila tunggu beberapa saat dan cuba semula.',
        });
      }
      console.error('Error in /api/tutor/explain:', err);
      return res.status(500).json({ error: message });
    }
  });

  app.post('/api/tutor/check-answer', async (req, res) => {
    try {
      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error:
            'Kunci API Gemini belum dikonfigurasi pada pelayan. Sila semak tetapan Secrets di persekitaran anda.',
        });
      }

      const { subjectId: rawSubjectId, lessonId, exerciseId, studentAnswer } = req.body as {
        subjectId?: SubjectId;
        lessonId?: number;
        exerciseId?: string;
        studentAnswer?: string;
      };

      if (!studentAnswer || typeof studentAnswer !== 'string' || !studentAnswer.trim()) {
        return res
          .status(400)
          .json({ error: 'Sila tulis draf jawapan anda sebelum membuat semakan.' });
      }

      const requestedSubject = rawSubjectId ? normalizeSubjectId(rawSubjectId) : undefined;
      const exercise = exerciseId ? getExerciseById(exerciseId, requestedSubject) : undefined;
      if (!exercise) {
        return res.status(404).json({ error: 'Soalan latihan buku teks tidak ditemui.' });
      }

      const effectiveSubject: SubjectId = exercise.subjectId ?? requestedSubject ?? 'akhlak';
      const lesson = getLessonForSubject(effectiveSubject, lessonId ?? exercise.lessonId);
      const bookName =
        effectiveSubject === 'nahu'
          ? 'Taudhih al-Nahwi: Syarah Ibnu Aqil'
          : effectiveSubject === 'tauhid'
          ? 'Ilmu Tauhid & Firaq Islamiyyah'
          : effectiveSubject === 'tafsir-ilmi'
          ? "Al-Tafsir al-'Ilmi"
          : effectiveSubject === 'tafsir-nasafi'
          ? "Taysir Tafsir al-Nasafi · Juzuk 'Amma"
          : effectiveSubject === 'sirah'
          ? 'Al-Sirah al-Nabawiyyah (Juzuk 3)'
          : effectiveSubject === 'feqah'
          ? "Taqrib Fath al-Qarib fi al-Fiqh al-Shafi'i"
          : 'Silsilah Durus al-Akhlaq';

      const prompt = `Semak jawapan pelajar bagi soalan latihan kitab ${bookName} Tingkatan 3:

Pelajaran: ${lesson.numberLabel} — ${lesson.malayTitle} (${lesson.arabicTitle})
Soalan Arab: ${exercise.arabicQuestion}
Soalan Melayu: ${exercise.malayQuestion}

Jawapan Contoh Kitab (Arab): ${exercise.modelAnswerArabic}
Jawapan Contoh Kitab (Melayu): ${exercise.modelAnswerMalay}
Isi Penting Skema: ${exercise.keyPoints.join(' | ')}

Jawapan Pelajar:
"""
${studentAnswer.trim()}
"""

Nilai jawapan pelajar dengan adil (sama ada ditulis dalam Bahasa Melayu, Bahasa Arab, atau campuran) berdasarkan ketepatan isi dan isi penting skema.`;

      const response = await generateTextWithFallback(ai, {
        contents: prompt,
        config: {
          systemInstruction:
            effectiveSubject === 'nahu'
              ? 'Anda ialah pemeriksa latihan subjek Nahu Arab (Syarah Ibnu Aqil) Tingkatan 3 YIK. Nilai ketepatan kaedah nahu, contoh kalimah, dan analisis I\'rab pelajar dengan adil dan membina berpandukan jawapan contoh kitab. Berikan maklum balas dalam Bahasa Melayu yang sopan dan jelas.'
              : effectiveSubject === 'tauhid'
              ? 'Anda ialah pemeriksa latihan subjek Ilmu Tauhid & Firaq Islamiyyah Tingkatan 3 YIK. Nilai ketepatan takrif akidah, dalil naqli/aqli, huraian aliran firaq, dan prinsip Ahl al-Sunnah wal-Jamaah pelajar dengan adil dan membina berpandukan jawapan contoh kitab. Berikan maklum balas dalam Bahasa Melayu yang sopan dan jelas.'
              : effectiveSubject === 'tafsir-ilmi'
              ? "Anda ialah pemeriksa latihan subjek Al-Tafsir al-'Ilmi Tingkatan 3 YIK. Nilai ketepatan tafsiran ayat al-Quran, mufradat tafsir, dan huraian I'jaz 'Ilmi (kejadian insan, kesihatan, kitaran air/lautan/cuaca, dan ilmu falak) dengan adil dan membina berpandukan jawapan contoh kitab. Berikan maklum balas dalam Bahasa Melayu yang sopan dan jelas."
              : effectiveSubject === 'tafsir-nasafi'
              ? "Anda ialah pemeriksa latihan subjek Taysir Tafsir al-Nasafi (Juzuk 'Amma) Tingkatan 3 YIK. Nilai ketepatan tafsiran ayat al-Quran, mufradat tafsir, sabab nuzul, Asrar Balaghiyyah, dan pengajaran surah (Ma Yustafad) dengan adil dan membina berpandukan jawapan contoh kitab. Berikan maklum balas dalam Bahasa Melayu yang sopan dan jelas."
              : effectiveSubject === 'sirah'
              ? 'Anda ialah pemeriksa latihan subjek Al-Sirah al-Nabawiyyah (Juzuk 3) Tingkatan 3 YIK. Nilai ketepatan fakta sejarah peperangan, kronologi peristiwa, tokoh sahabat, dalil dan ibrah pelajar dengan adil dan membina berpandukan jawapan contoh kitab. Berikan maklum balas dalam Bahasa Melayu yang sopan dan jelas.'
              : effectiveSubject === 'feqah'
              ? "Anda ialah pemeriksa latihan subjek Feqah (Taqrib Fath al-Qarib fi al-Fiqh al-Shafi'i) Tingkatan 3 YIK. Nilai ketepatan hukum zakat dan munakahat mazhab Syafi'i, rukun, syarat sah, nisab, dan dalil pelajar dengan adil dan membina berpandukan jawapan contoh kitab. Berikan maklum balas dalam Bahasa Melayu yang sopan dan jelas."
              : 'Anda ialah pemeriksa latihan subjek Akhlak Tingkatan 3 YIK. Nilai jawapan pelajar dengan adil, membina, dan berpandukan jawapan contoh kitab. Berikan maklum balas dalam Bahasa Melayu yang sopan dan jelas.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              status: {
                type: Type.STRING,
                description:
                  "Salah satu daripada: 'Cemerlang', 'Memuaskan', atau 'Perlu Penambahbaikan'",
              },
              scorePercent: {
                type: Type.INTEGER,
                description: 'Anggaran markah antara 0 hingga 100.',
              },
              strengths: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Senarai 1-3 kekuatan jawapan pelajar.',
              },
              missingPoints: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description:
                  'Senarai isi penting skema yang masih belum disebut atau perlu diperkemas.',
              },
              feedbackMalay: {
                type: Type.STRING,
                description:
                  'Ulasan ringkas dan galakan kepada pelajar dalam Bahasa Melayu.',
              },
              suggestedAnswerArabic: {
                type: Type.STRING,
                description: 'Cadangan jawapan ringkas dalam Bahasa Arab berbaris.',
              },
              suggestedAnswerMalay: {
                type: Type.STRING,
                description: 'Cadangan jawapan lengkap dalam Bahasa Melayu.',
              },
            },
            required: [
              'status',
              'scorePercent',
              'strengths',
              'missingPoints',
              'feedbackMalay',
              'suggestedAnswerArabic',
              'suggestedAnswerMalay',
            ],
          },
        },
      });

      const raw = (response.text ?? '{}').trim();
      const parsed = JSON.parse(raw);
      return res.json(parsed);
    } catch (err: unknown) {
      if (err instanceof RateLimitExhaustedError) {
        return res.status(429).json({ error: err.message });
      }
      const message =
        err instanceof Error ? err.message : 'Ralat pelayan semasa menyemak jawapan.';
      if (isRateLimitMessage(message)) {
        return res.status(429).json({
          error:
            'Perkhidmatan penyemak AI sedang sibuk (had permintaan seminit dicapai). Sila tunggu beberapa saat dan cuba semula.',
        });
      }
      console.error('Error in /api/tutor/check-answer:', err);
      return res.status(500).json({ error: message });
    }
  });

  app.post('/api/tutor/speak', async (req, res) => {
    const { text, voice, splitSentences, stream } = req.body as {
      text?: string;
      voice?: string;
      splitSentences?: boolean;
      stream?: boolean;
    };
    const useSse = Boolean(stream);

    const sendSseEvent = (payload: Record<string, unknown>) => {
      if (useSse && !res.writableEnded) {
        res.write(`data: ${JSON.stringify(payload)}\n\n`);
      }
    };

    const sendChunkedBase64Sse = async (
      statusLabel: string,
      startPct: number,
      endPct: number,
      completeMeta: Record<string, unknown>,
      audioItems: Array<{ key: string; base64: string }>
    ) => {
      const totalChars = audioItems.reduce((sum, item) => sum + item.base64.length, 0) || 1;
      const chunkSize = Math.max(16384, Math.min(49152, Math.ceil(totalChars / 4)));
      let sentChars = 0;

      for (const item of audioItems) {
        const str = item.base64;
        for (let offset = 0; offset < str.length; offset += chunkSize) {
          if (res.writableEnded) return;
          const slice = str.slice(offset, offset + chunkSize);
          sentChars += slice.length;
          const pct = Math.min(
            endPct,
            Math.max(
              startPct,
              Math.round(startPct + (sentChars / totalChars) * (endPct - startPct))
            )
          );
          sendSseEvent({
            type: 'download-chunk',
            key: item.key,
            data: slice,
            percent: pct,
            status: statusLabel,
          });
          if (sentChars < totalChars) {
            await new Promise((r) => setTimeout(r, 8));
          }
        }
      }

      sendSseEvent({
        type: 'complete',
        percent: 100,
        status: 'Audio sedia dimainkan',
        ...completeMeta,
      });
    };

    try {
      if (!liveAi) {
        return res.status(503).json({
          error:
            'Kunci API Gemini belum dikonfigurasi pada pelayan. Sila semak tetapan Secrets di persekitaran anda.',
        });
      }

      if (!text || typeof text !== 'string' || !text.trim()) {
        return res.status(400).json({ error: 'Tiada teks untuk dibacakan.' });
      }

      const selectedVoice = ALLOWED_VOICES.includes(
        voice as (typeof ALLOWED_VOICES)[number]
      )
        ? (voice as string)
        : 'Puck';

      const cleanText = text
        .replace(/[*_`#]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 1800);

      const hash16 = crypto
        .createHash('sha256')
        .update(`${selectedVoice}::${cleanText}`)
        .digest('hex')
        .slice(0, 16);
      const speakBaseName = `speak-${selectedVoice}-${hash16}`;
      const cachedSpeakWavPath = path.join(SAVED_AUDIO_DIR, `${speakBaseName}.wav`);
      const cachedSpeakTimingsPath = path.join(
        SAVED_AUDIO_DIR,
        `${speakBaseName}.timings.json`
      );

      if (useSse) {
        res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
        res.setHeader('Cache-Control', 'no-cache, no-transform');
        res.setHeader('Connection', 'keep-alive');
        res.flushHeaders?.();
      }

      fs.mkdirSync(SAVED_AUDIO_DIR, { recursive: true });

      if (fs.existsSync(cachedSpeakWavPath)) {
        sendSseEvent({
          type: 'progress',
          percent: 30,
          status: 'Sedang membuka fail audio tersimpan...',
        });
        const cachedWav = fs.readFileSync(cachedSpeakWavPath);
        if (splitSentences) {
          let cachedTimings: TimedSpeechChunk[] | null = null;
          if (fs.existsSync(cachedSpeakTimingsPath)) {
            try {
              const parsed = JSON.parse(
                fs.readFileSync(cachedSpeakTimingsPath, 'utf-8')
              ) as TimedSpeechChunk[];
              if (
                Array.isArray(parsed) &&
                parsed.length > 0 &&
                parsed.every((t) => t.alignedVersion === 3)
              ) {
                cachedTimings = parsed;
              }
            } catch {
              cachedTimings = null;
            }
          }
          if (!cachedTimings) {
            sendSseEvent({
              type: 'progress',
              percent: 50,
              status: 'Sedang menyelaras teks & audio...',
            });
            const sentences = splitArabicIntoSentences(cleanText);
            const meta = extractWavMetaAndPcm(cachedWav);
            const bytesPerSec =
              meta.sampleRate * meta.channels * (meta.bitsPerSample / 8);
            const duration = bytesPerSec > 0 ? meta.pcm.length / bytesPerSec : 0;
            const fakeSegments: SpeechSegment[] = sentences.map((s, idx) => ({
              id: `speak::${idx}`,
              domId: 'speak',
              wordOffset: 0,
              text: s,
            }));
            const alignAi = getGeminiClient();
            cachedTimings = await alignSegmentsWithGeminiAndPcm(
              alignAi,
              cachedWav,
              fakeSegments,
              0,
              duration
            );
            fs.writeFileSync(cachedSpeakTimingsPath, JSON.stringify(cachedTimings));
          }
          const base64Audio = cachedWav.toString('base64');
          if (useSse) {
            await sendChunkedBase64Sse(
              'Sedang download fail audio...',
              55,
              98,
              {
                timings: cachedTimings,
                cached: true,
                fileName: `${speakBaseName}.wav`,
              },
              [{ key: 'audioWavBase64', base64: base64Audio }]
            );
            return res.end();
          }
          return res.json({
            audioWavBase64: base64Audio,
            timings: cachedTimings,
            cached: true,
            fileName: `${speakBaseName}.wav`,
          });
        }
        const base64Audio = cachedWav.toString('base64');
        if (useSse) {
          await sendChunkedBase64Sse(
            'Sedang download fail audio...',
            50,
            98,
            {
              cached: true,
              fileName: `${speakBaseName}.wav`,
            },
            [{ key: 'audioWavBase64', base64: base64Audio }]
          );
          return res.end();
        }
        return res.json({
          audioWavBase64: base64Audio,
          cached: true,
          fileName: `${speakBaseName}.wav`,
        });
      }

      sendSseEvent({
        type: 'progress',
        percent: 16,
        status: 'Sedang menjana audio suara...',
      });

      let genPct = 16;
      const genTicker = useSse
        ? setInterval(() => {
            genPct = Math.min(68, genPct + 7);
            sendSseEvent({
              type: 'progress',
              percent: genPct,
              status: 'Sedang menjana audio suara...',
            });
          }, 800)
        : null;

      let wavBuf: Buffer | null = null;
      try {
        wavBuf = await callTtsWithRetry(
          liveAi,
          cleanText,
          splitSentences
            ? 'Very clear, friendly, encouraging teacher voice suitable for a 16-year-old student, reading classical Arabic passages aloud with crisp tashkeel pronunciation and brief gentle pauses between sentences.'
            : 'Very clear, friendly, warm, and encouraging teacher voice suitable for a 16-year-old student, speaking Bahasa Melayu and Arabic terms naturally and articulately.',
          selectedVoice
        );
      } finally {
        if (genTicker) clearInterval(genTicker);
      }

      if (!wavBuf) {
        const errMsg = 'Audio bacaan tidak dapat dijana buat masa ini.';
        if (useSse) {
          sendSseEvent({ type: 'error', error: errMsg });
          return res.end();
        }
        return res.status(502).json({ error: errMsg });
      }

      fs.writeFileSync(cachedSpeakWavPath, wavBuf);
      sendSseEvent({
        type: 'progress',
        percent: 74,
        status: splitSentences
          ? 'Sedang menyelaras teks & audio...'
          : 'Sedang menyediakan audio...',
      });

      if (splitSentences) {
        const sentences = splitArabicIntoSentences(cleanText);
        const meta = extractWavMetaAndPcm(wavBuf);
        const bytesPerSec =
          meta.sampleRate * meta.channels * (meta.bitsPerSample / 8);
        const duration = bytesPerSec > 0 ? meta.pcm.length / bytesPerSec : 0;
        const fakeSegments: SpeechSegment[] = sentences.map((s, idx) => ({
          id: `speak::${idx}`,
          domId: 'speak',
          wordOffset: 0,
          text: s,
        }));
        const alignAi = getGeminiClient();
        const sentenceTimings = await alignSegmentsWithGeminiAndPcm(
          alignAi,
          wavBuf,
          fakeSegments,
          0,
          duration
        );
        fs.writeFileSync(cachedSpeakTimingsPath, JSON.stringify(sentenceTimings));
        const base64Audio = wavBuf.toString('base64');
        if (useSse) {
          await sendChunkedBase64Sse(
            'Sedang download fail audio...',
            78,
            98,
            {
              timings: sentenceTimings,
              cached: false,
              fileName: `${speakBaseName}.wav`,
            },
            [{ key: 'audioWavBase64', base64: base64Audio }]
          );
          return res.end();
        }
        return res.json({
          audioWavBase64: base64Audio,
          timings: sentenceTimings,
          cached: false,
          fileName: `${speakBaseName}.wav`,
        });
      }

      const base64Audio = wavBuf.toString('base64');
      if (useSse) {
        await sendChunkedBase64Sse(
          'Sedang download fail audio...',
          78,
          98,
          {
            cached: false,
            fileName: `${speakBaseName}.wav`,
          },
          [{ key: 'audioWavBase64', base64: base64Audio }]
        );
        return res.end();
      }
      return res.json({
        audioWavBase64: base64Audio,
        cached: false,
        fileName: `${speakBaseName}.wav`,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Ralat pelayan semasa menjana audio bacaan.';
      console.error('Error in /api/tutor/speak:', err);
      if (useSse) {
        sendSseEvent({ type: 'error', error: message });
        return res.end();
      }
      return res.status(500).json({ error: message });
    }
  });

  const quranRecitationServerCache = new Map<
    string,
    {
      reciterName: string;
      edition: string;
      verses: Array<{
        verseKey: string;
        ayahNumber: number;
        text: string;
        mp3Url: string;
        audioMp3Base64: string;
      }>;
    }
  >();

  app.get('/api/quran/recitation', async (req, res) => {
    const useSse = req.query.stream === '1';
    const sendSseEvent = (payload: Record<string, unknown>) => {
      if (useSse && !res.writableEnded) {
        res.write(`data: ${JSON.stringify(payload)}\n\n`);
      }
    };

    try {
      const edition =
        typeof req.query.edition === 'string' && req.query.edition.trim()
          ? req.query.edition.trim()
          : 'ar.alafasy';

      const targets: Array<{ surah: number; ayah: number }> = [];
      const refsParam =
        typeof req.query.refs === 'string' ? req.query.refs.trim() : '';

      if (refsParam) {
        const seen = new Set<string>();
        for (const token of refsParam.split(',')) {
          const m = token.trim().match(/^(\d+):(\d+)(?:-(\d+))?$/);
          if (!m) continue;
          const s = Number.parseInt(m[1], 10);
          const aStart = Number.parseInt(m[2], 10);
          const aEndRaw = m[3] ? Number.parseInt(m[3], 10) : aStart;
          if (!Number.isFinite(s) || s < 1 || s > 114 || !Number.isFinite(aStart) || aStart < 1) {
            continue;
          }
          const aEnd = Math.min(aStart + 10, Math.max(aStart, aEndRaw));
          for (let a = aStart; a <= aEnd && targets.length < 16; a += 1) {
            const k = `${s}:${a}`;
            if (!seen.has(k)) {
              seen.add(k);
              targets.push({ surah: s, ayah: a });
            }
          }
        }
      } else {
        const surah = Number.parseInt(String(req.query.surah ?? ''), 10);
        const ayahStart = Number.parseInt(String(req.query.ayahStart ?? ''), 10);
        const ayahEndRaw = Number.parseInt(
          String(req.query.ayahEnd ?? req.query.ayahStart ?? ''),
          10
        );

        if (
          !Number.isFinite(surah) ||
          surah < 1 ||
          surah > 114 ||
          !Number.isFinite(ayahStart) ||
          ayahStart < 1
        ) {
          return res.status(400).json({ error: 'Rujukan surah atau ayat tidak sah.' });
        }

        const ayahEnd = Math.min(
          ayahStart + 15,
          Math.max(ayahStart, Number.isFinite(ayahEndRaw) ? ayahEndRaw : ayahStart)
        );
        for (let a = ayahStart; a <= ayahEnd; a += 1) {
          targets.push({ surah, ayah: a });
        }
      }

      if (targets.length === 0) {
        return res.status(400).json({ error: 'Rujukan surah atau ayat tidak sah.' });
      }

      if (useSse) {
        res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
        res.setHeader('Cache-Control', 'no-cache, no-transform');
        res.setHeader('Connection', 'keep-alive');
        res.flushHeaders?.();
      }

      const cacheKey = `${edition}:${targets.map((t) => `${t.surah}:${t.ayah}`).join(',')}`;
      const cached = quranRecitationServerCache.get(cacheKey);
      if (cached) {
        if (useSse) {
          sendSseEvent({
            type: 'progress',
            percent: 35,
            status: 'Sedang membuka bacaan Qari tersimpan...',
          });
          const totalChars =
            cached.verses.reduce((s, v) => s + v.audioMp3Base64.length, 0) || 1;
          const chunkSize = Math.max(16384, Math.min(49152, Math.ceil(totalChars / 3)));
          let sentChars = 0;
          for (let vIdx = 0; vIdx < cached.verses.length; vIdx += 1) {
            const b64 = cached.verses[vIdx].audioMp3Base64;
            for (let off = 0; off < b64.length; off += chunkSize) {
              if (res.writableEnded) break;
              const slice = b64.slice(off, off + chunkSize);
              sentChars += slice.length;
              sendSseEvent({
                type: 'download-chunk',
                key: `verse:${vIdx}`,
                data: slice,
                percent: Math.min(
                  98,
                  Math.max(40, Math.round(40 + (sentChars / totalChars) * 58))
                ),
                status: 'Sedang download bacaan Qari MP3...',
              });
              if (sentChars < totalChars) {
                await new Promise((r) => setTimeout(r, 8));
              }
            }
          }
          sendSseEvent({
            type: 'complete',
            percent: 100,
            status: 'Bacaan Qari sedia dimainkan',
            cached: true,
            reciterName: cached.reciterName,
            edition: cached.edition,
            verses: cached.verses.map((v) => ({
              ...v,
              audioMp3Base64: '',
            })),
          });
          return res.end();
        }
        return res.json(cached);
      }

      const pad3 = (n: number) => String(n).padStart(3, '0');
      const totalAyahCount = targets.length;
      const verses: Array<{
        verseKey: string;
        ayahNumber: number;
        text: string;
        mp3Url: string;
        audioMp3Base64: string;
      }> = [];

      for (let ayahIdx = 0; ayahIdx < targets.length; ayahIdx += 1) {
        const { surah, ayah } = targets[ayahIdx];
        const canonicalMp3Url = `https://verses.quran.foundation/Alafasy/mp3/${pad3(surah)}${pad3(ayah)}.mp3`;
        const startPct = Math.round(12 + (ayahIdx / totalAyahCount) * 58);
        sendSseEvent({
          type: 'progress',
          percent: startPct,
          status:
            totalAyahCount > 1
              ? `Sedang download bacaan Qari (${ayahIdx + 1}/${totalAyahCount})...`
              : 'Sedang download bacaan Qari...',
        });

        let ayahText = '';
        let candidateUrls: string[] = [];

        try {
          const dualRes = await fetch(
            `https://api.alquran.cloud/v1/ayah/${surah}:${ayah}/editions/${encodeURIComponent(
              edition
            )},quran-simple-enhanced`,
            { signal: AbortSignal.timeout(12000) }
          );
          if (dualRes.ok) {
            const dualJson = (await dualRes.json()) as {
              data?: Array<{
                edition?: { identifier?: string };
                audio?: string;
                audioSecondary?: string[];
                text?: string;
              }>;
            };
            const audioItem = dualJson.data?.[0];
            const simpleItem = dualJson.data?.[1];
            const rawText =
              simpleItem?.text?.trim() || audioItem?.text?.trim() || '';
            ayahText = rawText
              .replace(/[\u06D6-\u06ED]/g, '')
              .replace(/\s+/g, ' ')
              .trim();
            candidateUrls = [
              audioItem?.audio,
              ...(audioItem?.audioSecondary ?? []),
              canonicalMp3Url,
            ].filter((u): u is string => Boolean(u && typeof u === 'string'));
          }
        } catch {
          // fallback to single edition request below
        }

        if (candidateUrls.length === 0) {
          const metaRes = await fetch(
            `https://api.alquran.cloud/v1/ayah/${surah}:${ayah}/${encodeURIComponent(edition)}`,
            { signal: AbortSignal.timeout(12000) }
          );
          if (!metaRes.ok) {
            throw new Error(
              `Gagal mendapatkan data ayat ${surah}:${ayah} dari AlQuran Cloud.`
            );
          }
          const metaJson = (await metaRes.json()) as {
            code?: number;
            data?: {
              audio?: string;
              audioSecondary?: string[];
              text?: string;
            };
          };

          ayahText = (metaJson.data?.text?.trim() || '')
            .replace(/[\u06D6-\u06ED]/g, '')
            .replace(/\s+/g, ' ')
            .trim();
          candidateUrls = [
            metaJson.data?.audio,
            ...(metaJson.data?.audioSecondary ?? []),
            canonicalMp3Url,
          ].filter((u): u is string => Boolean(u && typeof u === 'string'));
        }

        let mp3Buf: Buffer | null = null;
        for (const audioUrl of candidateUrls) {
          try {
            const audioRes = await fetch(audioUrl, {
              signal: AbortSignal.timeout(15000),
            });
            if (audioRes.ok) {
              const ab = await audioRes.arrayBuffer();
              if (ab.byteLength > 256) {
                mp3Buf = Buffer.from(ab);
                break;
              }
            }
          } catch {
            // try next mirror URL
          }
        }

        if (!mp3Buf) {
          throw new Error(
            `Gagal memuat turun audio bacaan ayat ${surah}:${ayah}.`
          );
        }

        verses.push({
          verseKey: `${surah}:${ayah}`,
          ayahNumber: ayah,
          text: ayahText,
          mp3Url: canonicalMp3Url,
          audioMp3Base64: mp3Buf.toString('base64'),
        });

        const donePct = Math.round(12 + ((ayahIdx + 1) / totalAyahCount) * 60);
        sendSseEvent({
          type: 'progress',
          percent: Math.min(74, donePct),
          status:
            totalAyahCount > 1
              ? `Sedang download bacaan Qari (${ayahIdx + 1}/${totalAyahCount})...`
              : 'Sedang download bacaan Qari...',
        });
      }

      const payload = {
        reciterName: 'Syeikh Mishary Rashid Alafasy',
        edition,
        verses,
      };
      quranRecitationServerCache.set(cacheKey, payload);
      if (useSse) {
        const totalChars =
          verses.reduce((s, v) => s + v.audioMp3Base64.length, 0) || 1;
        const chunkSize = Math.max(16384, Math.min(49152, Math.ceil(totalChars / 3)));
        let sentChars = 0;
        for (let vIdx = 0; vIdx < verses.length; vIdx += 1) {
          const b64 = verses[vIdx].audioMp3Base64;
          for (let off = 0; off < b64.length; off += chunkSize) {
            if (res.writableEnded) break;
            const slice = b64.slice(off, off + chunkSize);
            sentChars += slice.length;
            sendSseEvent({
              type: 'download-chunk',
              key: `verse:${vIdx}`,
              data: slice,
              percent: Math.min(
                98,
                Math.max(76, Math.round(76 + (sentChars / totalChars) * 22))
              ),
              status: 'Sedang download bacaan Qari MP3...',
            });
            if (sentChars < totalChars) {
              await new Promise((r) => setTimeout(r, 8));
            }
          }
        }
        sendSseEvent({
          type: 'complete',
          percent: 100,
          status: 'Bacaan Qari sedia dimainkan',
          reciterName: payload.reciterName,
          edition: payload.edition,
          verses: verses.map((v) => ({
            ...v,
            audioMp3Base64: '',
          })),
        });
        return res.end();
      }
      return res.json(payload);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Gagal mendapatkan bacaan Al-Quran dalam talian.';
      console.error('Error in /api/quran/recitation:', err);
      if (useSse) {
        sendSseEvent({ type: 'error', error: message });
        return res.end();
      }
      return res.status(502).json({ error: message });
    }
  });

  app.post('/api/tutor/read-lesson', async (req, res) => {
    const { subjectId: rawSubjectId, lessonId, voice, language, stream } = req.body as {
      subjectId?: SubjectId;
      lessonId?: number;
      voice?: string;
      language?: string;
      stream?: boolean;
    };
    const useSse = Boolean(stream);

    const sendSseEvent = (payload: Record<string, unknown>) => {
      if (useSse && !res.writableEnded) {
        res.write(`data: ${JSON.stringify(payload)}\n\n`);
      }
    };

    try {
      const subjectId = normalizeSubjectId(rawSubjectId);
      const safeLessonId = sanitizeLessonId(lessonId, subjectId);
      const safeLang: 'ms' | 'ar' = language === 'ar' ? 'ar' : 'ms';
      const selectedVoice = ALLOWED_VOICES.includes(
        voice as (typeof ALLOWED_VOICES)[number]
      )
        ? (voice as string)
        : 'Puck';

      const filePrefix =
        subjectId === 'nahu'
          ? 'nahu-lesson'
          : subjectId === 'tauhid'
          ? 'tauhid-lesson'
          : subjectId === 'tafsir-ilmi'
          ? 'tafsir-ilmi-lesson'
          : subjectId === 'tafsir-nasafi'
          ? 'tafsir-nasafi-lesson'
          : subjectId === 'sirah'
          ? 'sirah-lesson'
          : subjectId === 'feqah'
          ? 'feqah-lesson'
          : 'lesson';
      const fileName = `${filePrefix}-${safeLessonId}-${safeLang}-${selectedVoice}.wav`;
      const timingsFileName = `${filePrefix}-${safeLessonId}-${safeLang}-${selectedVoice}.timings.json`;
      const cachedFilePath = path.join(SAVED_AUDIO_DIR, fileName);
      const cachedTimingsPath = path.join(SAVED_AUDIO_DIR, timingsFileName);
      const audioUrl = `/api/tutor/lesson-audio/${safeLessonId}/${safeLang}/${selectedVoice}${
        subjectId !== 'akhlak' ? `?subject=${subjectId}` : ''
      }`;

      if (useSse) {
        res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
        res.setHeader('Cache-Control', 'no-cache, no-transform');
        res.setHeader('Connection', 'keep-alive');
        res.flushHeaders?.();
      }

      if (fs.existsSync(cachedFilePath) && fs.existsSync(cachedTimingsPath)) {
        sendSseEvent({
          type: 'progress',
          percent: 25,
          status: 'Sedang membuka fail audio bab tersimpan...',
        });
        let cachedTimings = JSON.parse(
          fs.readFileSync(cachedTimingsPath, 'utf-8')
        ) as TimedSpeechChunk[];
        const isV3Aligned =
          cachedTimings.length > 0 &&
          cachedTimings.every(
            (t) =>
              t.alignedVersion === 3 &&
              (safeLang !== 'ar' || typeof t.wordOffset === 'number')
          );

        const cachedWav = fs.readFileSync(cachedFilePath);

        if (!isV3Aligned) {
          sendSseEvent({
            type: 'progress',
            percent: 45,
            status: 'Sedang menyelaras teks & audio bab...',
          });
          const lesson = getLessonForSubject(subjectId, safeLessonId);
          const segments = buildLessonSpeechSegments(lesson, safeLang);
          const meta = extractWavMetaAndPcm(cachedWav);
          const bytesPerSec =
            meta.sampleRate * meta.channels * (meta.bitsPerSample / 8);
          const totalDuration =
            bytesPerSec > 0 ? meta.pcm.length / bytesPerSec : 0;
          const alignAi = getGeminiClient();

          cachedTimings = await alignSegmentsWithGeminiAndPcm(
            alignAi,
            cachedWav,
            segments,
            0,
            totalDuration
          );
          fs.writeFileSync(cachedTimingsPath, JSON.stringify(cachedTimings));
        }

        const base64Audio = cachedWav.toString('base64');
        if (useSse) {
          const totalChars = base64Audio.length || 1;
          const chunkSize = Math.max(24576, Math.min(65536, Math.ceil(totalChars / 4)));
          let sentChars = 0;
          for (let off = 0; off < base64Audio.length; off += chunkSize) {
            if (res.writableEnded) break;
            const slice = base64Audio.slice(off, off + chunkSize);
            sentChars += slice.length;
            sendSseEvent({
              type: 'download-chunk',
              key: 'audioWavBase64',
              data: slice,
              percent: Math.min(
                98,
                Math.max(50, Math.round(50 + (sentChars / totalChars) * 48))
              ),
              status: 'Sedang download audio bab...',
            });
            if (sentChars < totalChars) {
              await new Promise((r) => setTimeout(r, 8));
            }
          }
          sendSseEvent({
            type: 'complete',
            percent: 100,
            status: 'Audio bab sedia dimainkan',
            timings: cachedTimings,
            cached: true,
            fileName,
            audioUrl,
          });
          return res.end();
        }
        return res.json({
          audioWavBase64: base64Audio,
          timings: cachedTimings,
          cached: true,
          fileName,
          audioUrl,
        });
      }

      if (!liveAi) {
        const msg =
          'Kunci API Gemini belum dikonfigurasi pada pelayan. Sila semak tetapan Secrets di persekitaran anda.';
        if (useSse) {
          sendSseEvent({ type: 'error', error: msg });
          return res.end();
        }
        return res.status(503).json({ error: msg });
      }

      const lesson = getLessonForSubject(subjectId, safeLessonId);
      const segments = buildLessonSpeechSegments(lesson, safeLang);
      const segLookup = new Map<string, SpeechSegment>(
        segments.map((s) => [s.id, s])
      );
      const alignAi = getGeminiClient();

      // Keep chunks <= 1300 chars so TTS responses never hit duration cutoffs
      // while preserving exact per-sentence & per-word boundaries via v3 PCM alignment
      const chunks = groupSegmentsIntoTtsChunks(segments, 1300, false);

      const speechStyle =
        safeLang === 'ar'
          ? 'Very clear, friendly, warm, and encouraging Islamic studies teacher voice suitable for a 16-year-old student, reading classical Arabic textbook passages with crystal-clear tashkeel pronunciation and gentle natural pauses at every period.'
          : 'Very clear, friendly, warm, and encouraging teacher voice suitable for a 16-year-old student, reading a textbook chapter clearly and naturally in Bahasa Melayu.';

      sendSseEvent({
        type: 'progress',
        percent: 10,
        status: `Sedang menjana audio bab (0/${chunks.length})...`,
        completed: 0,
        total: chunks.length,
      });

      const wavBuffers: Buffer[] = [];
      const timings: TimedSpeechChunk[] = [];
      let cursorSec = 0;

      for (let idx = 0; idx < chunks.length; idx += 1) {
        const chunk = chunks[idx];
        const genStartPct = Math.min(72, Math.max(12, Math.round(10 + (idx / chunks.length) * 62)));
        sendSseEvent({
          type: 'progress',
          percent: genStartPct,
          status: `Sedang menjana audio bab (${idx + 1}/${chunks.length})...`,
          completed: idx,
          total: chunks.length,
        });

        const wavBuf = await callTtsWithRetry(
          liveAi,
          chunk.text,
          speechStyle,
          selectedVoice
        );

        if (wavBuf) {
          const meta = extractWavMetaAndPcm(wavBuf);
          const bytesPerSec =
            meta.sampleRate * meta.channels * (meta.bitsPerSample / 8);
          const chunkDuration =
            bytesPerSec > 0 ? meta.pcm.length / bytesPerSec : 0;

          wavBuffers.push(wavBuf);

          const chunkSegs = chunk.segmentIds
            .map((id) => segLookup.get(id))
            .filter((s): s is SpeechSegment => Boolean(s));

          const alignedChunkTimings = await alignSegmentsWithGeminiAndPcm(
            alignAi,
            wavBuf,
            chunkSegs,
            cursorSec,
            chunkDuration
          );
          timings.push(...alignedChunkTimings);
          cursorSec += chunkDuration;
        }

        const pct = Math.min(
          74,
          Math.max(15, Math.round(10 + ((idx + 1) / chunks.length) * 64))
        );
        sendSseEvent({
          type: 'progress',
          percent: pct,
          status: `Sedang menjana audio bab (${idx + 1}/${chunks.length})...`,
          completed: idx + 1,
          total: chunks.length,
        });
      }

      if (wavBuffers.length === 0) {
        const msg = 'Audio bacaan pelajaran tidak dapat dijana buat masa ini.';
        if (useSse) {
          sendSseEvent({ type: 'error', error: msg });
          return res.end();
        }
        return res.status(502).json({ error: msg });
      }

      sendSseEvent({
        type: 'progress',
        percent: 76,
        status: 'Sedang menggabungkan audio bab...',
      });
      const mergedWav = mergeWavBuffers(wavBuffers);
      fs.mkdirSync(SAVED_AUDIO_DIR, { recursive: true });
      fs.writeFileSync(cachedFilePath, mergedWav);
      fs.writeFileSync(cachedTimingsPath, JSON.stringify(timings));

      const base64Audio = mergedWav.toString('base64');
      if (useSse) {
        const totalChars = base64Audio.length || 1;
        const chunkSize = Math.max(24576, Math.min(65536, Math.ceil(totalChars / 4)));
        let sentChars = 0;
        for (let off = 0; off < base64Audio.length; off += chunkSize) {
          if (res.writableEnded) break;
          const slice = base64Audio.slice(off, off + chunkSize);
          sentChars += slice.length;
          sendSseEvent({
            type: 'download-chunk',
            key: 'audioWavBase64',
            data: slice,
            percent: Math.min(
              98,
              Math.max(78, Math.round(78 + (sentChars / totalChars) * 20))
            ),
            status: 'Sedang download audio bab...',
          });
          if (sentChars < totalChars) {
            await new Promise((r) => setTimeout(r, 8));
          }
        }
        sendSseEvent({
          type: 'complete',
          percent: 100,
          status: 'Audio bab sedia dimainkan',
          timings,
          cached: false,
          fileName,
          audioUrl,
        });
        return res.end();
      }

      return res.json({
        audioWavBase64: base64Audio,
        timings,
        cached: false,
        fileName,
        audioUrl,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Ralat pelayan semasa menjana audio penuh pelajaran.';
      console.error('Error in /api/tutor/read-lesson:', err);
      if (useSse) {
        sendSseEvent({ type: 'error', error: message });
        return res.end();
      }
      return res.status(500).json({ error: message });
    }
  });

  app.get('/api/tutor/lesson-audio/:lessonId/:lang/:voice', (req, res) => {
    const subjectId = normalizeSubjectId(req.query.subject);
    const safeLessonId = sanitizeLessonId(req.params.lessonId, subjectId);
    const safeLang: 'ms' | 'ar' = req.params.lang === 'ar' ? 'ar' : 'ms';
    const rawVoice = req.params.voice;
    const selectedVoice = ALLOWED_VOICES.includes(
      rawVoice as (typeof ALLOWED_VOICES)[number]
    )
      ? rawVoice
      : 'Puck';

    const filePrefix =
      subjectId === 'nahu'
        ? 'nahu-lesson'
        : subjectId === 'tauhid'
        ? 'tauhid-lesson'
        : subjectId === 'tafsir-ilmi'
        ? 'tafsir-ilmi-lesson'
        : subjectId === 'tafsir-nasafi'
        ? 'tafsir-nasafi-lesson'
        : subjectId === 'sirah'
        ? 'sirah-lesson'
        : subjectId === 'feqah'
        ? 'feqah-lesson'
        : 'lesson';
    const fileName = `${filePrefix}-${safeLessonId}-${safeLang}-${selectedVoice}.wav`;
    const cachedFilePath = path.join(SAVED_AUDIO_DIR, fileName);
    if (!fs.existsSync(cachedFilePath)) {
      return res.status(404).json({ error: 'Fail audio belum disimpan lagi.' });
    }

    res.setHeader('Content-Type', 'audio/wav');
    res.setHeader('Cache-Control', 'public, max-age=31536000');
    if (req.query.download === '1') {
      res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
    }
    return res.sendFile(cachedFilePath);
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      if (req.originalUrl.startsWith('/api/')) {
        return next();
      }
      try {
        const htmlPath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(htmlPath, 'utf-8');
        template = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  const server = http.createServer(app);
  const wss = new WebSocketServer({ noServer: true });

  server.on('upgrade', (request, socket, head) => {
    const reqUrl = new URL(request.url ?? '/', 'http://localhost');
    if (reqUrl.pathname === '/api/live-tutor') {
      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit('connection', ws, request);
      });
    }
  });

  wss.on('connection', (clientWs, req) => {
    const reqUrl = new URL(req.url ?? '/', 'http://localhost');
    let currentSubjectId = normalizeSubjectId(reqUrl.searchParams.get('subjectId'));
    let currentLessonId = sanitizeLessonId(
      reqUrl.searchParams.get('lessonId'),
      currentSubjectId
    );
    const rawVoice = reqUrl.searchParams.get('voice') ?? 'Puck';
    const initialPageContext = reqUrl.searchParams.get('pageContext') ?? undefined;
    const selectedVoice = ALLOWED_VOICES.includes(
      rawVoice as (typeof ALLOWED_VOICES)[number]
    )
      ? rawVoice
      : 'Puck';

    if (!liveAi) {
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(
          JSON.stringify({
            error:
              'Kunci API Gemini belum dikonfigurasi pada pelayan untuk sesi suara langsung.',
          })
        );
        clientWs.close();
      }
      return;
    }

    let isClosed = false;

    const sessionPromise = liveAi.live.connect({
      model: LIVE_MODEL_NAME,
      config: {
        responseModalities: [Modality.AUDIO],
        inputAudioTranscription: {},
        outputAudioTranscription: {},
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: selectedVoice },
          },
        },
        tools: [
          {
            functionDeclarations: [openLessonToolLive, navigateAppPageToolLive],
          },
        ],
        systemInstruction: buildVoiceSystemInstruction(
          currentLessonId,
          selectedVoice,
          initialPageContext,
          currentSubjectId
        ),
      },
      callbacks: {
        onopen: () => {
          if (!isClosed && clientWs.readyState === WebSocket.OPEN) {
            clientWs.send(JSON.stringify({ ready: true }));
          }
        },
        onmessage: (message: LiveServerMessage) => {
          if (isClosed || clientWs.readyState !== WebSocket.OPEN) return;
          const content = message.serverContent;

          if (content?.inputTranscription?.text) {
            clientWs.send(
              JSON.stringify({ inputTranscript: content.inputTranscription.text })
            );
          }
          if (content?.outputTranscription?.text) {
            clientWs.send(
              JSON.stringify({
                outputTranscript: content.outputTranscription.text,
              })
            );
          }
          for (const part of content?.modelTurn?.parts ?? []) {
            if (part.inlineData?.data) {
              clientWs.send(JSON.stringify({ audio: part.inlineData.data }));
            }
          }
          if (content?.turnComplete) {
            clientWs.send(JSON.stringify({ turnComplete: true }));
          }
          if (content?.interrupted) {
            clientWs.send(JSON.stringify({ interrupted: true }));
          }

          // Handle Live Function Calling for navigating pages, lessons, and modules
          const calls = message.toolCall?.functionCalls ?? [];
          if (calls.length > 0) {
            const functionResponses = calls.map((call) => {
              const args = (call.args ?? {}) as Record<string, unknown>;
              if (call.name === 'openLesson') {
                const targetSubject = args.subjectId
                  ? normalizeSubjectId(args.subjectId)
                  : currentSubjectId;
                const targetId = sanitizeLessonId(args.lessonId, targetSubject);
                const targetModule = sanitizeModule(args.module);
                currentSubjectId = targetSubject;
                currentLessonId = targetId;
                const targetLesson = getLessonForSubject(targetSubject, targetId);
                const action: AgentClientAction = {
                  type: 'openLesson',
                  subjectId: targetSubject,
                  lessonId: targetId,
                  module: targetModule,
                };
                clientWs.send(JSON.stringify({ clientAction: action }));
                return {
                  id: call.id,
                  name: call.name,
                  response: {
                    result: `Bab ${targetId} (${targetLesson.malayTitle}) modul ${targetModule} telah dibuka di skrin pelajar.`,
                    lessonContext: buildLessonContext(targetId, targetSubject),
                  },
                };
              }

              if (call.name === 'navigateAppPage') {
                const targetPage = sanitizePage(args.page);
                const targetSubject = args.subjectId
                  ? normalizeSubjectId(args.subjectId)
                  : undefined;
                if (targetSubject) {
                  currentSubjectId = targetSubject;
                  currentLessonId = sanitizeLessonId(currentLessonId, targetSubject);
                }
                const action: AgentClientAction = {
                  type: 'navigateAppPage',
                  page: targetPage,
                  ...(targetSubject ? { subjectId: targetSubject } : {}),
                };
                clientWs.send(JSON.stringify({ clientAction: action }));
                return {
                  id: call.id,
                  name: call.name,
                  response: {
                    result: `Halaman ${targetPage}${targetSubject ? ` (${targetSubject})` : ''} telah dibuka di skrin pelajar.`,
                  },
                };
              }

              return {
                id: call.id,
                name: call.name,
                response: { result: 'Tool tidak dikenali.' },
              };
            });

            void sessionPromise.then((session) => {
              if (!isClosed) {
                session.sendToolResponse({ functionResponses });
              }
            });
          }
        },
        onerror: (err: unknown) => {
          console.error('Gemini Live session error:', err);
          if (!isClosed && clientWs.readyState === WebSocket.OPEN) {
            clientWs.send(
              JSON.stringify({
                error:
                  'Sambungan suara dengan Mualim AI terputus. Sila cuba semula.',
              })
            );
          }
        },
        onclose: () => {
          if (!isClosed && clientWs.readyState === WebSocket.OPEN) {
            clientWs.close();
          }
        },
      },
    });

    sessionPromise.catch((err: unknown) => {
      console.error('Failed to connect Gemini Live:', err);
      if (!isClosed && clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(
          JSON.stringify({
            error:
              err instanceof Error
                ? err.message
                : 'Gagal memulakan sesi suara langsung.',
          })
        );
        clientWs.close();
      }
    });

    clientWs.on('message', (raw) => {
      let msg: {
        audio?: string;
        text?: string;
        subjectId?: SubjectId;
        lessonId?: number;
        pageContext?: string;
      };
      try {
        msg = JSON.parse(raw.toString()) as typeof msg;
      } catch {
        return;
      }

      void sessionPromise.then((session) => {
        if (isClosed) return;
        if (msg.audio) {
          session.sendRealtimeInput({
            audio: { data: msg.audio, mimeType: 'audio/pcm;rate=16000' },
          });
        } else if (msg.text) {
          session.sendRealtimeInput({ text: msg.text });
        } else if (msg.lessonId || msg.pageContext || msg.subjectId) {
          if (msg.subjectId) {
            currentSubjectId = normalizeSubjectId(msg.subjectId);
          }
          if (msg.lessonId) {
            currentLessonId = sanitizeLessonId(msg.lessonId, currentSubjectId);
          } else {
            currentLessonId = sanitizeLessonId(currentLessonId, currentSubjectId);
          }
          session.sendContextUpdate({
            systemInstruction: buildVoiceSystemInstruction(
              currentLessonId,
              selectedVoice,
              msg.pageContext,
              currentSubjectId
            ),
          });
        }
      });
    });

    clientWs.on('close', () => {
      isClosed = true;
      void sessionPromise
        .then((session) => {
          try {
            session.close();
          } catch {
            // Ignore close errors
          }
        })
        .catch(() => {
          // Ignore connect rejection
        });
    });
  });

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Durus al-Akhlaq server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

export type SubjectId =
  | 'akhlak'
  | 'nahu'
  | 'tauhid'
  | 'tafsir-ilmi'
  | 'tafsir-nasafi'
  | 'sirah'
  | 'feqah';

export type MoralCategory = 'mahmudah' | 'mazmumah';

export type NahuUnitCategory =
  | 'muqaddimah_nahu'
  | 'irab_bina'
  | 'maarif'
  | 'jumlah_ismiyyah';

export type TauhidUnitCategory =
  | 'manhaj_sejarah_tauhid'
  | 'mabadi_marifah_tauhid'
  | 'iman_islam_alam';

export type TafsirIlmiUnitCategory =
  | 'insan_kesihatan'
  | 'alam_laut_cuaca'
  | 'falak_angkasa';

export type TafsirNasafiUnitCategory =
  | 'ulum_al_quran'
  | 'surah_akhirat_taklif'
  | 'surah_tarbiyah_tazkiyah'
  | 'surah_qisar_muawwidhat';

export type SirahUnitCategory =
  | 'ghazawat_diplomasi'
  | 'wada_akhlak_nabawi'
  | 'tokoh_sahabat';

export type FeqahUnitCategory =
  | 'kitab_zakat'
  | 'kitab_nikah';

export type LessonCategory =
  | MoralCategory
  | NahuUnitCategory
  | TauhidUnitCategory
  | TafsirIlmiUnitCategory
  | TafsirNasafiUnitCategory
  | SirahUnitCategory
  | FeqahUnitCategory;

export type ReadingMode = 'bilingual' | 'arabic' | 'malay';

export type LessonModuleTab = 'teks' | 'dalil' | 'latihan' | 'kuiz' | 'tutor';

export type AppView =
  | 'home'
  | 'portal'
  | 'fihris'
  | 'lesson'
  | 'exercises'
  | 'quiz'
  | 'progress';

export type VoiceActorName = 'Charon' | 'Kore' | 'Zephyr' | 'Puck';

export type AgentClientAction =
  | { type: 'openLesson'; lessonId: number; module?: LessonModuleTab; subjectId?: SubjectId }
  | { type: 'navigateAppPage'; page: AppView | 'muqaddimah'; subjectId?: SubjectId };

export interface WordSpanTiming {
  wordIdx: number;
  word: string;
  startSec: number;
  endSec: number;
}

export interface ReadingSyncChunk {
  startSec: number;
  endSec: number;
  segmentIds: string[];
  domId?: string;
  wordOffset?: number;
  alignedVersion?: number;
  wordTimings?: WordSpanTiming[];
  text: string;
}

export interface ReadingSyncState {
  active: boolean;
  subjectId?: SubjectId;
  lessonId: number;
  lang: 'ms' | 'ar';
  currentTimeSec: number;
  durationSec: number;
  timings: ReadingSyncChunk[];
  forcedChunkIdx?: number | null;
  forcedLastWord?: boolean;
}

export interface ArabicPopupState {
  visible: boolean;
  sentenceText: string;
  sentenceIndex: number;
  totalSentences: number;
  activeWordIdx: number | null;
  isPausingAfterLastWord: boolean;
  isLoadingAudio: boolean;
  loadingStatus?: string;
  loadingPercent?: number | null;
  reciterName?: string;
  titleLabel: string;
  onlineMp3Url?: string;
  quranVerseKey?: string;
}

export interface GlossaryItem {
  termArabic: string;
  transliteration?: string;
  meaningMalay: string;
  note?: string;
}

export interface LessonSection {
  id: string;
  headingArabic: string;
  headingMalay: string;
  arabicParagraphs: string[];
  malayParagraphs: string[];
  bulletPointsArabic?: string[];
  bulletPointsMalay?: string[];
  footnote?: string;
}

export interface EvidenceQuote {
  id: string;
  type: 'quran' | 'hadith' | 'athar' | 'alfiyah' | 'syahid';
  arabicText: string;
  sourceArabic: string;
  sourceMalay: string;
  malayTranslation: string;
  takeawayMalay: string;
}

export interface IrabWordEntry {
  wordArabic: string;
  analysisArabic: string;
  analysisMalay: string;
}

export interface IrabModelItem {
  id: string;
  titleMalay: string;
  sentenceArabic: string;
  contextMalay: string;
  breakdown: IrabWordEntry[];
}

export interface NahuSubtopicRef {
  titleArabic: string;
  titleMalay: string;
  bookPage: number;
}

export interface Lesson {
  id: number;
  subjectId?: SubjectId;
  numberLabel: string;
  arabicTitle: string;
  malayTitle: string;
  category: LessonCategory;
  pageRange: string;
  pdfPages: string;
  startBookPage?: number;
  summaryMalay: string;
  visualImage?: string;
  visualCaption: string;
  diagramKey?: 'azimah' | 'zulm' | 'tawadu' | 'kibr' | 'izzah' | 'ihsan' | 'husn_zann';
  subtopics?: NahuSubtopicRef[];
  sections: LessonSection[];
  evidences: EvidenceQuote[];
  irabModels?: IrabModelItem[];
  glossary: GlossaryItem[];
  practicalReflection: {
    titleMalay: string;
    pointsMalay: string[];
    actionPromptMalay: string;
  };
  tutorPrompts: string[];
}

export interface TextbookExercise {
  id: string;
  subjectId?: SubjectId;
  lessonId: number;
  questionNumber: string;
  arabicQuestion: string;
  malayQuestion: string;
  modelAnswerArabic: string;
  modelAnswerMalay: string;
  keyPoints: string[];
}

export interface Flashcard {
  id: string;
  subjectId?: SubjectId;
  lessonId: number;
  frontArabic: string;
  frontHintMalay: string;
  backTitleMalay: string;
  backExplanationMalay: string;
  dalilRef?: string;
}

export interface QuizQuestion {
  id: string;
  subjectId?: SubjectId;
  lessonId: number;
  questionMalay: string;
  questionArabic?: string;
  options: string[];
  correctIndex: number;
  explanationMalay: string;
}

export interface BookmarkEntry {
  id: string;
  lessonId: number;
  sectionId?: string;
  sectionTitle: string;
  note: string;
  updatedAt: string;
}

export interface QuizAttempt {
  id: string;
  scope: string; // e.g., 'Bab 01' or 'Simulasi 15 Bab'
  lessonId: number | 'all';
  score: number;
  total: number;
  completedAt: string;
}

export type FlashcardMastery = 'new' | 'review' | 'mastered';

export interface StudentProgress {
  lastVisitedLessonId: number;
  completedLessons: number[];
  practicedExercises: string[];
  exerciseDrafts: Record<string, string>;
  bookmarks: BookmarkEntry[];
  flashcardMastery: Record<string, FlashcardMastery>;
  quizHistory: QuizAttempt[];
}

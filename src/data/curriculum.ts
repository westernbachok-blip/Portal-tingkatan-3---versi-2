import { LESSONS_PART_1 } from './lessonsPart1';
import { LESSONS_PART_2 } from './lessonsPart2';
import { LESSONS_PART_3 } from './lessonsPart3';
import { EXERCISES_PART_1 } from './exercisesPart1';
import { EXERCISES_PART_2 } from './exercisesPart2';
import { BOOK_METADATA, MUQADDIMAH } from './muqaddimah';
import { NAHU_BOOK_METADATA, NAHU_MUQADDIMAH } from './nahuMetadata';
import {
  NAHU_UNIT1_EXERCISES,
  NAHU_UNIT1_FLASHCARDS,
  NAHU_UNIT1_LESSONS,
  NAHU_UNIT1_QUIZZES,
} from './nahuUnit1';
import {
  NAHU_UNIT2_EXERCISES,
  NAHU_UNIT2_FLASHCARDS,
  NAHU_UNIT2_LESSONS,
  NAHU_UNIT2_QUIZZES,
} from './nahuUnit2';
import {
  NAHU_UNIT3_EXERCISES,
  NAHU_UNIT3_FLASHCARDS,
  NAHU_UNIT3_LESSONS,
  NAHU_UNIT3_QUIZZES,
} from './nahuUnit3';
import {
  NAHU_UNIT4_EXERCISES,
  NAHU_UNIT4_FLASHCARDS,
  NAHU_UNIT4_LESSONS,
  NAHU_UNIT4_QUIZZES,
} from './nahuUnit4';
import {
  ALL_TAUHID_EXERCISES,
  ALL_TAUHID_FLASHCARDS,
  ALL_TAUHID_QUIZZES,
} from './tauhidAssessments';
import { ALL_TAUHID_LESSONS } from './tauhidLessons';
import { TAUHID_BOOK_METADATA, TAUHID_MUQADDIMAH } from './tauhidMetadata';
import {
  ALL_TAFSIR_ILMI_EXERCISES,
  ALL_TAFSIR_ILMI_FLASHCARDS,
  ALL_TAFSIR_ILMI_QUIZZES,
} from './tafsirIlmiAssessments';
import { ALL_TAFSIR_ILMI_LESSONS } from './tafsirIlmiLessons';
import {
  TAFSIR_ILMI_BOOK_METADATA,
  TAFSIR_ILMI_MUQADDIMAH,
} from './tafsirIlmiMetadata';
import {
  ALL_TAFSIR_NASAFI_EXERCISES,
  ALL_TAFSIR_NASAFI_FLASHCARDS,
  ALL_TAFSIR_NASAFI_QUIZZES,
} from './tafsirNasafiAssessments';
import { ALL_TAFSIR_NASAFI_LESSONS } from './tafsirNasafiLessons';
import {
  TAFSIR_NASAFI_BOOK_METADATA,
  TAFSIR_NASAFI_MUQADDIMAH,
} from './tafsirNasafiMetadata';
import {
  ALL_SIRAH_EXERCISES,
  ALL_SIRAH_FLASHCARDS,
  ALL_SIRAH_QUIZZES,
} from './sirahAssessments';
import { ALL_SIRAH_LESSONS } from './sirahLessons';
import { SIRAH_BOOK_METADATA, SIRAH_MUQADDIMAH } from './sirahMetadata';
import {
  ALL_FEQAH_EXERCISES,
  ALL_FEQAH_FLASHCARDS,
  ALL_FEQAH_QUIZZES,
} from './feqahAssessments';
import { ALL_FEQAH_LESSONS } from './feqahLessons';
import { FEQAH_BOOK_METADATA, FEQAH_MUQADDIMAH } from './feqahMetadata';
import { FLASHCARDS, QUIZ_QUESTIONS } from './quizzesAndCards';
import type {
  Flashcard,
  Lesson,
  QuizQuestion,
  SubjectId,
  TextbookExercise,
} from '../types/curriculum';

export const ALL_LESSONS: Lesson[] = [
  ...LESSONS_PART_1,
  ...LESSONS_PART_2,
  ...LESSONS_PART_3,
];

export const ALL_EXERCISES: TextbookExercise[] = [
  ...EXERCISES_PART_1,
  ...EXERCISES_PART_2,
];

export {
  ALL_FEQAH_EXERCISES,
  ALL_FEQAH_FLASHCARDS,
  ALL_FEQAH_LESSONS,
  ALL_FEQAH_QUIZZES,
  ALL_SIRAH_EXERCISES,
  ALL_SIRAH_FLASHCARDS,
  ALL_SIRAH_LESSONS,
  ALL_SIRAH_QUIZZES,
  ALL_TAFSIR_ILMI_EXERCISES,
  ALL_TAFSIR_ILMI_FLASHCARDS,
  ALL_TAFSIR_ILMI_LESSONS,
  ALL_TAFSIR_ILMI_QUIZZES,
  ALL_TAFSIR_NASAFI_EXERCISES,
  ALL_TAFSIR_NASAFI_FLASHCARDS,
  ALL_TAFSIR_NASAFI_LESSONS,
  ALL_TAFSIR_NASAFI_QUIZZES,
  ALL_TAUHID_EXERCISES,
  ALL_TAUHID_FLASHCARDS,
  ALL_TAUHID_LESSONS,
  ALL_TAUHID_QUIZZES,
  FLASHCARDS,
  QUIZ_QUESTIONS,
};

export const ALL_NAHU_LESSONS: Lesson[] = [
  ...NAHU_UNIT1_LESSONS,
  ...NAHU_UNIT2_LESSONS,
  ...NAHU_UNIT3_LESSONS,
  ...NAHU_UNIT4_LESSONS,
];

export const ALL_NAHU_EXERCISES: TextbookExercise[] = [
  ...NAHU_UNIT1_EXERCISES,
  ...NAHU_UNIT2_EXERCISES,
  ...NAHU_UNIT3_EXERCISES,
  ...NAHU_UNIT4_EXERCISES,
];

export const ALL_NAHU_FLASHCARDS: Flashcard[] = [
  ...NAHU_UNIT1_FLASHCARDS,
  ...NAHU_UNIT2_FLASHCARDS,
  ...NAHU_UNIT3_FLASHCARDS,
  ...NAHU_UNIT4_FLASHCARDS,
];

export const ALL_NAHU_QUIZZES: QuizQuestion[] = [
  ...NAHU_UNIT1_QUIZZES,
  ...NAHU_UNIT2_QUIZZES,
  ...NAHU_UNIT3_QUIZZES,
  ...NAHU_UNIT4_QUIZZES,
];

export function normalizeSubjectId(val: unknown): SubjectId {
  if (val === 'nahu') return 'nahu';
  if (val === 'tauhid') return 'tauhid';
  if (val === 'tafsir-ilmi') return 'tafsir-ilmi';
  if (val === 'tafsir-nasafi') return 'tafsir-nasafi';
  if (val === 'sirah') return 'sirah';
  if (val === 'feqah') return 'feqah';
  return 'akhlak';
}

export function getLessonsForSubject(subjectId: SubjectId = 'akhlak'): Lesson[] {
  if (subjectId === 'nahu') return ALL_NAHU_LESSONS;
  if (subjectId === 'tauhid') return ALL_TAUHID_LESSONS;
  if (subjectId === 'tafsir-ilmi') return ALL_TAFSIR_ILMI_LESSONS;
  if (subjectId === 'tafsir-nasafi') return ALL_TAFSIR_NASAFI_LESSONS;
  if (subjectId === 'sirah') return ALL_SIRAH_LESSONS;
  if (subjectId === 'feqah') return ALL_FEQAH_LESSONS;
  return ALL_LESSONS;
}

export function getLessonForSubject(
  subjectId: SubjectId = 'akhlak',
  id: number
): Lesson {
  const list = getLessonsForSubject(subjectId);
  return list.find((l) => l.id === id) ?? list[0];
}

export function getExercisesForSubject(
  subjectId: SubjectId = 'akhlak'
): TextbookExercise[] {
  if (subjectId === 'nahu') return ALL_NAHU_EXERCISES;
  if (subjectId === 'tauhid') return ALL_TAUHID_EXERCISES;
  if (subjectId === 'tafsir-ilmi') return ALL_TAFSIR_ILMI_EXERCISES;
  if (subjectId === 'tafsir-nasafi') return ALL_TAFSIR_NASAFI_EXERCISES;
  if (subjectId === 'sirah') return ALL_SIRAH_EXERCISES;
  if (subjectId === 'feqah') return ALL_FEQAH_EXERCISES;
  return ALL_EXERCISES;
}

export function getExercisesForLessonBySubject(
  subjectId: SubjectId = 'akhlak',
  lessonId: number
): TextbookExercise[] {
  return getExercisesForSubject(subjectId).filter(
    (ex) => ex.lessonId === lessonId
  );
}

export function getExerciseById(
  exerciseId: string,
  subjectId?: SubjectId
): TextbookExercise | undefined {
  if (subjectId) {
    return getExercisesForSubject(subjectId).find((ex) => ex.id === exerciseId);
  }
  return (
    ALL_EXERCISES.find((ex) => ex.id === exerciseId) ??
    ALL_NAHU_EXERCISES.find((ex) => ex.id === exerciseId) ??
    ALL_TAUHID_EXERCISES.find((ex) => ex.id === exerciseId) ??
    ALL_TAFSIR_ILMI_EXERCISES.find((ex) => ex.id === exerciseId) ??
    ALL_TAFSIR_NASAFI_EXERCISES.find((ex) => ex.id === exerciseId) ??
    ALL_SIRAH_EXERCISES.find((ex) => ex.id === exerciseId) ??
    ALL_FEQAH_EXERCISES.find((ex) => ex.id === exerciseId)
  );
}

export function getFlashcardsForSubject(
  subjectId: SubjectId = 'akhlak'
): Flashcard[] {
  if (subjectId === 'nahu') return ALL_NAHU_FLASHCARDS;
  if (subjectId === 'tauhid') return ALL_TAUHID_FLASHCARDS;
  if (subjectId === 'tafsir-ilmi') return ALL_TAFSIR_ILMI_FLASHCARDS;
  if (subjectId === 'tafsir-nasafi') return ALL_TAFSIR_NASAFI_FLASHCARDS;
  if (subjectId === 'sirah') return ALL_SIRAH_FLASHCARDS;
  if (subjectId === 'feqah') return ALL_FEQAH_FLASHCARDS;
  return FLASHCARDS;
}

export function getFlashcardsForLessonBySubject(
  subjectId: SubjectId = 'akhlak',
  lessonId: number
): Flashcard[] {
  return getFlashcardsForSubject(subjectId).filter(
    (fc) => fc.lessonId === lessonId
  );
}

export function getQuizzesForSubject(
  subjectId: SubjectId = 'akhlak'
): QuizQuestion[] {
  if (subjectId === 'nahu') return ALL_NAHU_QUIZZES;
  if (subjectId === 'tauhid') return ALL_TAUHID_QUIZZES;
  if (subjectId === 'tafsir-ilmi') return ALL_TAFSIR_ILMI_QUIZZES;
  if (subjectId === 'tafsir-nasafi') return ALL_TAFSIR_NASAFI_QUIZZES;
  if (subjectId === 'sirah') return ALL_SIRAH_QUIZZES;
  if (subjectId === 'feqah') return ALL_FEQAH_QUIZZES;
  return QUIZ_QUESTIONS;
}

export function getQuizzesForLessonBySubject(
  subjectId: SubjectId = 'akhlak',
  lessonId: number
): QuizQuestion[] {
  return getQuizzesForSubject(subjectId).filter(
    (q) => q.lessonId === lessonId
  );
}

export function getBookMetadata(subjectId: SubjectId = 'akhlak') {
  if (subjectId === 'nahu') return NAHU_BOOK_METADATA;
  if (subjectId === 'tauhid') return TAUHID_BOOK_METADATA;
  if (subjectId === 'tafsir-ilmi') return TAFSIR_ILMI_BOOK_METADATA;
  if (subjectId === 'tafsir-nasafi') return TAFSIR_NASAFI_BOOK_METADATA;
  if (subjectId === 'sirah') return SIRAH_BOOK_METADATA;
  if (subjectId === 'feqah') return FEQAH_BOOK_METADATA;
  return BOOK_METADATA;
}

export function getBookMuqaddimah(subjectId: SubjectId = 'akhlak') {
  if (subjectId === 'nahu') return NAHU_MUQADDIMAH;
  if (subjectId === 'tauhid') return TAUHID_MUQADDIMAH;
  if (subjectId === 'tafsir-ilmi') return TAFSIR_ILMI_MUQADDIMAH;
  if (subjectId === 'tafsir-nasafi') return TAFSIR_NASAFI_MUQADDIMAH;
  if (subjectId === 'sirah') return SIRAH_MUQADDIMAH;
  if (subjectId === 'feqah') return FEQAH_MUQADDIMAH;
  return MUQADDIMAH;
}

export function getLessonById(id: number): Lesson {
  return ALL_LESSONS.find((l) => l.id === id) ?? ALL_LESSONS[0];
}

export function getExercisesForLesson(lessonId: number): TextbookExercise[] {
  return ALL_EXERCISES.filter((ex) => ex.lessonId === lessonId);
}

export function getFlashcardsForLesson(lessonId: number) {
  return FLASHCARDS.filter((fc) => fc.lessonId === lessonId);
}

export function getQuizzesForLesson(lessonId: number) {
  return QUIZ_QUESTIONS.filter((q) => q.lessonId === lessonId);
}

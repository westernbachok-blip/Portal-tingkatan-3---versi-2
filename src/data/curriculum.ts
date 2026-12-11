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

export { FLASHCARDS, QUIZ_QUESTIONS };

export function normalizeSubjectId(val: unknown): SubjectId {
  return val === 'nahu' ? 'nahu' : 'akhlak';
}

export function getLessonsForSubject(subjectId: SubjectId = 'akhlak'): Lesson[] {
  return subjectId === 'nahu' ? NAHU_UNIT1_LESSONS : ALL_LESSONS;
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
  return subjectId === 'nahu' ? NAHU_UNIT1_EXERCISES : ALL_EXERCISES;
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
    NAHU_UNIT1_EXERCISES.find((ex) => ex.id === exerciseId)
  );
}

export function getFlashcardsForSubject(
  subjectId: SubjectId = 'akhlak'
): Flashcard[] {
  return subjectId === 'nahu' ? NAHU_UNIT1_FLASHCARDS : FLASHCARDS;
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
  return subjectId === 'nahu' ? NAHU_UNIT1_QUIZZES : QUIZ_QUESTIONS;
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
  return subjectId === 'nahu' ? NAHU_BOOK_METADATA : BOOK_METADATA;
}

export function getBookMuqaddimah(subjectId: SubjectId = 'akhlak') {
  return subjectId === 'nahu' ? NAHU_MUQADDIMAH : MUQADDIMAH;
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

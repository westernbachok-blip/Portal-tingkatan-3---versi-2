import {
  SIRAH_EXERCISES_PART_1,
  SIRAH_FLASHCARDS_PART_1,
  SIRAH_QUIZZES_PART_1,
} from './sirahAssessmentsPart1';
import {
  SIRAH_EXERCISES_PART_2,
  SIRAH_FLASHCARDS_PART_2,
  SIRAH_QUIZZES_PART_2,
} from './sirahAssessmentsPart2';
import type {
  Flashcard,
  QuizQuestion,
  TextbookExercise,
} from '../types/curriculum';

export const ALL_SIRAH_EXERCISES: TextbookExercise[] = [
  ...SIRAH_EXERCISES_PART_1,
  ...SIRAH_EXERCISES_PART_2,
];

export const ALL_SIRAH_FLASHCARDS: Flashcard[] = [
  ...SIRAH_FLASHCARDS_PART_1,
  ...SIRAH_FLASHCARDS_PART_2,
];

export const ALL_SIRAH_QUIZZES: QuizQuestion[] = [
  ...SIRAH_QUIZZES_PART_1,
  ...SIRAH_QUIZZES_PART_2,
];

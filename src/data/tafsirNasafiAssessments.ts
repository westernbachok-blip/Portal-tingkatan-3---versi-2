import type {
  Flashcard,
  QuizQuestion,
  TextbookExercise,
} from '../types/curriculum';
import {
  TAFSIR_NASAFI_EXERCISES_PART_1,
  TAFSIR_NASAFI_FLASHCARDS_PART_1,
  TAFSIR_NASAFI_QUIZZES_PART_1,
} from './tafsirNasafiAssessmentsPart1';
import {
  TAFSIR_NASAFI_EXERCISES_PART_2,
  TAFSIR_NASAFI_FLASHCARDS_PART_2,
  TAFSIR_NASAFI_QUIZZES_PART_2,
} from './tafsirNasafiAssessmentsPart2';

export const ALL_TAFSIR_NASAFI_EXERCISES: TextbookExercise[] = [
  ...TAFSIR_NASAFI_EXERCISES_PART_1,
  ...TAFSIR_NASAFI_EXERCISES_PART_2,
];

export const ALL_TAFSIR_NASAFI_FLASHCARDS: Flashcard[] = [
  ...TAFSIR_NASAFI_FLASHCARDS_PART_1,
  ...TAFSIR_NASAFI_FLASHCARDS_PART_2,
];

export const ALL_TAFSIR_NASAFI_QUIZZES: QuizQuestion[] = [
  ...TAFSIR_NASAFI_QUIZZES_PART_1,
  ...TAFSIR_NASAFI_QUIZZES_PART_2,
];

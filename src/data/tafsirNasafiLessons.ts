import type { Lesson } from '../types/curriculum';
import { TAFSIR_NASAFI_LESSONS_PART_1 } from './tafsirNasafiLessonsPart1';
import { TAFSIR_NASAFI_LESSONS_PART_2 } from './tafsirNasafiLessonsPart2';
import { TAFSIR_NASAFI_LESSONS_PART_3 } from './tafsirNasafiLessonsPart3';

export const ALL_TAFSIR_NASAFI_LESSONS: Lesson[] = [
  ...TAFSIR_NASAFI_LESSONS_PART_1,
  ...TAFSIR_NASAFI_LESSONS_PART_2,
  ...TAFSIR_NASAFI_LESSONS_PART_3,
];

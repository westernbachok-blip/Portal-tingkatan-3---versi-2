import { SIRAH_LESSONS_PART_1 } from './sirahLessonsPart1';
import { SIRAH_LESSONS_PART_2 } from './sirahLessonsPart2';
import type { Lesson } from '../types/curriculum';

export const ALL_SIRAH_LESSONS: Lesson[] = [
  ...SIRAH_LESSONS_PART_1,
  ...SIRAH_LESSONS_PART_2,
];

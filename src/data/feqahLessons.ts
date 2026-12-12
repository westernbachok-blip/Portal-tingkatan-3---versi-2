import type { Lesson } from '../types/curriculum';
import { FEQAH_LESSONS_PART_1 } from './feqahLessonsPart1';
import { FEQAH_LESSONS_PART_2 } from './feqahLessonsPart2';

export const ALL_FEQAH_LESSONS: Lesson[] = [
  ...FEQAH_LESSONS_PART_1,
  ...FEQAH_LESSONS_PART_2,
];

import { QUESTIONS_PART_1 } from './questions_part1';
import { QUESTIONS_PART_2 } from './questions_part2';
import { QUESTIONS_2025_PART_1 } from './questions_2025_part1';
import { QUESTIONS_2025_PART_2 } from './questions_2025_part2';
import { QUESTIONS_2024_PART_1 } from './questions_2024_part1';
import { QUESTIONS_2024_PART_2 } from './questions_2024_part2';
import { QUESTIONS_2023_PART_1 } from './questions_2023_part1';
import { QUESTIONS_2023_PART_2 } from './questions_2023_part2';
import { QUESTIONS_2022_PART_1 } from './questions_2022_part1';
import { QUESTIONS_2022_PART_2 } from './questions_2022_part2';
import type { Question } from '../types/question';

export const ALL_QUESTIONS: Question[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
  ...QUESTIONS_2025_PART_1,
  ...QUESTIONS_2025_PART_2,
  ...QUESTIONS_2024_PART_1,
  ...QUESTIONS_2024_PART_2,
  ...QUESTIONS_2023_PART_1,
  ...QUESTIONS_2023_PART_2,
  ...QUESTIONS_2022_PART_1,
  ...QUESTIONS_2022_PART_2,
];

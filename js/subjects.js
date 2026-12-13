// js/subjects.js — the subjects a parent can see, in menu order.
// Add a subject here when its lesson is built (config in js/lessons/, page in app/).
import { LESSON_CONFIG as alphabet } from './lessons/alphabet.js';
import { LESSON_CONFIG as numbers }  from './lessons/numbers.js';

export const SUBJECTS = [
  { key: 'alphabet', name: 'Alphabet', icon: '🔤', url: '/app/lesson-alphabet.html', config: alphabet },
  { key: 'numbers',  name: 'Numbers',  icon: '🔢', url: '/app/lesson-numbers.html',  config: numbers },
];

export const STAGE_NAMES = { seedling: 'Seedling', sprout: 'Sprout', blossom: 'Blossom', bloom: 'Bloom' };

/** Default stage from the child's age (the parent can change it later in Settings). */
export function stageForAge(age) {
  const a = Number(age);
  if (a <= 2) return 'seedling';
  if (a === 3) return 'sprout';
  if (a === 4) return 'blossom';
  return 'bloom';
}

/** Items a child at this stage works through in a subject. */
export function itemsFor(subject, stage) {
  const c = subject.config;
  return (c.getItems?.(stage) ?? c.items ?? []).map(String);
}

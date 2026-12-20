// js/subjects.js — the subjects a parent can see, in menu order.
// Add a subject here when its lesson is built (config in js/lessons/). Subjects built with js/lessons/kit.js
// all open in app/lesson.html?s=<key>.
import { LESSON_CONFIG as sounds }   from './lessons/sounds.js';
import { LESSON_CONFIG as numbers }  from './lessons/numbers.js';
import { LESSON_CONFIG as colours }  from './lessons/colours.js';

export const SUBJECTS = [
  { key: 'sounds',   name: 'Sounds & Letters', icon: '🔤', url: '/app/lesson.html?s=sounds',   config: sounds },
  { key: 'numbers',  name: 'Numbers',  icon: '🔢', url: '/app/lesson.html?s=numbers',  config: numbers },
  { key: 'colours',  name: 'Colours',  icon: '🎨', url: '/app/lesson.html?s=colours',  config: colours },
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

/** A subject's lesson address, with extra parameters added the right way ("?" or "&"). */
export const lessonUrl = (subject, extra = '') => subject.url + (extra ? (subject.url.includes('?') ? '&' : '?') + extra : '');

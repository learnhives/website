// js/subjects.js — the subjects a parent can see, in menu order.
// Add a subject here when its lesson is built (config in js/lessons/). Subjects built with js/lessons/kit.js
// all open in app/lesson.html?s=<key>.
import { LESSON_CONFIG as sounds }   from './lessons/sounds.js';
import { LESSON_CONFIG as numbers }  from './lessons/numbers.js';
import { LESSON_CONFIG as shapes }   from './lessons/shapes.js';
import { LESSON_CONFIG as colours }  from './lessons/colours.js';
import { LESSON_CONFIG as animals }  from './lessons/animals.js';
import { LESSON_CONFIG as food }     from './lessons/food.js';
import { LESSON_CONFIG as places }   from './lessons/places.js';
import { LESSON_CONFIG as feelings } from './lessons/feelings.js';
import { LESSON_CONFIG as music }    from './lessons/music.js';
import { LESSON_CONFIG as stories }  from './lessons/stories.js';
import { LESSON_CONFIG as body }     from './lessons/body.js';
import { LESSON_CONFIG as nature }   from './lessons/nature.js';
import { LESSON_CONFIG as helpers }  from './lessons/helpers.js';
import { LESSON_CONFIG as move }     from './lessons/move.js';

export const SUBJECTS = [
  { key: 'sounds',   name: 'Sounds & Letters', icon: '🔤', url: '/app/lesson.html?s=sounds',   config: sounds },
  { key: 'numbers',  name: 'Numbers',  icon: '🔢', url: '/app/lesson.html?s=numbers',  config: numbers },
  { key: 'shapes',   name: 'Shapes, Patterns & Position', icon: '🔷', url: '/app/lesson.html?s=shapes',   config: shapes },
  { key: 'colours',  name: 'Colours',  icon: '🎨', url: '/app/lesson.html?s=colours',  config: colours },
  { key: 'animals',  name: 'Animals',  icon: '🐄', url: '/app/lesson.html?s=animals',  config: animals },
  { key: 'food',     name: 'Food & Growing', icon: '🍎', url: '/app/lesson.html?s=food',     config: food },
  { key: 'places',   name: 'Going Places', icon: '🚗', url: '/app/lesson.html?s=places',   config: places },
  { key: 'feelings', name: 'Feelings & Friends', icon: '😊', url: '/app/lesson.html?s=feelings', config: feelings },
  { key: 'music',    name: 'Music & Rhymes', icon: '🎵', url: '/app/lesson.html?s=music',    config: music },
  { key: 'stories',  name: 'Stories', icon: '📖', url: '/app/lesson.html?s=stories',  config: stories },
  { key: 'body',     name: 'Me & My Body', icon: '🧒', url: '/app/lesson.html?s=body',     config: body },
  { key: 'nature',   name: 'Nature & Seasons', icon: '🌦️', url: '/app/lesson.html?s=nature',   config: nature },
  { key: 'helpers',  name: 'People Who Help Us', icon: '👩‍🚒', url: '/app/lesson.html?s=helpers',  config: helpers },
  { key: 'move',     name: 'Move & Make', icon: '🤸', url: '/app/lesson.html?s=move',     config: move },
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

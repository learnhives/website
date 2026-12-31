// js/lessons/i18n/index.js — the lines inside lessons (questions, challenges, tap chips) in a helper language.
//
// Lesson files stay in English. Each subject has one file here, <subject>.js, with rows
// [English line exactly as the lesson says it, Hindi, Bengali]; common.js holds the patterns that repeat
// in every subject ("Find the cow."). The engine loads only the file of the open subject, and only when
// the child's helper language is not English. A line with no row is spoken in English.
// The lesson words themselves (cow, red, three) stay in English inside the sentence.
// All rows are FIRST DRAFTS written during the build; Abhi reviews them.
import { PATTERNS, COMMON } from './common.js';

const COL = { hi: 1, bn: 2 };

/** Returns loc(english) -> the line in `lang`, or '' when there is no draft. */
export async function loadLessonLines(subject, lang) {
  const col = COL[lang]; if (!col) return () => '';
  let rows = [], own = [];
  try { const mod = await import(`./${subject}.js`); rows = mod.ROWS || []; own = mod.PATTERNS || []; } catch (e) { /* no file yet: common patterns only */ }
  const map = new Map();
  for (const r of [...COMMON, ...rows]) if (r[col]) map.set(r[0], r[col]);
  // A pattern gets the match and loc itself, so it can translate a piece it contains ("<instruction> Tap the tick.").
  const loc = (en) => {
    if (typeof en !== 'string') return '';
    const text = en.trim(); if (map.has(text)) return map.get(text);
    // Rows are written with the buddy Biscuit; a child with another buddy hears the same line with that buddy's name.
    for (const b of ['Mittens', 'Clover', 'Puddles', 'Bamboo', 'Coco']) { if (!text.includes(b)) continue; const k = text.split(b).join('Biscuit'); if (map.has(k)) return map.get(k).split('Biscuit').join(b); }
    for (const [re, make] of [...own, ...PATTERNS]) { const m = text.match(re); if (m) return make[lang]?.(m, loc) || ''; }
    return '';
  };
  return loc;
}

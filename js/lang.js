// js/lang.js — helper languages.
//
// Rule (Abhi, 13 Dec 2026): lesson cards and their words stay in English. Everything said *around* them
// (buddy speech, questions, feedback, stories, later the parent pages) can be in a language the parent
// picks for the child: the "helper language". English, Hindi and Bengali first.
//
// Adding a language = one registerLang() call + one strings file. Nothing else in the engine changes.
// Each language says which way it reads (dir) and which voice it needs (speech), so right-to-left
// scripts (Arabic, Urdu, Hebrew...) and any other script work the same way.

import { getPrefs } from './progress-store.js';

const LANGS = {};

/** def: { name, native, dir: 'ltr'|'rtl', speech: BCP-47 voice tag, font: CSS font stack (optional) } */
export function registerLang(code, def) {
  LANGS[code] = { code, dir: 'ltr', speech: code, font: '', ...def };
}

registerLang('en', { name: 'English', native: 'English', speech: 'en-GB' });
registerLang('hi', { name: 'Hindi',   native: 'हिन्दी',  speech: 'hi-IN',
  font: '"Noto Sans Devanagari","Kohinoor Devanagari","Nirmala UI","Mangal",sans-serif' });
registerLang('bn', { name: 'Bengali', native: 'বাংলা',   speech: 'bn-IN',
  font: '"Noto Sans Bengali","Kohinoor Bangla","Bangla Sangam MN","Nirmala UI","Vrinda",sans-serif' });

export const CONTENT_LANG = 'en';            // the language of the cards themselves
export function languages() { return Object.values(LANGS); }
export function langOf(code) { return LANGS[code] || LANGS.en; }

/** The helper language the parent chose for this child (Settings). English until they choose. */
export function helperLang(childId) {
  const code = getPrefs(childId).lang;
  return LANGS[code] ? code : 'en';
}

/** Pick a text from { en, hi, bn, ... }; English when that language has no entry yet. */
export function pick(texts, code) {
  if (texts == null || typeof texts !== 'object') return texts;
  return texts[code] ?? texts.en;
}
/** Which language pick() actually used (so the right voice and direction go with the text). */
export function pickedLang(texts, code) {
  return texts != null && typeof texts === 'object' && texts[code] != null ? code : 'en';
}

/** Build a translate function over one or more string packs: packs[i][lang][key]. */
export function translator(code, ...packs) {
  return function t(key, ...args) {
    for (const lang of [code, 'en']) {
      for (const p of packs) {
        const s = p?.[lang]?.[key];
        if (s != null) return typeof s === 'function' ? s(...args) : s;
      }
    }
    return key;
  };
}

/** Mark an element with its language, reading direction and font, so each script renders properly. */
export function applyLang(el, code) {
  if (!el) return;
  const l = langOf(code);
  el.lang = l.code; el.dir = l.dir;
  el.style.fontFamily = l.font || '';
}

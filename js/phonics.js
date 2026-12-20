// js/phonics.js — the pure speech sounds used by Sounds & Letters.
//
// Lesson lines write a sound as [s], [sh], [ai] … The device voice cannot say a pure sound, so each one has
// a recording (Abhi records them: 0.5–1 second, no added "uh") and, until that recording exists, a spoken
// STAND-IN. The stand-ins are rough on purpose ("tuh" is not how /t/ should be taught): they keep the lesson
// playable, and they go away letter by letter as recordings arrive.
//
// To add a recording: save it as assets/audio/phonics/<name>.mp3 and add <name> to RECORDED below.

export const RECORDED = [];   // e.g. ['s', 'a', 't', 'p']

const STAND_IN = {
  s: 'sss', a: 'a, as in apple', t: 'tuh', p: 'puh', i: 'i, as in igloo', n: 'nnn', m: 'mmm', d: 'duh', g: 'guh', o: 'o, as in orange',
  c: 'kuh', k: 'kuh', e: 'e, as in egg', u: 'u, as in umbrella', r: 'rrr', h: 'huh', b: 'buh', f: 'fff', l: 'lll', j: 'juh',
  v: 'vvv', w: 'wuh', x: 'ks', y: 'yuh', z: 'zzz', qu: 'kwuh',
  sh: 'shh', ch: 'chuh', th: 'thh', ng: 'ng', ck: 'kuh', ll: 'lll', ss: 'sss', ff: 'fff',
  ai: 'ay', ee: 'ee', igh: 'eye', oa: 'oh', oo: 'oo', ar: 'ar', or: 'or', ur: 'ur', ow: 'ow', oi: 'oy', er: 'er',
};

/** A spoken part for one sound: the recording when there is one, else the stand-in. */
export function sound(name, pause = 0) {
  const part = { text: STAND_IN[name] ?? name, lang: 'en' };
  if (RECORDED.includes(name)) part.clip = `/assets/audio/phonics/${name}.mp3`;
  if (pause) part.pause = pause;
  return part;
}

/** "Which one starts with [s]?" -> spoken parts. "[d]-[o]-[g]" is said as three sounds with a short gap. */
export function soundParts(line) {
  const out = [];
  const re = /\[([a-z]+)\](-?)/g; let last = 0, m;
  while ((m = re.exec(line))) {
    const before = line.slice(last, m.index).trim();
    if (before) out.push({ text: before, lang: 'en' });
    out.push(sound(m[1], m[2] ? 350 : 0));
    last = re.lastIndex;
  }
  const rest = line.slice(last).trim();
  if (rest && /[A-Za-z0-9]/.test(rest)) out.push({ text: rest, lang: 'en' });
  return out;
}
/** The same line as text to show: [s] becomes s. */
export const soundText = (line) => String(line).replace(/\[([a-z]+)\]/g, '$1');
export const hasSound = (line) => /\[[a-z]+\]/.test(String(line));

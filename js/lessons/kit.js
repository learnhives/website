// js/lessons/kit.js — builds a lesson config for js/lesson-engine.js from plain content.
//
// A subject file (js/lessons/<subject>.js) lists, for each stage, its items (card word, picture, meet line,
// tap chips, questions) and its sittings' stories. makeLesson() turns that into everything the engine asks for.
// Content comes from the curriculum drafts (project files, content/01 … 14); rules: docs/pedagogy-rubric.md.
//
//   makeLesson({
//     key: 'animals', subject: 'Animals', icon: '🐄', colour: '#CFEBC4',
//     fallbackChips: [['⭐', 'Animals are amazing!']],
//     stages: { seedling: {
//       items: [{ key: 'cow', word: 'Cow', pic: pic('farm-animals/cow'), meet: 'Cow. Moo!', back: 'Cow',
//                 chips: [['🔊', 'Cow. Say it with me!', 'cow'], ['❓', 'Cows eat grass.']],
//                 quiz: [ …questions… ] }],               // no quiz given: "Find the cow." is made from the other items
//       stories: [{ after: 'horse', text: '…', pic, question: { question, options }, challenge: '…', grownUp: '…' }],
//     } },
//   })
//
// A story (or song) belongs to a sitting: `after` names the last item of that sitting, and the engine plays the
// story once, at the end of the sitting. {buddy} in a story is
// replaced by the name of the child's own buddy.

import { getActiveChild, getPrefs } from '../progress-store.js';
import { buddyByName } from '../kid-world.js';
import { dots, dotLine, frame } from '../tasks.js';
import { soundParts, soundText, hasSound } from '../phonics.js';
import { LINES } from './lines.js';
import { LINES_T } from './lines-hi-bn.js';
import { MORE_CHIPS, SAFE_CHIPS } from './more-chips.js';

export { dots, dotLine, frame };

const STAGE_META = {
  seedling: { label: '🌱 Seedling', age: 'Age 2–3', avatar: '🌱' },
  sprout:   { label: '🌿 Sprout',   age: 'Age 3–4', avatar: '🌿' },
  blossom:  { label: '🌸 Blossom',  age: 'Age 4–5', avatar: '🌸' },
  bloom:    { label: '🌻 Bloom',    age: 'Age 5–6', avatar: '🌻' },
};

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

// ── Pictures ──
/** A photo from assets/images, e.g. pic('farm-animals/cow', 'cow'). If the file is missing, a plain card with the name is shown (never an emoji stand-in). */
export function pic(path, alt = '') {
  const name = alt || path.split('/').pop().replace(/-/g, ' ');
  return `<img class="lh-pic" src="/assets/images/${path}.webp" alt="${esc(name)}" draggable="false">`;
}
// Pictures are served as small WebP copies made from the PNGs (docs/image-pipeline.md). If a copy is missing
// (a new picture not converted yet) or the browser cannot show WebP, the PNG is used instead.
if (typeof document !== 'undefined') {
  document.addEventListener('error', (e) => {
    const im = e.target;
    if (!(im instanceof HTMLImageElement)) return;
    const src = im.getAttribute('src') || '';
    if (/^\/assets\/images\/.+\.webp$/.test(src) && !im.dataset.png) { im.dataset.png = '1'; im.src = src.replace(/\.webp$/, '.png'); return; }
    if (!im.classList.contains('lh-pic')) return;
    const s = document.createElement('span'); s.className = 'lh-nopic'; s.textContent = im.alt || '';
    im.replaceWith(s);
  }, true);
}

const ROWS = { 1: [1], 2: [2], 3: [3], 4: [2, 2], 5: [3, 2], 6: [3, 3], 7: [4, 3], 8: [4, 4], 9: [3, 3, 3], 10: [5, 5], 11: [5, 5, 1], 12: [5, 5, 2] };
/** The same picture n times in balanced rows ("3× bee"). */
export function group(n, html, rowsOf = null) {
  const rows = rowsOf || ROWS[n] || Array.from({ length: Math.ceil(n / 5) }, (_, i) => Math.min(5, n - i * 5));
  return `<span class="kit-grp${n === 1 ? ' one few' : n <= 3 ? ' few' : ''}" role="img" aria-label="${n}">` +
    rows.map(r => `<span class="kit-grp-row">${html.repeat(r)}</span>`).join('') + '</span>';
}
/** A plain card with the name on it, for a picture that has not been drawn yet (never an emoji stand-in). */
export const nopic = (name) => `<span class="lh-nopic" role="img" aria-label="${esc(name)}">${esc(name)}</span>`;
/** Two pictures side by side (more / fewer / same). */
export const vs = (a, b) => `<span class="kit-vs"><span>${a}</span><span>${b}</span></span>`;
export const big = (t) => `<span class="kit-big">${esc(t)}</span>`;
export const wordTile = (t) => `<span class="kit-word">${esc(t)}</span>`;
export const letter = (up, low) => `<span class="kit-letter">${esc(up)}${low ? `<small>${esc(low)}</small>` : ''}</span>`;
/** An empty plate (zero). */
export const plate = () => '<svg viewBox="0 0 100 100" role="img" aria-label="empty plate"><circle cx="50" cy="50" r="44" fill="#fff" stroke="#C9BFAE" stroke-width="4"/><circle cx="50" cy="50" r="28" fill="none" stroke="#E4DCCD" stroke-width="3"/></svg>';

const SHAPES = {
  circle:    '<circle cx="50" cy="50" r="42"/>',
  square:    '<rect x="10" y="10" width="80" height="80" rx="3"/>',
  triangle:  '<polygon points="50,8 94,90 6,90"/>',
  rectangle: '<rect x="4" y="24" width="92" height="52" rx="3"/>',
  star:      '<polygon points="50,5 61,38 96,38 68,59 79,93 50,72 21,93 32,59 4,38 39,38"/>',
  heart:     '<path d="M50 90 C10 60 2 38 14 22 C26 8 44 12 50 28 C56 12 74 8 86 22 C98 38 90 60 50 90Z"/>',
  oval:      '<ellipse cx="50" cy="50" rx="46" ry="30"/>',
  diamond:   '<polygon points="50,5 90,50 50,95 10,50"/>',
  pentagon:  '<polygon points="50,6 95,39 78,92 22,92 5,39"/>',
  hexagon:   '<polygon points="26,8 74,8 97,50 74,92 26,92 3,50"/>',
  octagon:   '<polygon points="31,5 69,5 95,31 95,69 69,95 31,95 5,69 5,31"/>',
};
export const COLOURS = { red: '#E0403A', yellow: '#F7C600', blue: '#2F7FD8', green: '#3DAA4B', pink: '#F48FB1', orange: '#F28C28', purple: '#8E5BC6', brown: '#8B5A2B', black: '#222222', white: '#FFFFFF', grey: '#9AA0A6' };
/** A drawn shape, e.g. shape('circle', 'red'). */
export function shape(name, colour = 'blue', scale = 1) {
  const fill = COLOURS[colour] || colour;
  const g = scale === 1 ? SHAPES[name] : `<g transform="translate(50 50) scale(${scale}) translate(-50 -50)">${SHAPES[name]}</g>`;
  return `<svg viewBox="0 0 100 100" role="img" aria-label="${esc(colour + ' ' + name)}" fill="${fill}" stroke="${fill === '#FFFFFF' ? '#B8B0A0' : 'rgba(0,0,0,.18)'}" stroke-width="2">${g || ''}</svg>`;
}
/** A paint-splash swatch of one colour. */
export function swatch(colour) {
  const fill = COLOURS[colour] || colour;
  return `<svg viewBox="0 0 100 100" role="img" aria-label="${esc(colour)}"><path d="M50 6c12 0 14 10 24 12s20 4 20 16-8 12-8 22 6 18-4 28-20 6-32 10-26 2-34-8-2-18-6-28S2 36 10 26s16-6 22-12S40 6 50 6Z" fill="${fill}" stroke="${fill === '#FFFFFF' ? '#B8B0A0' : 'rgba(0,0,0,.15)'}" stroke-width="2"/></svg>`;
}

// ── Question helpers ──
/** A picture choice. name = what it is called (spoken when the answer is revealed); the picture itself is not read out. */
export const opt = (html, name, correct = false) => ({ e: `<span class="kit-opt">${html}</span>`, l: '', name, say: false, c: correct });
/** A picture choice whose name can be heard (speaker on the choice). */
export const named = (html, name, correct = false) => ({ e: `<span class="kit-opt">${html}</span>`, l: '', say: name, c: correct });
/** A question whose words hold sounds: 'Which one starts with [s]?' is shown as text and spoken in parts. */
export const sq = (line, q) => ({ ...q, question: soundText(line), speak: soundParts(line) });
/** A choice that is heard as well as seen (numerals, words). */
export const said = (text, correct = false, html = null) => ({ e: html ?? big(text), l: '', say: String(text), c: correct });
/** "Find the cow": first option is the right one; they are shuffled here. */
export const find = (question, options, extra = {}) => ({ question, options: shuffle(options.map((o, i) => ({ ...o, c: i === 0 }))), ...extra });
/** How many? numerals, first is right. */
export const howMany = (question, image, nums, extra = {}) => ({ question, image, options: shuffle(nums.map((n, i) => said(n, i === 0))), ...extra });
export const qpic = (html) => `<span class="kit-qpic">${html}</span>`;
/** Things side by side in one line (patterns, sums, pairs). Text parts go in as '<b>+</b>'. */
export const row = (...parts) => `<span class="kit-mix">${parts.join('')}</span>`;
/** Where is the bee? pos = in | on | under | next | between | behind | front (bee and honeypot placed by CSS). */
export function scene(pos) {
  const pot = '<img class="sc-pot" src="/assets/images/common/honeypot.webp" alt="" draggable="false">';
  const bee = '<img class="sc-bee" src="/assets/images/common/queen-bee.webp" alt="" draggable="false">';
  const label = { in: 'bee in the pot', on: 'bee on the pot', under: 'bee under the pot', next: 'bee next to the pot', between: 'bee between two pots', behind: 'bee behind the pot', front: 'bee in front of the pot' }[pos] || pos;
  return `<span class="kit-scene pos-${pos}" role="img" aria-label="${label}">${pos === 'between' ? pot + bee + pot : pot + bee}</span>`;
}

// ── The lesson ──
export function makeLesson(spec) {
  const stageKeys = Object.keys(spec.stages);
  const child = typeof sessionStorage !== 'undefined' ? getActiveChild() : { id: 'guest' };
  const buddy = () => { try { return buddyByName(getPrefs(child.id).buddy); } catch (e) { return 'Biscuit'; } };
  const fill = (t) => String(t ?? '').replace(/\{buddy\}/g, buddy());

  const st = (stage) => spec.stages[stage] || spec.stages[stageKeys[0]];
  const item = (key, stage) => st(stage).items.find(i => String(i.key) === String(key))
    || stageKeys.map(s => spec.stages[s].items.find(i => String(i.key) === String(key))).find(Boolean) || st(stage).items[0];
  // The story of the sitting this item belongs to: the first story placed at or after the item (else the last one).
  const storyFor = (key, stage) => {
    const stories = st(stage).stories || [], keys = st(stage).items.map(i => String(i.key));
    if (!stories.length) return null;
    const at = keys.indexOf(String(key));
    return stories.find(s => keys.indexOf(String(s.after)) >= at) || stories[stories.length - 1];
  };

  const allKeys = [...new Set(stageKeys.flatMap(s => spec.stages[s].items.map(i => String(i.key))))];

  return {
    kit: true,
    practiceOnly: !!spec.practiceOnly,   // answers are practice, never graded in the parent view (Feelings & Friends)
    subject: spec.subject, lessonKey: spec.key, icon: spec.icon, colour: spec.colour,
    stages: Object.fromEntries(stageKeys.map(s => [s, { ...STAGE_META[s] }])),
    items: allKeys,
    uiStrings: { en: { pickItem: 'Pick one to look at', nextItem: 'Next →' } },

    getItems: (stage) => st(stage).items.map(i => String(i.key)),
    getItemLabel: (key) => { const it = stageKeys.map(s => spec.stages[s].items.find(i => String(i.key) === String(key))).find(Boolean); return it?.tab || it?.word || key; },
    getCards: () => [{}],
    renderCard(card, key, stage) {
      const it = item(key, stage);
      const words = it.back || it.word;
      return {
        emoji: `<div class="kit-card">${it.pic || ''}</div>`,
        label: it.showWord === false ? '' : it.word,
        frontSpeak: soundText(it.meet || it.word), autoSpeak: soundText(it.meet || it.word),
        speakParts: hasSound(it.meet) ? soundParts(it.meet) : null,
        backHtml: `<div class="kit-back"><div class="kit-back-pic">${it.backPic || it.pic || ''}</div><div class="kit-back-words">${esc(words)}</div>` +
          `<button class="card-back-speak" type="button" data-speak="${esc(soundText(it.backSay || it.meet || words))}" aria-label="Listen">🔊</button></div>`,
      };
    },

    buildQuiz(key, stage) {
      const it = item(key, stage);
      if (Array.isArray(it.quiz)) return it.quiz.map(q => typeof q === 'function' ? q() : q);
      // No questions written for this item: "Find the cow." among the other pictures of this stage.
      const others = shuffle(st(stage).items.filter(o => o !== it && o.pic && o.find !== false)).slice(0, 3);
      if (!it.pic || it.find === false || !others.length) return [];
      return [find(it.findQ || `Find the ${String(it.word).toLowerCase()}.`, [opt(it.pic, it.word), ...others.map(o => opt(o.pic, o.word))])];
    },

    getChips(key, stage) {
      const it = item(key, stage);
      let rows = it.chips && it.chips.length ? [...it.chips] : [...(spec.fallbackChips || [])];
      // Every card has 4 to 6 chips: extra lines for this card go in before the last (cheer) chip,
      // then the subject's fallback lines and the safe lines fill any gap.
      const extra = MORE_CHIPS[spec.key]?.[stage]?.[key] || [];
      if (extra.length) rows.splice(Math.max(rows.length - 1, 0), 0, ...extra);
      for (const r of [...(spec.fallbackChips || []), ...SAFE_CHIPS]) {
        if (rows.length >= 4) break;
        if (!rows.some(x => x[1] === r[1] || x[0] === r[0])) rows.splice(Math.max(rows.length - 1, 0), 0, r);
      }
      rows = rows.slice(0, 6);
      // A line with sounds in it ([s]) is spoken in parts, so a recorded sound can be used.
      return rows.map(([icon, line, then]) => hasSound(line) ? { icon, parts: soundParts(fill(line)), then } : { icon, say: fill(line), then });
    },

    // Story-first lessons (spec.storyFirst, the Stories subject): each item carries its own story
    // { text, pic?, pics?: [one per sentence], predict?: { after, question, options }, question }.
    storyFirst: !!spec.storyFirst,
    tapWords: (stage) => !!spec.tapWords?.includes(stage),
    getStory: (key, stage) => { const s = spec.storyFirst ? item(key, stage).story : storyFor(key, stage); return s ? esc(fill(s.text)) : ''; },
    getStoryIllustration: (key, stage) => spec.storyFirst ? (item(key, stage).story?.pic || item(key, stage).pic || '') : storyFor(key, stage)?.pic || '',
    getStoryPictures: (key, stage) => spec.storyFirst ? (item(key, stage).story?.pics || null) : null,
    getStoryPredict: (key, stage) => {
      const q = spec.storyFirst ? item(key, stage).story?.predict : null; if (!q) return null;
      return { ...q, question: fill(q.question), options: shuffle(q.options) };
    },
    getStoryQuestion: (key, stage) => {
      const q = (spec.storyFirst ? item(key, stage).story : storyFor(key, stage))?.question; if (!q) return null;
      return { ...q, question: fill(q.question), options: shuffle(q.options) };
    },
    /** Buzz's line for this subject and stage: 'welcome' | 'intro' | 'celebrate' | 'bye' (js/lessons/lines.js). */
    getLine: (name, stage) => LINES[spec.key]?.[stage]?.[name] || '',
    /** The same line in a helper language ('' when there is no draft yet: the engine then speaks the English). */
    getLineIn: (name, stage, lang) => LINES_T[lang]?.[LINES[spec.key]?.[stage]?.[name]] || '',
    getChallenge: (key, stage) => {
      return storyFor(key, stage)?.challenge || '';
    },
    /** Ideas for the grown-up (shown on the child's progress page later). */
    grownUpIdeas: (stage) => (st(stage).stories || []).map(s => s.grownUp).filter(Boolean),

    getItemTitle: (key) => item(key).word,
    getItemDisplayName: (key) => String(item(key).word).toLowerCase(),
    getProgressLabel: (key) => `${item(key).word}: progress`,
    getItemBadge(key, stage) { const k = this.getItems(stage); return `${k.indexOf(String(key)) + 1} of ${k.length}`; },
    getWorksheetTitle: () => `${spec.subject} activity`,
    getItemEmoji: () => spec.icon,
    getItemImage: (key) => { const m = /src="([^"]+)"/.exec(item(key).pic || ''); return m ? { src: m[1], alt: item(key).word } : null; },
    getQuickPrompts: () => [],
    getGreeting: (key) => `This is the card for <strong>${esc(item(key).word)}</strong>. In your child's own screen, the buddy reads everything out loud.`,
    getBuzzPrompt: () => '',
    renderWorksheet: () => '',
  };
}

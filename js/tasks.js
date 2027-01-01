// js/tasks.js — extra quiz task types for the lesson engine (Dec 2026).
//
// The engine already has "choice" and "count". These six come from the curriculum framework
// (project files, content/00-framework.md, Section 3). Every task is tap-only (D8), speaks what it
// shows, and never leaves a child stuck: after two misses the task shows the answer itself.
//
//   build: { type:'build', question, count, item | items:[html,…] }
//          "Put 3 pots in the jar": tap a pot to add one, tap one in the jar to take it out, tap ✓ when ready.
//   flash: { type:'flash', question, count, show?, ms?, options? }
//          Dots are shown for 2 seconds, then covered; the child picks how many (👀 shows them again).
//   sort:  { type:'sort', question, groups:[{ key, e, l }], items:[{ e, l, g }] }
//          One picture at a time lights up; the child taps the group it belongs to.
//   order: { type:'order', question, items:[{ e, l }] }   items are given in the RIGHT order
//          The child taps what comes first, then next, and so on.
//   beat:  { type:'beat', question, syllables:['ba','na','na'], word?, image? }  one drum tap per syllable
//          { type:'beat', question, beats:8, tempo?:80 }                          tap along with the pulse
//   move:  { type:'move', question, image? }   off-screen action; nothing is checked, the child taps ✓ when done.
//
// A task gets (q, host, api). api = { stage, kid, speak(text), miss(), finish(firstTry, word), choices(options, onDone) }.

const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const shuffled = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const shake = (e) => { e.classList.remove('t-shake'); void e.offsetWidth; e.classList.add('t-shake'); };
const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const word = (n) => WORDS[n] ?? String(n);

/** Dice-style dots for 1–6, rows of five above that (drawn, no image needed). */
export function dots(n, cls = '') {
  const DICE = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  if (DICE[n]) {
    return `<span class="t-dots t-dice ${cls}" role="img" aria-label="${n} dots">` +
      Array.from({ length: 9 }, (_, i) => `<i${DICE[n].includes(i) ? ' class="on"' : ''}></i>`).join('') + '</span>';
  }
  return `<span class="t-dots t-rows ${cls}" role="img" aria-label="${n} dots">` + '<i class="on"></i>'.repeat(n) + '</span>';
}

/** n dots in one line (the same amount as a dice pattern, laid out differently). */
export const dotLine = (n) => `<span class="t-dots t-line" role="img" aria-label="${n} dots">` + '<i class="on"></i>'.repeat(n) + '</span>';

/** A ten-frame with n counters (a second colour from position `split` on, for number bonds). */
export function frame(n, split = null, cls = '') {
  const cells = Array.from({ length: n > 10 ? 20 : 10 }, (_, i) =>
    `<i class="${i < n ? (split != null && i >= split ? 'on b' : 'on') : ''}"></i>`).join('');
  return `<span class="t-frame ${cls}" role="img" aria-label="${n}">${cells}</span>`;
}

// ── BUILD ──
function build(q, host, api) {
  const target = Math.max(1, Math.min(12, Number(q.count) || 1));
  const kinds = Array.isArray(q.items) && q.items.length ? q.items : [q.item || '🍯'];
  const jar = el('div', 't-jar'); jar.setAttribute('aria-live', 'polite'); jar.dataset.target = String(target);
  const tray = el('div', 't-supply');
  const ok = el('button', 't-ok', '✓'); ok.type = 'button'; ok.setAttribute('aria-label', lab(api, 'Ready'));
  let misses = 0, done = false;
  const n = () => jar.children.length;
  const add = (html) => {
    if (done || n() >= 12) return;
    const b = el('button', 't-in', html); b.type = 'button'; b.setAttribute('aria-label', lab(api, 'Take one out'));
    b.addEventListener('click', () => { if (done) return; b.remove(); api.speak(word(n())); });
    jar.appendChild(b); api.speak(word(n()));
  };
  kinds.forEach(html => {
    const b = el('button', 't-add', html + '<span class="t-plus">+</span>'); b.type = 'button'; b.setAttribute('aria-label', lab(api, 'Add one'));
    b.addEventListener('click', () => add(html)); tray.appendChild(b);
  });
  const finish = (first) => { done = true; host.classList.add('t-done'); ok.disabled = true; api.finish(first, word(target)); };
  ok.addEventListener('click', () => {
    if (done) return;
    if (n() === target) return finish(misses === 0);
    misses++; shake(jar);
    if (misses >= 2) {                       // show it: the jar is set to the right amount
      while (n() > target) jar.lastChild.remove();
      while (n() < target) jar.appendChild(el('span', 't-in t-ghost', kinds[0]));
      return finish(false);
    }
    api.miss(`That is ${word(n())}. We need ${word(target)}.`);
  });
  host.append(jar, tray, ok);
}

// ── FLASH ──
function flash(q, host, api) {
  const n = Number(q.count) || 1, ms = q.ms || 2000;
  const stage = el('div', 't-flash');
  const pic = el('div', 't-flash-pic', q.show || dots(n));
  const again = el('button', 't-look', '👀'); again.type = 'button'; again.setAttribute('aria-label', lab(api, 'Look again'));
  stage.append(pic, again);
  let timer = null;
  const show = () => { clearTimeout(timer); stage.classList.add('showing'); timer = setTimeout(() => stage.classList.remove('showing'), ms); };
  again.addEventListener('click', show);
  const opts = q.options || shuffled([n, n === 1 ? 3 : n - 1, n + 1, n + 2].map(x => ({ e: String(x), l: String(x), c: x === n })));
  const row = el('div', 't-choices');
  host.append(stage, row);
  api.choices(opts, row, () => { clearTimeout(timer); stage.classList.add('showing', 't-done'); });
  setTimeout(show, 900);                     // after the question has started
}

// ── SORT ──
function sort(q, host, api) {
  const bins = el('div', 't-bins'), tray = el('div', 't-tray');
  const items = shuffled(q.items || []);
  let misses = 0, cur = null;
  const pick = (card) => { tray.querySelectorAll('.t-card').forEach(c => c.classList.toggle('sel', c === card)); cur = card; if (card) api.speak(card.dataset.l); };
  const next = () => {
    const left = tray.querySelector('.t-card');
    if (!left) { host.classList.add('t-done'); return api.finish(misses === 0); }
    pick(left);
  };
  items.forEach(it => {
    const c = el('button', 't-card', it.e); c.type = 'button'; c.dataset.g = it.g; c.dataset.l = it.l || ''; c.dataset.miss = '0';
    c.setAttribute('aria-label', it.l || ''); c.addEventListener('click', () => { if (c.parentNode === tray) pick(c); });
    tray.appendChild(c);
  });
  (q.groups || []).forEach(g => {
    const b = el('button', 't-bin', `<span class="t-bin-head">${g.e || ''}<b>${g.l || ''}</b></span><span class="t-bin-in"></span>`);
    b.type = 'button'; b.dataset.key = g.key; b.setAttribute('aria-label', g.l || '');
    const drop = (card) => { card.classList.remove('sel'); card.disabled = true; b.querySelector('.t-bin-in').appendChild(card); };
    b.addEventListener('click', () => {
      if (!cur) return;
      if (cur.dataset.g === g.key) { const c = cur; cur = null; drop(c); setTimeout(next, 500); return; }
      misses++; shake(b);
      const m = Number(cur.dataset.miss) + 1; cur.dataset.miss = String(m);
      if (m >= 2) {                           // show it: the picture goes to its own group
        const c = cur; cur = null;
        const right = bins.querySelector(`.t-bin[data-key="${CSS.escape(c.dataset.g)}"]`);
        right?.querySelector('.t-bin-in').appendChild(c); c.classList.remove('sel'); c.disabled = true;
        setTimeout(next, 700);
      } else api.miss();
    });
    bins.appendChild(b);
  });
  host.append(bins, tray);
  setTimeout(next, 1400);                    // let the question be heard first
}

/** What a screen reader says for a task button, in the helper language when the engine has it. */
const lab = (api, en) => api.label?.(en) || en;

// ── ORDER ──
function order(q, host, api) {
  const list = q.items || [];
  const slots = el('div', 't-slots'), tray = el('div', 't-tray');
  list.forEach((_, i) => slots.appendChild(el('span', 't-slot', `<b>${i + 1}</b>`)));
  let at = 0, misses = 0, slotMiss = 0;
  shuffled(list.map((it, i) => ({ ...it, i }))).forEach(it => {
    const c = el('button', 't-card', it.e); c.type = 'button'; c.dataset.i = String(it.i); c.setAttribute('aria-label', it.l || '');
    c.addEventListener('click', () => {
      if (c.parentNode !== tray) return;
      if (it.i === at) {
        tray.querySelectorAll('.hint-pulse').forEach(x => x.classList.remove('hint-pulse'));
        slots.children[at].appendChild(c); c.disabled = true; at++; slotMiss = 0;
        // it.tell: a phrase about this step (a story moment), said in the helper language when there is a draft.
        if (it.tell) api.speak(it.tell, true); else if (it.l) api.speak(it.l);
        if (at >= list.length) { host.classList.add('t-done'); setTimeout(() => api.finish(misses === 0), 600); }
        return;
      }
      misses++; slotMiss++; shake(c);
      if (slotMiss >= 2) tray.querySelector(`.t-card[data-i="${at}"]`)?.classList.add('hint-pulse');
      else api.miss();
    });
    tray.appendChild(c);
  });
  host.append(slots, tray);
}

// ── BEAT ──
function beat(q, host, api) {
  const syl = Array.isArray(q.syllables) && q.syllables.length ? q.syllables : null;
  const total = syl ? syl.length : Math.max(2, Number(q.beats) || 8);
  const wrap = el('div', 't-beat');
  if (q.image) wrap.appendChild(el('div', 't-beat-pic', q.image));
  const lights = el('div', 't-lights'); lights.setAttribute('aria-live', 'polite');
  const drum = el('button', 't-drum', '<img src="/assets/images/things/drum.webp" alt="" class="lh-pic">'); drum.type = 'button'; drum.setAttribute('aria-label', lab(api, 'Tap the drum'));
  if (!syl) drum.style.setProperty('--beat', (60 / (q.tempo || 80)).toFixed(2) + 's');
  drum.classList.toggle('pulse', !syl);
  let k = 0;
  drum.addEventListener('click', () => {
    if (k >= total) return;
    drum.classList.remove('hit'); void drum.offsetWidth; drum.classList.add('hit');
    lights.appendChild(el('i', 'on')); k++;
    if (syl) api.speak(syl[k - 1]);
    if (k >= total) {
      drum.classList.remove('pulse'); host.classList.add('t-done');
      setTimeout(() => api.finish(true, syl ? `${q.word || syl.join('')}. ${word(total)} ${total === 1 ? 'clap' : 'claps'}` : ''), syl ? 900 : 300);
    }
  });
  wrap.append(lights, drum);
  host.appendChild(wrap);
}

// ── MOVE ──
function move(q, host, api) {
  const wrap = el('div', 't-move');
  if (q.image) wrap.appendChild(el('div', 't-move-pic', q.image));
  const ok = el('button', 't-ok t-ok-big', '✓'); ok.type = 'button'; ok.setAttribute('aria-label', lab(api, 'Done')); ok.disabled = true;
  setTimeout(() => { ok.disabled = false; }, 2500);       // time to hear it and have a go
  ok.addEventListener('click', () => { ok.disabled = true; host.classList.add('t-done'); api.finish(true); });
  wrap.appendChild(ok); host.appendChild(wrap);
}

export const TASKS = { build, flash, sort, order, beat, move };

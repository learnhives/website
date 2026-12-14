// js/progress-store.js — per-child progress, kept in this browser for now.
//
// Why: progress used to be stored per browser, so two children on one iPad shared stars
// (legal register C26). Every key now carries the child's id.
// Later: the same functions will read/write the Supabase tables `lesson_progress` and
// `lesson_sessions` (legal register Section 4, decision D2) once they exist.
// Stored per item: seen cards, answered questions, story done, completed, timestamp, which questions were
// right first time, and the dates (up to 5) when all of them were.
// Stored per day: active seconds in Kid Mode. Nothing else (no names in keys, no free text).

const ACTIVE_KEY = 'lh_active_child';
const PREFIX     = 'lh_p_';
const MIN_PREFIX = 'lh_min_';

const safe = (s) => String(s ?? '').replace(/[^A-Za-z0-9-]/g, '');

// ── Change notices ── js/cloud.js listens and copies each change to the family's account (Supabase),
// so another device shows the same progress and settings. This file itself never talks to the network.
const listeners = [];
export function onStoreChange(fn) { listeners.push(fn); }
export function notify(kind, detail) { for (const fn of listeners) { try { fn(kind, detail); } catch (e) {} } }

/** The child the parent handed the device to (set by the dashboard). */
export function getActiveChild() {
  try {
    const c = JSON.parse(sessionStorage.getItem(ACTIVE_KEY) || 'null');
    if (c && safe(c.id)) return { id: safe(c.id), name: String(c.name || ''), stage: c.stage || null };
  } catch (e) {}
  return { id: 'guest', name: '', stage: null };
}

export function setActiveChild(child) {
  try {
    sessionStorage.setItem(ACTIVE_KEY, JSON.stringify({
      id: safe(child.id), name: String(child.name || ''), stage: child.stage || null,
    }));
  } catch (e) {}
}

export function itemKey(childId, lesson, item, stage) {
  return `${PREFIX}${safe(childId)}_${safe(lesson)}_${safe(item)}_${safe(stage)}`;
}

export function readItem(childId, lesson, item, stage) {
  try { return JSON.parse(localStorage.getItem(itemKey(childId, lesson, item, stage)) || 'null'); }
  catch (e) { return null; }
}

export function writeItem(childId, lesson, item, stage, data) {
  const row = { ...data, ts: Date.now() };
  try { localStorage.setItem(itemKey(childId, lesson, item, stage), JSON.stringify(row)); }
  catch (e) {}
  notify('item', { childId: safe(childId), lesson, item: String(item), stage, data: row });
}
/** Store a row that came from the account (keeps its own time, tells nobody). */
export function putItemFromCloud(childId, lesson, item, stage, row) {
  try { localStorage.setItem(itemKey(childId, lesson, item, stage), JSON.stringify(row)); } catch (e) {}
}

const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Add active Kid Mode seconds to today's total for this child. */
export function addActiveSeconds(childId, secs) {
  if (!(secs > 0)) return;
  const k = `${MIN_PREFIX}${safe(childId)}_${dayKey()}`;
  let total = 0;
  try { total = (parseInt(localStorage.getItem(k), 10) || 0) + Math.round(secs); localStorage.setItem(k, String(total)); }
  catch (e) {}
  notify('minutes', { childId: safe(childId), day: dayKey(), seconds: total });
}
export function secondsOn(childId, day) {
  try { return parseInt(localStorage.getItem(`${MIN_PREFIX}${safe(childId)}_${day}`), 10) || 0; } catch (e) { return 0; }
}
export function putSecondsFromCloud(childId, day, seconds) {
  try { localStorage.setItem(`${MIN_PREFIX}${safe(childId)}_${day}`, String(Math.max(secondsOn(childId, day), seconds || 0))); } catch (e) {}
}

/** Active Kid Mode seconds today (for the daily limit). */
export function todaySeconds(childId) {
  try { return parseInt(localStorage.getItem(`${MIN_PREFIX}${safe(childId)}_${dayKey()}`), 10) || 0; }
  catch (e) { return 0; }
}
export const today = () => dayKey();

/**
 * Practice record in plain rules (no scoring model): 'secure' = every question right first time on two
 * different days; 'practising' = started; 'notyet' = not started. (Legal register Section 4.)
 */
export function itemStatus(d) {
  if (!d) return 'notyet';
  if (new Set(d.ftDays || []).size >= 2) return 'secure';
  return 'practising';
}

/** Everything the parent view needs for one child. */
export function childSummary(childId, days = 7) {
  const id = safe(childId);
  const lessons = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || !k.startsWith(`${PREFIX}${id}_`)) continue;
      const [lesson, item, stage] = k.slice(PREFIX.length + id.length + 1).split('_');
      let d = null; try { d = JSON.parse(localStorage.getItem(k)); } catch (e) {}
      if (!d) continue;
      (lessons[lesson] ||= {})[item] = { stage, completed: !!d.completed, storyDone: !!d.storyDone,
        seen: (d.seenCards || []).length, answered: (d.answeredQuestions || []).length, ts: d.ts || 0,
        status: itemStatus(d) };
    }
  } catch (e) {}
  const minutes = [];
  for (let n = days - 1; n >= 0; n--) {
    const d = new Date(); d.setDate(d.getDate() - n);
    let s = 0; try { s = parseInt(localStorage.getItem(`${MIN_PREFIX}${id}_${dayKey(d)}`), 10) || 0; } catch (e) {}
    minutes.push({ day: dayKey(d), minutes: Math.round(s / 60) });
  }
  return { lessons, minutes };
}

// ── Per-child choices made by the parent in Settings (buddy, scene) ──
const PREFS_PREFIX = 'lh_prefs_';
export function getPrefs(childId) {
  try { return { buddy: null, scene: 'auto', ...JSON.parse(localStorage.getItem(PREFS_PREFIX + safe(childId)) || '{}') }; }
  catch (e) { return { buddy: null, scene: 'auto' }; }
}
export function setPrefs(childId, prefs) {
  const next = { ...getPrefs(childId), ...prefs, _ts: Date.now() };
  try { localStorage.setItem(PREFS_PREFIX + safe(childId), JSON.stringify(next)); } catch (e) {}
  notify('prefs', { childId: safe(childId), prefs: next });
}
export function putPrefsFromCloud(childId, prefs) {
  try { localStorage.setItem(PREFS_PREFIX + safe(childId), JSON.stringify({ ...getPrefs(childId), ...prefs })); } catch (e) {}
}

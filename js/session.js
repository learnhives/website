// js/session.js — a child's session: how much, how long, and where to pick up again.
// Numbers come from docs/pedagogy-rubric.md (Stages and limits, Sessions). The engine enforces them.

import { readItem, getPrefs, todaySeconds, notify } from './progress-store.js';

/** New items, review items and minutes for one sitting, by stage. */
export const SESSION = {
  seedling: { items: 3, review: 1, minutes: 5 },
  sprout:   { items: 4, review: 1, minutes: 7 },
  blossom:  { items: 5, review: 2, minutes: 10 },
  bloom:    { items: 6, review: 2, minutes: 12 },
};
/** Answer choices per question, by stage. */
export const CHOICES = { seedling: 2, sprout: 3, blossom: 3, bloom: 4 };

export const CAP_DEFAULT = 20, CAP_MIN = 10, CAP_MAX = 60;   // minutes a day (parent sets it in Settings)
const EXTRA = 'lh_extra_';
const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const safe = s => String(s ?? '').replace(/[^A-Za-z0-9-]/g, '');

export function capMinutes(childId) {
  const c = Number(getPrefs(childId).cap);
  return Number.isFinite(c) && c > 0 ? Math.min(CAP_MAX, Math.max(CAP_MIN, Math.round(c))) : CAP_DEFAULT;
}
function extraMinutes(childId) {
  try { return parseInt(localStorage.getItem(`${EXTRA}${safe(childId)}_${day()}`), 10) || 0; } catch (e) { return 0; }
}
export function extraOn(childId, dayStr) {
  try { return parseInt(localStorage.getItem(`${EXTRA}${safe(childId)}_${dayStr}`), 10) || 0; } catch (e) { return 0; }
}
/** A grown-up (after the PIN) gives a little more time today. */
export function grantExtra(childId, minutes = 10) {
  const total = extraMinutes(childId) + minutes;
  try { localStorage.setItem(`${EXTRA}${safe(childId)}_${day()}`, String(total)); } catch (e) {}
  notify('extra', { childId: safe(childId), day: day(), minutes: total });
}
export function putExtraFromCloud(childId, dayStr, minutes) {
  try { const k = `${EXTRA}${safe(childId)}_${dayStr}`; localStorage.setItem(k, String(Math.max(parseInt(localStorage.getItem(k), 10) || 0, minutes || 0))); } catch (e) {}
}
export function minutesLeftToday(childId) {
  return capMinutes(childId) + extraMinutes(childId) - todaySeconds(childId) / 60;
}
export function capReached(childId) { return minutesLeftToday(childId) <= 0; }

/**
 * What this sitting holds: one warm-up item the child already finished (the one practised longest ago),
 * then the next new items in order, then any other review items. Picks up after the last finished item.
 * When everything is finished, the sitting is review only.
 */
export function planSession(childId, lessonKey, items, stage) {
  const plan = SESSION[stage] || SESSION.sprout;
  const keys = items.map(String);
  const state = keys.map(k => ({ key: k, d: readItem(childId, lessonKey, k, stage) }));
  const fresh = state.filter(s => !s.d?.completed).slice(0, plan.items).map(s => ({ key: s.key, review: false }));
  const doneOldestFirst = state.filter(s => s.d?.completed).sort((a, b) => (a.d.ts || 0) - (b.d.ts || 0));
  const reviewCount = fresh.length ? plan.review : plan.items;
  const review = doneOldestFirst.slice(0, reviewCount).map(s => ({ key: s.key, review: true }));
  return [...review.slice(0, 1), ...fresh, ...review.slice(1)];
}

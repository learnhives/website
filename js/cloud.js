// js/cloud.js — keeps a child's progress, minutes and settings in the family's account (Supabase),
// so the iPad shows what was done on the phone (Abhi, 13 Dec 2026).
//
// How it works: the device copy (js/progress-store.js) stays the working copy, so lessons never wait for
// the network and keep working offline. This file (1) pulls the account's rows into the device copy when a
// page opens, and (2) pushes each change up a moment after it happens. Newest change wins per item.
// Only real children (uuid ids from the `children` table) of a logged-in parent sync; the preview's
// pretend family and guests stay on the device. Tables and access rules: supabase/schema.sql.
// What is sent: legal register Section 4 (progress per item, minutes per day, buddy / scene / language / limit).

import { SUPABASE_URL, SUPABASE_KEY } from './supabase-config.js';
import { onStoreChange, readItem, putItemFromCloud, putSecondsFromCloud, putPrefsFromCloud, getPrefs, secondsOn } from './progress-store.js';
import { putExtraFromCloud, extraOn } from './session.js';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const BUDDIES = ['Biscuit', 'Mittens', 'Clover', 'Puddles', 'Bamboo', 'Coco'];
const SCENES = ['auto', 'pollen', 'petals', 'bubbles', 'leaves', 'rain', 'snow'];
const STAGES = ['seedling', 'sprout', 'blossom', 'bloom'];
const isDay = d => /^\d{4}-\d{2}-\d{2}$/.test(d);

let _db = null;
/** One shared client. Pass the page's own client so there is a single login state. null = cannot sync. */
export function useClient(db) { if (db) _db = db; return _db; }
function client() {
  if (_db) return _db;
  try { if (window.supabase?.createClient) _db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY); } catch (e) {}
  return _db;
}
let _signedIn = null;
async function signedIn() {
  if (_signedIn != null) return _signedIn;
  try { const { data } = await client().auth.getSession(); _signedIn = !!data?.session; } catch (e) { _signedIn = false; }
  return _signedIn;
}
const can = id => UUID.test(String(id || '')) && !!client();
const range = n => Array.from({ length: Math.max(0, Math.min(50, n | 0)) }, (_, i) => i);

// ── PULL: account -> device ──────────────────────────────────────────────────────────────────
function mergeItem(childId, r) {
  if (!STAGES.includes(r.stage)) return;
  const local = readItem(childId, r.lesson, r.item, r.stage);
  const remoteTs = Date.parse(r.updated_at) || 0;
  const days = [...new Set([...(local?.ftDays || []), ...((r.ft_days || []).map(String))])].filter(isDay).sort().slice(-5);
  if (local && (local.ts || 0) >= remoteTs) {
    // The device is newer: keep it, but never lose a finished item or a "right first time" day from the account.
    if ((r.completed && !local.completed) || days.length !== (local.ftDays || []).length) {
      putItemFromCloud(childId, r.lesson, r.item, r.stage, { ...local, completed: local.completed || !!r.completed, ftDays: days });
    }
    return;
  }
  putItemFromCloud(childId, r.lesson, r.item, r.stage, {
    seenCards: range(Math.max(r.seen_cards, (local?.seenCards || []).length)),
    answeredQuestions: range(Math.max(r.answered, (local?.answeredQuestions || []).length)),
    storyDone: !!r.story_done || !!local?.storyDone,
    completed: !!r.completed || !!local?.completed,
    firstTry: Array.isArray(r.first_try) ? r.first_try : [],
    ftDays: days,
    ts: remoteTs,
  });
}

/** Bring one child's rows from the account into this device. Quietly does nothing if it cannot. */
export async function pullChild(childId) {
  if (!can(childId) || !(await signedIn())) return false;
  const db = client();
  try {
    const since = new Date(Date.now() - 14 * 864e5).toISOString().slice(0, 10);
    const [prog, sess, sett] = await Promise.all([
      db.from('lesson_progress').select('lesson,item,stage,seen_cards,answered,story_done,completed,first_try,ft_days,updated_at').eq('child_id', childId),
      db.from('lesson_sessions').select('day,active_seconds,extra_minutes').eq('child_id', childId).gte('day', since),
      db.from('child_settings').select('buddy,scene,helper_lang,daily_limit,updated_at').eq('child_id', childId).maybeSingle(),
    ]);
    (prog.data || []).forEach(r => mergeItem(childId, r));
    (sess.data || []).forEach(r => {
      if (!isDay(r.day)) return;
      const localSecs = secondsOn(childId, r.day);
      putSecondsFromCloud(childId, r.day, r.active_seconds);
      putExtraFromCloud(childId, r.day, r.extra_minutes);
      if (localSecs > (r.active_seconds || 0)) queue('minutes', { childId, day: r.day, seconds: localSecs });
    });
    const s = sett.data, mine = getPrefs(childId);
    if (s && (Date.parse(s.updated_at) || 0) > (mine._ts || 0)) {
      putPrefsFromCloud(childId, { buddy: BUDDIES.includes(s.buddy) ? s.buddy : null, scene: SCENES.includes(s.scene) ? s.scene : 'auto',
        lang: s.helper_lang || 'en', cap: s.daily_limit || 20, _ts: Date.parse(s.updated_at) || 0 });
    } else if (mine._ts && (!s || mine._ts > (Date.parse(s.updated_at) || 0))) {
      queue('prefs', { childId, prefs: mine });      // set on this device before the account knew: send it up
    }
    return !prog.error && !sess.error && !sett.error;
  } catch (e) { return false; }
}

/** Pull several children, but never hold a page up for long. */
export function pullChildren(ids, waitMs = 2500) {
  const all = Promise.all((ids || []).map(pullChild)).catch(() => {});
  return Promise.race([all, new Promise(r => setTimeout(r, waitMs))]);
}

// ── PUSH: device -> account ──────────────────────────────────────────────────────────────────
const pending = new Map();     // latest change per row wins; sent in one go a moment later
let timer = null;
function queue(kind, d) {
  if (!can(d.childId)) return;
  const key = kind === 'item' ? `i|${d.childId}|${d.lesson}|${d.item}|${d.stage}`
    : kind === 'prefs' ? `p|${d.childId}` : `s|${d.childId}|${d.day}`;
  pending.set(key, kind === 'minutes' || kind === 'extra' ? { kind: 'session', d: { childId: d.childId, day: d.day } } : { kind, d });
  clearTimeout(timer); timer = setTimeout(flush, 1500);
}

export async function flush() {
  clearTimeout(timer);
  if (!pending.size || !client() || !(await signedIn())) return;
  const entries = [...pending.entries()]; pending.clear();
  const batch = entries.map(e => e[1]);
  const db = client(), now = new Date().toISOString();
  const items = [], sessions = [], prefs = [];
  for (const { kind, d } of batch) {
    if (kind === 'item' && STAGES.includes(d.stage)) {
      const x = d.data || {};
      const seen = (x.seenCards || []).length, ans = (x.answeredQuestions || []).length;
      items.push({ child_id: d.childId, lesson: String(d.lesson), item: String(d.item), stage: d.stage,
        seen_cards: Math.min(seen, 50), answered: Math.min(ans, 50), story_done: !!x.storyDone, completed: !!x.completed,
        stars: (x.storyDone ? 1 : 0) + (seen > 0 ? 1 : 0) + (x.completed ? 1 : 0),
        first_try: (x.firstTry || []).filter(Number.isInteger).slice(0, 20), ft_days: (x.ftDays || []).filter(isDay).slice(-5),
        updated_at: new Date(x.ts || Date.now()).toISOString() });
    } else if (kind === 'session' && isDay(d.day)) {
      // Always the device's current totals for that day (both columns, so a save never blanks one of them).
      sessions.push({ child_id: d.childId, day: d.day,
        active_seconds: Math.min(86400, Math.max(0, secondsOn(d.childId, d.day))),
        extra_minutes: Math.min(120, Math.max(0, extraOn(d.childId, d.day))) });
    } else if (kind === 'prefs') {
      const p = d.prefs || {};
      prefs.push({ child_id: d.childId, buddy: BUDDIES.includes(p.buddy) ? p.buddy : null, scene: SCENES.includes(p.scene) ? p.scene : 'auto',
        helper_lang: /^[a-z]{2,3}$/.test(p.lang || '') ? p.lang : 'en',
        daily_limit: Math.min(60, Math.max(10, Number(p.cap) || 20)), updated_at: new Date(p._ts || Date.now()).toISOString() });
    }
  }
  const back = () => entries.forEach(([k, v]) => { if (!pending.has(k)) pending.set(k, v); });   // offline: try again later
  try {
    const jobs = [];
    if (items.length)    jobs.push(db.from('lesson_progress').upsert(items, { onConflict: 'child_id,lesson,item,stage' }));
    if (sessions.length) jobs.push(db.from('lesson_sessions').upsert(sessions, { onConflict: 'child_id,day' }));
    if (prefs.length)    jobs.push(db.from('child_settings').upsert(prefs, { onConflict: 'child_id' }));
    const res = await Promise.all(jobs);
    // supabase-js does not throw when a save fails (offline, expired login): it returns { error }.
    // Keep the batch so the next save sends it again (saves are upserts, so a repeat is harmless).
    if (res.some(r => r?.error)) { lastError = res.find(r => r?.error).error.message || 'error'; back(); }
    else lastError = null;
  } catch (e) { lastError = String(e?.message || e); back(); }
}
let lastError = null;
/** For the parent pages: null when the last save to the account worked. */
export function syncError() { return lastError; }

onStoreChange(queue);
// A page that is closing sends what it still holds.
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });
  addEventListener('pagehide', () => { flush(); });
}

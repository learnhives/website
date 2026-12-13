// js/speech.js — the one place the site speaks.
//
// - Lesson words are spoken in British English (en-GB); helper-language lines in that language's voice.
// - Slower for younger stages. Emojis are never read aloud.
// - If the device has no voice for a helper language, the English version of the line is spoken instead
//   (a Hindi sentence read by an English voice is noise).
// - Recorded clips win over the device voice: registerClips() maps a text to an audio file. That is how
//   Abhi's phonics recordings and the pre-made AI voice files plug in later, with no engine change.

import { langOf } from './lang.js';

const RATE = { seedling: 0.8, sprout: 0.85, blossom: 0.9, bloom: 0.95 };
const CLIPS = {};          // { 'en-GB': { 'cow': '/assets/audio/en/cow.mp3' } }
let current = null;        // playing Audio element, if any
let token = 0;             // bumps on every say()/stop() so an old queue stops itself

const synth = () => (typeof window !== 'undefined' && 'speechSynthesis' in window) ? window.speechSynthesis : null;

/** Text as it should be spoken: no emojis, no leftover symbols, single spaces. */
export function clean(text) {
  return String(text ?? '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{20E3}\u{1F3FB}-\u{1F3FF}]/gu, ' ')
    .replace(/[→←↑↓✓✔★☆•]/g, ' ')
    .replace(/\s+/g, ' ').trim();
}

function voices() { try { return synth()?.getVoices() || []; } catch (e) { return []; } }
const QUALITY = /natural|enhanced|premium|neural|google|siri/i;

/** Best installed voice for a tag like 'en-GB' or 'hi-IN'; null if the device has none for that language. */
export function voiceFor(tag) {
  const all = voices(); if (!all.length) return null;
  const want = tag.toLowerCase().replace('_', '-'), base = want.split('-')[0];
  const norm = v => v.lang.toLowerCase().replace('_', '-');
  const rank = list => list.sort((a, b) => (QUALITY.test(b.name) - QUALITY.test(a.name)) || (b.localService - a.localService))[0];
  return rank(all.filter(v => norm(v) === want)) || rank(all.filter(v => norm(v).split('-')[0] === base)) || null;
}
/** True when we know the device can speak this language (or can't tell yet). */
export function canSpeak(tag) { return !voices().length || !!voiceFor(tag); }

export function registerClips(tag, map) { CLIPS[tag] = { ...(CLIPS[tag] || {}), ...map }; }

export function stopSpeech() {
  token++;
  try { synth()?.cancel(); } catch (e) {}
  if (current) { try { current.pause(); } catch (e) {} current = null; }
}

/**
 * say('Cow', { stage }) · say({ text, lang: 'hi', fallback: 'English line' }) · say([part, part], opts)
 * opts: stage, rate, pitch, onpart(index), onend(). Returns false when nothing can be spoken.
 */
export function say(parts, opts = {}) {
  const list = (Array.isArray(parts) ? parts : [parts])
    .map(p => (typeof p === 'string' ? { text: p } : { ...p }))
    .map(p => {
      let tag = langOf(p.lang || 'en').speech;
      let text = clean(p.text);
      if (p.lang && p.lang !== 'en' && !canSpeak(tag) && p.fallback) { text = clean(p.fallback); tag = langOf('en').speech; }
      // p.clip: a recorded file for this part (e.g. a phonics sound); text is the spoken stand-in if it cannot play.
      return { text, tag, pitch: p.pitch, rate: p.rate, clip: p.clip, pause: p.pause };
    })
    .filter(p => p.text || p.clip);
  stopSpeech();
  const mine = token;
  const end = () => { if (mine === token) opts.onend?.(); };
  if (!list.length) { end(); return false; }
  let i = 0;
  const next = () => {
    if (mine !== token) return;
    if (i >= list.length) { end(); return; }
    const p = list[i]; opts.onpart?.(i); i++;
    const clip = p.clip || CLIPS[p.tag]?.[p.text.toLowerCase()];
    if (clip) {
      const a = new Audio(clip); current = a;
      let moved = false;
      const go = fn => { if (moved) return; moved = true; current = null; fn(); };
      a.onended = () => go(() => setTimeout(next, p.pause || 0));
      a.onerror = () => go(() => speakWithVoice(p, next));
      a.play().catch(() => go(() => speakWithVoice(p, next)));
      return;
    }
    speakWithVoice(p, next);
  };
  const speakWithVoice = (p, done) => {
    const s = synth();
    if (!s || !p.text) { done(); return; }
    try {
      const u = new SpeechSynthesisUtterance(p.text);
      const v = voiceFor(p.tag);
      if (v) u.voice = v;
      u.lang = v?.lang || p.tag;
      u.rate = p.rate ?? opts.rate ?? RATE[opts.stage] ?? 0.9;
      u.pitch = p.pitch ?? opts.pitch ?? 1;
      let fired = false;
      const once = () => { if (!fired) { fired = true; p.pause ? setTimeout(done, p.pause) : done(); } };
      u.onend = u.onerror = once;
      s.speak(u);
    } catch (e) { done(); }
  };
  next();
  return true;
}

// Some browsers load their voice list late; asking once makes it arrive.
try { synth()?.getVoices(); synth()?.addEventListener?.('voiceschanged', () => {}); } catch (e) {}

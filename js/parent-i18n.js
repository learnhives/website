// js/parent-i18n.js — the parent pages (My children, a child's progress, Settings) in the helper language.
//
// How it works: the pages are written in English. This module looks at the text on the page and swaps
// each piece it knows for the Hindi or Bengali line in js/i18n/parent.js, and keeps doing so when the
// page changes. Nothing is stored: the language is the helper language already chosen for the child
// (Settings). Lesson words, children's names and anything not in the list stay as they are.
import { applyLang, langOf } from './lang.js';
import { PARENT_STRINGS, PARENT_PATTERNS } from './i18n/parent.js';

let code = 'en', observer = null;
const original = new WeakMap();          // text node or element -> its English text / attributes
const ATTRS = ['aria-label', 'placeholder'];
const SKIP = 'script,style,.tab,.child-name,#childName,.kw-buddy,article .row > span,[data-no-t]';

/** English line -> the line in `lang` (or the same line when we have none). */
export function translate(text, lang = code) {
  const pack = PARENT_STRINGS[lang]; if (!pack) return text;
  const lead = text.match(/^\s*/)[0], tail = text.match(/\s*$/)[0], core = text.trim();
  if (!core) return text;
  let out = pack[core];
  if (out == null) for (const [re, make] of PARENT_PATTERNS) {
    const m = core.match(re); if (m) { const r = make[lang]?.(m, (s) => translate(s, lang)); if (r != null) { out = r; break; } }
  }
  if (out == null) {                     // "🔢 Numbers": a picture, then a line we know
    const m = core.match(/^([^\sA-Za-z0-9]+) (.+)$/u); if (m && pack[m[2]] != null) out = `${m[1]} ${pack[m[2]]}`;
  }
  return out == null ? text : lead + out + tail;
}

function doText(node) {
  const el = node.parentElement; if (!el || el.closest(SKIP)) return;
  // A text the page has just written is English again: remember it as the new original.
  const seen = original.get(node);
  if (!seen || node.nodeValue !== seen.shown) original.set(node, { en: node.nodeValue, shown: node.nodeValue });
  const rec = original.get(node);
  const next = code === 'en' ? rec.en : translate(rec.en);
  if (next !== node.nodeValue) node.nodeValue = next;
  rec.shown = next;
  if (next !== rec.en) applyLang(el, code); else if (el.lang && el.lang !== 'en' && el.childNodes.length === 1) applyLang(el, 'en');
}
function doAttrs(el) {
  if (el.closest(SKIP)) return;
  for (const a of ATTRS) { if (!el.hasAttribute(a)) continue;
    const key = original.get(el) || {}; const now = el.getAttribute(a);
    if (!key[a] || now !== key[a].shown) key[a] = { en: now, shown: now };
    const next = code === 'en' ? key[a].en : translate(key[a].en);
    if (next !== now) el.setAttribute(a, next);
    key[a].shown = next; original.set(el, key);
  }
}
function walk(root) {
  if (root.nodeType === 3) { doText(root); return; }
  if (root.nodeType !== 1 || root.matches('script,style')) return;
  doAttrs(root); root.querySelectorAll('[aria-label],[placeholder]').forEach(doAttrs);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
  nodes.forEach(doText);
}

/** Show the parent page in this language from now on ('en' puts the English back). */
export function setParentLang(lang) {
  code = PARENT_STRINGS[lang] ? lang : 'en';
  document.documentElement.lang = langOf(code).code;
  observer?.disconnect();
  walk(document.body);
  observer ||= new MutationObserver((list) => {
    observer.disconnect();
    for (const m of list) { if (m.type === 'characterData') doText(m.target); else if (m.type === 'attributes') doAttrs(m.target); else m.addedNodes.forEach(walk); }
    watch();
  });
  watch();
}
function watch() { observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS }); }

/** The page language for a family: the first child's helper language that is not English. */
export function familyLang(langs) { return langs.find(l => l && l !== 'en' && PARENT_STRINGS[l]) || 'en'; }

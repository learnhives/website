// js/lesson-engine.js — subject-agnostic lesson engine
// Usage: import { startLesson } from '../js/lesson-engine.js'; startLesson(config);
//
// What a lesson config can supply to the quiz (phase 1, Dec 2026):
//   buildQuiz(key, stage) -> [question, ...]. A question is one of:
//     choice (default): { question, image, options: [{ e, l, c, say }] }
//         question: 'text' or { en, hi, bn } · e: picture/emoji html · l: label · c: true on the right one
//         say: words to speak for this choice, or false for "do not read this choice out"
//         speak: [parts] a custom spoken prompt, e.g. phonics: ['Which one starts with', { clip: '/assets/audio/phonics/s.mp3', text: 'sss' }]
//                or blending: [{ clip: c.mp3, text: 'c', pause: 350 }, { clip: a.mp3, text: 'a', pause: 350 }, { clip: t.mp3, text: 't' }]
//     count: { type: 'count', question, count, item } tap each object once to count
//     build / flash / sort / order / beat / move: see js/tasks.js (each has its own fields)
//     any choice question may set read: true (READ tasks): the words are shown but only spoken after a first try
//   The engine trims choices to the stage's number (2 / 3 / 3 / 4), speaks the question, and records first-try.
//   getStory(key, stage) may return '' : that item has no story (stories belong to a sitting, not to every item)
//   getChallenge(key, stage) -> 'Find something red!' an off-screen idea spoken at the end of the sitting (optional)
//   renderCard(...) may return autoSpeak: 'Cow. Moo!' the meet line, spoken when the card opens in Kid Mode,
//       or speakParts: [parts] when the line holds recorded sounds (js/phonics.js); a chip may give parts too
//   getStoryQuestion(key, stage) -> { question, options } one picture question after the story (optional)
//   getChips(key, stage) -> [{ icon, say: { en, hi, bn }, then }] the buddy's tap chips for this item (optional)

import { getActiveChild, readItem, writeItem, addActiveSeconds, getPrefs, today } from './progress-store.js';
import { ensurePin, askPin, lock, isLocked } from './parent-lock.js';
import { mountWorld, setCalm, burst, buddySVG, buddyByName } from './kid-world.js';
import { say, stopSpeech, clean as cleanSpeech } from './speech.js';
import { helperLang, translator, applyLang, pick, pickedLang } from './lang.js';
import { KID_STRINGS } from './i18n/kid.js';
import { CHOICES, planSession, capReached } from './session.js';
import { TASKS } from './tasks.js';

export function startLesson(config) {

  // ── WHO IS LEARNING ── set by the parent dashboard ("Hand to <child>"); 'guest' otherwise.
  const CHILD = getActiveChild();
  const PREFS = getPrefs(CHILD.id);

  // ── SETTINGS (stage · lang · theme) ──
  // TODO: replace URL fallbacks with child's Supabase profile:
  //   const {data:p} = await db.from('children').select('stage,lang,theme').eq('id',childId).single()
  //   currentStage=p?.stage??_STAGES[0]; currentLang=p?.lang??'en'; currentTheme=p?.theme??'honey'
  const _params  = new URLSearchParams(location.search);
  // Opened from the child's Hive map (or the device is still locked to the child): Kid Mode only.
  const FROM_HIVE = _params.get('kid') === '1' || isLocked();
  const _STAGES  = Object.keys(config.stages);
  const _LANGS   = ['en'];
  const _THEMES  = ['honey','ocean'];
  let currentStage = _STAGES.includes(_params.get('stage')) ? _params.get('stage')
                   : _STAGES.includes(CHILD.stage) ? CHILD.stage : _STAGES[0];
  let currentLang  = _LANGS.includes(_params.get('lang'))   ? _params.get('lang')  : 'en';
  let currentTheme = _THEMES.includes(_params.get('theme')) ? _params.get('theme') : 'honey';

  // ── i18n ──
  // Subject-specific overrides live in config.uiStrings; these are generic fallbacks.
  const UI_STRINGS = {
    en: {
      backBtn:'← Dashboard',
      tabCards:'🃏 Cards', tabQuiz:'🎯 Quiz', tabStory:'📖 Story',
      printPack:'🖨️ Print Pack',
      ageStageLabel:'Age Stage',
      pickItem:'Pick one to learn',
      cardHint:'Tap to flip!',
      prevCard:'← Prev', nextCard:'Next →',
      nextQuestion:'Next Question →',
      listenBtn:'🔊 Listen', listenSpeaking:'🔊 Speaking...', finishStory:'I read it! ✅',
      wsPageTrace:'📝 Trace', wsPageDraw:'🎨 Draw', wsPageCircle:'🔵 Circle', wsPageMatch:'🔗 Match',
      printWorksheet:'🖨️ Print Worksheet',
      buzzName:'Buzz the Bee', buzzReady:'Ready to help!',
      modalTitle:'Amazing Work!', modalXP:'+50 Honey Points! 🍯',
      stayHere:'Stay Here', nextItem:'Next →',
      quizComplete:'🎉 Quiz complete! Great job!',
      feedbackCorrect:"Yes! That's right!",
      feedbackTryAgain:'Try again!',
      feedbackReveal:label=>`The answer is ${label}!`,
      buzzTired:'Bzzz! 🐝 My wings are a little tired — try again in a moment!',
    }
  };
  function t(key,...args){
    const str = config.uiStrings?.[currentLang]?.[key]
      ?? config.uiStrings?.en?.[key]
      ?? UI_STRINGS[currentLang]?.[key]
      ?? UI_STRINGS.en[key];
    return typeof str==='function'?str(...args):(str??key);
  }

  // ── HELPER LANGUAGE (Kid Mode) ──
  // Cards stay English. What is said around them uses the language the parent chose for this child.
  const HELPER = helperLang(CHILD.id);
  const _kt = translator(HELPER, KID_STRINGS);
  const _ktEn = translator('en', KID_STRINGS);
  const oneOf = v => Array.isArray(v) ? v[Math.floor(Math.random() * v.length)] : v;
  /** A Kid Mode line: { text (helper language), en (same line in English, used if the device has no voice) }. */
  function kline(key, ...args) {
    const v = _kt(key, ...args), e = _ktEn(key, ...args);
    const i = Array.isArray(v) ? Math.floor(Math.random() * v.length) : 0;
    return { text: Array.isArray(v) ? v[i] : v, en: Array.isArray(e) ? e[Math.min(i, e.length - 1)] : e };
  }
  const helperPart = l => ({ text: l.text, lang: HELPER, fallback: l.en });
  // One of Buzz's subject lines (welcome, intro, celebrate, bye) in the helper language; English when there is no draft.
  const subjectLine = (name) => { const en = config.getLine?.(name, currentStage) || ''; if (!en) return null;
    const t = HELPER !== 'en' ? config.getLineIn?.(name, currentStage, HELPER) : ''; return t ? { text: t, lang: HELPER, fallback: en, en } : { text: en, lang: 'en', en }; };
  /** Show a helper-language line in an element (right font and reading direction). */
  function showHelper(el, text) { if (!el) return; el.textContent = text; applyLang(el, HELPER); }
  // Lines inside the lesson (questions, challenges, chips) in the helper language: js/lessons/i18n/<subject>.js,
  // loaded only when the helper language is not English. L(line) gives { en, <lang> } when there is a draft, else the line.
  let lessonLoc = null;
  if (HELPER !== 'en') import('./lessons/i18n/index.js').then(m => m.loadLessonLines(config.lessonKey, HELPER)).then(f => { lessonLoc = f; const st = document.getElementById('storyText'); if (st && st.textContent.trim() && !st.querySelector('.story-s')) storySentences(); }).catch(() => {});
  // A phrase choice on a word tile ("with a ladder") in the helper language, when there is a draft. Lesson words have none and stay English.
  const phraseOf = (opt) => { const en = typeof opt?.say === 'string' && /class="kit-word"/.test(opt.e || '') ? opt.say : ''; const t = en && lessonLoc ? lessonLoc(en) : ''; return t ? { text: t, lang: HELPER, fallback: en } : null; };
  const showPhrase = (b, ph) => { const w = ph && b.querySelector('.kit-word'); if (w) { w.textContent = ph.text; applyLang(w, HELPER); } };
  const L = (x) => { if (typeof x !== 'string' || !lessonLoc) return x; const t = lessonLoc(x); return t ? { en: x, [HELPER]: t } : x; };
  /** Speak lesson content (English) at this stage's pace. */
  function speakContent(text, opts = {}) { return say({ text, lang: 'en' }, { stage: currentStage, ...opts }); }

  // ── STAGE-AWARE ITEMS ──
  // If config defines getItems(stage), use it (e.g. numbers shows 1–10 in seedling/sprout).
  // Falls back to config.items so alphabet (no getItems) is unaffected.
  const getStageItems = (stage) => config.getItems?.(stage) ?? config.items;

  // Kit lessons (js/lessons/kit.js) have one story per sitting: in a sitting it plays after the last item only.
  // Story-first lessons (the Stories subject): every item IS a story. Order there: title card, story, then questions.
  const STORY_FIRST = !!config.storyFirst;
  function hasStory() { return (STORY_FIRST || !config.kit || !SESSION_QUEUE || sessionIdx >= SESSION_QUEUE.length - 1)
    && !!config.getStory(currentKey, currentStage); }

  // ── STATE ──
  let currentKey   = getStageItems(currentStage)[0];
  let currentCard  = 0, currentQuestion = 0, answered = false, wrongAttempts = 0;
  let isTyping = false, quizSet = [];
  let seenCards = new Set(), answeredQuestions = new Set(), storyDone = false, completionShown = false;
  let firstTry = new Set(), ftDays = [];      // questions right first time (this go), and days when all were
  let itemCompleted = false;                  // stays true once finished, so a second visit never un-finishes it
  let cardParts = null;
  let SESSION_QUEUE = null, sessionIdx = 0;   // Kid Mode sitting opened from the Hive: [{ key, review }]

  // ── KID MODE STATE ──
  const KID = { active: false, step: 'cards', lastMoved: null, holdTimer: null, buzzLineIdx: 0, wobbleTimer: null, wiggleTimer: null, isThinking: false, storyTimer: null };

  // ── INIT ──
  // A page may load its lesson after the document is ready (app/lesson.html picks the subject from the address).
  const boot = () => {
    document.body.dataset.theme = currentTheme;
    if (config.kit) document.body.dataset.kit = '1';   // lessons built with js/lessons/kit.js share one card look
    document.body.dataset.lesson = config.lessonKey; // lets CSS target per-lesson chrome (e.g. numbers card back)
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    if (_params.get('preview') === '1') document.body.classList.add('preview-mode');
    document.querySelectorAll('.stage-tab').forEach(tab => tab.classList.toggle('active', tab.dataset.stage === currentStage));
    buildItemStrip();
    loadItem(getStageItems(currentStage)[0]);
    window.onbeforeprint = buildWorksheet;
    injectKidModeDom();
    // Opened from "Hand to <child>": go straight into Kid Mode (the lesson is the child's screen).
    if (FROM_HIVE) { lock(); enterKidMode(); }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else queueMicrotask(boot);   // after the rest of this function has run

  // ── ITEM STRIP ──
  function buildItemStrip() {
    const strip = document.getElementById('itemStrip');
    strip.innerHTML = '';
    getStageItems(currentStage).forEach(key => {
      const b = document.createElement('button');
      b.className = 'item-key' + (key === currentKey ? ' active' : '');
      b.id = 'key-' + key;
      b.textContent = config.getItemLabel?.(key) ?? key;
      b.onclick = () => loadItem(key);
      if (isItemDone(key)) b.classList.add('done');
      strip.appendChild(b);
    });
  }

  function loadItem(key) {
    currentKey = key;
    document.querySelectorAll('.item-key').forEach(k => k.classList.remove('active'));
    document.getElementById('key-' + key)?.classList.add('active');
    currentCard = 0; currentQuestion = 0; answered = false; completionShown = false;
    document.querySelectorAll('.star').forEach(star => star.classList.remove('earned'));
    applyStage(currentStage);
    buildQuizData();
    renderQuiz();
    updateCard();
    buildWorksheet();
    loadProgress();
  }

  function nextItem() {
    const items = getStageItems(currentStage);
    const i = items.indexOf(currentKey);
    if (i < items.length - 1) loadItem(items[i + 1]);
  }

  // ── STAGE ──
  function setStage(stage, btn) {
    document.querySelectorAll('.stage-tab').forEach(tab => tab.classList.remove('active'));
    btn.classList.add('active');
    currentStage = stage;
    completionShown = false;
    // If currentKey is outside the new stage's item set, reset to first valid item
    const items = getStageItems(stage);
    if (!items.includes(currentKey)) {
      currentKey = items[0];
      currentCard = 0; currentQuestion = 0; answered = false; completionShown = false;
      document.querySelectorAll('.star').forEach(star => star.classList.remove('earned'));
    }
    buildItemStrip();
    applyStage(stage);
    buildQuizData(); renderQuiz(); updateCard(); buildWorksheet(); loadProgress();
  }

  function applyStage(stage) {
    const s = config.stages[stage];
    document.getElementById('stageBadge').textContent       = s.label;
    document.getElementById('ageBadge').textContent         = s.age;
    document.getElementById('itemBadge').textContent        = config.getItemBadge(currentKey, stage);
    document.getElementById('childAvatarNav').textContent   = s.avatar;
    document.getElementById('childNameNav').textContent     = CHILD.name || 'Guest';
    document.getElementById('lessonTitle').textContent      = config.getItemTitle(currentKey);
    // Subject tile: a picture when the lesson gives one; otherwise the emoji. A word never spills out.
    const iconEl  = document.getElementById('subjectIcon');
    const iconImg = config.getItemImage?.(currentKey);
    iconEl.classList.remove('has-img', 'is-word');
    if (iconImg?.src) {
      iconEl.textContent = '';
      const img = document.createElement('img');
      img.src = iconImg.src; img.alt = iconImg.alt || '';
      iconEl.appendChild(img); iconEl.classList.add('has-img');
    } else {
      const txt = String(config.getItemEmoji(currentKey) ?? '');
      iconEl.textContent = txt;
      if (/[A-Za-z]{3,}/.test(txt)) iconEl.classList.add('is-word');
    }
    // Story illustration: use a real photo (HTML) when the config provides one,
    // else fall back to the emoji glyph. Keeps emoji-only lessons working unchanged.
    const storyIll = document.getElementById('storyIllustration');
    if (config.getStoryIllustration) {
      // Coerce a falsy return (null/undefined/'') to '' so the container stays truly empty
      // (and gets hidden by `.story-illustration:empty`) rather than rendering "undefined".
      storyIll.innerHTML = config.getStoryIllustration(currentKey, stage) || '';
    } else {
      storyIll.textContent = config.getItemEmoji(currentKey);
    }
    document.getElementById('storyText').innerHTML          = config.getStory(currentKey, stage) || '';
    if (lessonLoc) storySentences(); // helper language: show the story in that language from the start
    document.getElementById('storyQuestion')?.remove();
    document.getElementById('wsTitle').textContent          = config.getWorksheetTitle(currentKey);
    document.getElementById('wsStage').textContent          = s.label.replace(/^[^\s]+\s/, '');
    document.getElementById('progressLabel').textContent    = config.getProgressLabel(currentKey);
    buildQuickPrompts();
    const chat = document.getElementById('chatMessages'); chat.innerHTML = '';
    addMessage('buzz', config.getGreeting(currentKey, stage));
  }

  // ── TABS ──
  function switchTab(tab, btn) {
    document.querySelectorAll('.activity-tab').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.activity-content').forEach(el => el.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + tab).classList.add('active');
  }

  // ── FLASHCARDS ──
  function updateCard() {
    const cards = config.getCards(currentKey);
    currentCard = Math.min(currentCard, cards.length - 1);
    const rendered = config.renderCard(cards[currentCard], currentKey, currentStage);
    // Card visual: prefer an <img> when the config supplies `image`, else fall back to `emoji`.
    // Shared by parent view and Kid Mode (Kid Mode reuses this same #cardEmoji element).
    if (rendered.image) {
      const altText = (rendered.label || '').replace(/"/g, '&quot;');
      document.getElementById('cardEmoji').innerHTML =
        `<img class="card-img" src="${rendered.image}" alt="${altText}" loading="lazy" ` +
        `style="max-width:80%;max-height:60%;object-fit:contain;">`;
    } else {
      document.getElementById('cardEmoji').innerHTML = rendered.emoji;
    }
    // Front speaker text: prefer an explicit `frontSpeak` (e.g. alphabet, whose label is blank),
    // else fall back to the visible label. Read by the Kid-Mode #kidCardSpeaker button.
    document.getElementById('cardEmoji').dataset.speak = rendered.frontSpeak || rendered.label || '';
    document.getElementById('cardEmoji').dataset.auto = rendered.autoSpeak || '';
    cardParts = Array.isArray(rendered.speakParts) ? rendered.speakParts : null;   // meet line with recorded sounds
    document.getElementById('cardWord').textContent    = rendered.label;
    document.getElementById('cardWord').classList.toggle('long', String(rendered.label || '').length > 11);   // a title or sentence, not a word: smaller type, clear of the speaker
    const backText = document.getElementById('cardBackText');
    backText.innerHTML = rendered.backHtml;
    // Wire any in-back speaker button (e.g. numbers card back) — reads its `data-speak` text aloud.
    // stopPropagation so tapping it doesn't flip the card. Shared by parent view + Kid Mode.
    const backSpeak = backText.querySelector('.card-back-speak');
    if (HELPER !== 'en') backSpeak?.setAttribute('aria-label', _kt('aListen'));
    if (backSpeak) {
      backSpeak.addEventListener('click', e => {
        e.stopPropagation();
        const txt = backSpeak.getAttribute('data-speak');
        if (txt) speakQuiz(txt);
      });
    }
    document.getElementById('cardCounter').textContent = (currentCard + 1) + ' / ' + cards.length;
    document.getElementById('flashcard').classList.remove('flipped');
  }

  function flipCard() {
    document.getElementById('flashcard').classList.toggle('flipped');
    if (KID.active) stopCardWobble();
  }

  function nextCard() {
    const cards = config.getCards(currentKey);
    currentCard = (currentCard + 1) % cards.length;
    updateCard();
    seenCards.add(currentCard);
    recomputeProgress();
  }

  function prevCard() {
    const cards = config.getCards(currentKey);
    currentCard = (currentCard - 1 + cards.length) % cards.length;
    updateCard();
    seenCards.add(currentCard);
    recomputeProgress();
  }

  // ── QUIZ ──
  function buildQuizData() {
    // The rubric's number of choices per stage (2 / 3 / 3 / 4) is enforced here, whatever the lesson supplies.
    const max = CHOICES[currentStage] || 4;
    quizSet = config.buildQuiz(currentKey, currentStage).map(q => {
      q = { ...q, question: L(q.question) };
      if (!Array.isArray(q.options) || q.options.length <= max) return q;
      let wrongLeft = max - 1;
      return { ...q, options: q.options.filter(o => o.c || wrongLeft-- > 0) };
    });
    firstTry = new Set();
  }

  function renderQuiz() {
    if (currentQuestion >= quizSet.length) {
      document.getElementById('quizQuestion').textContent = t('quizComplete');
      document.getElementById('quizOptions').innerHTML = '';
      document.getElementById('quizImage').textContent = '🏆'; document.getElementById('quizImage').hidden = false;
      document.getElementById('quizOptions').classList.remove('is-count');
      document.getElementById('nextQBtn').disabled = true;
      return;
    }
    const q = quizSet[currentQuestion];
    KID.readParts = null;
    if (KID.active) kidCalm(true);
    // A question may come as plain English or as { en, hi, bn, ... }; in Kid Mode the helper language is used.
    const qLang = KID.active ? pickedLang(q.question, HELPER) : 'en';
    const qText = pick(q.question, qLang);
    const qEl = document.getElementById('quizQuestion');
    qEl.textContent = qText; applyLang(qEl, qLang);
    const imgEl = document.getElementById('quizImage');
    imgEl.innerHTML = (q.type === 'beat' || q.type === 'move') ? '' : (q.image ?? '');
    imgEl.hidden = q.type === 'count' || q.type === 'beat' || q.type === 'move' || q.image == null || q.image === '';   // beat and move draw their own picture
    document.getElementById('quizFeedback').textContent = '';
    document.getElementById('nextQBtn').disabled = true;
    answered = false; wrongAttempts = 0;
    const optEl = document.getElementById('quizOptions'); optEl.innerHTML = '';
    optEl.classList.toggle('is-count', q.type === 'count');
    optEl.classList.remove('t-done');
    optEl.classList.toggle('is-task', !!TASKS[q.type]);
    optEl.dataset.task = TASKS[q.type] ? q.type : '';
    if (q.type === 'count') { renderCountTask(q, optEl); speakQuestion(q, qText, qLang); return; }
    if (TASKS[q.type]) { TASKS[q.type](q, optEl, taskApi()); speakQuestion(q, qText, qLang); return; }
    renderChoices(q.options, optEl);
    speakQuestion(q, qText, qLang);
  }

  // What a screen reader says for the buttons of a task, in the helper language.
  const TASK_ARIA = { 'Ready': 'aReady', 'Take one out': 'aTakeOut', 'Add one': 'aAddOne', 'Look again': 'aLookAgain', 'Tap the drum': 'aDrum', 'Done': 'aDone' };

  // Picture / numeral choices. Used by plain choice questions and by tasks that end in a choice (flash).
  function renderChoices(options, host, onDone) {
    let wrongLeft = (CHOICES[currentStage] || 4) - 1;
    (options || []).filter(o => o.c || wrongLeft-- > 0).forEach(opt => {
      const b = document.createElement('button');
      b.className = 'quiz-option';
      b.innerHTML = `<span class="opt-emoji">${opt.e}</span>${opt.l ?? ''}`;
      b.onclick = () => { const was = answered; answerQuiz(b, opt.c); if (!was && answered) onDone?.(); };
      if (opt.c) b.dataset.c = '1';
      b.dataset.l = opt.l ?? '';
      // Non-readers: every choice can be heard before choosing (small speaker on the choice).
      // opt.say === false: a picture choice that must not be read out (e.g. a group to count: saying it gives the answer).
      const heard = opt.say === false ? '' : cleanSpeech(opt.say || opt.l || opt.e);
      const ph = quizSet[currentQuestion]?.read ? null : phraseOf(opt); showPhrase(b, ph);
      b.dataset.say = heard;
      b.dataset.reveal = ph ? ph.text : cleanSpeech(opt.say || opt.name || opt.l || '');
      if (ph) b.dataset.revealLang = HELPER;
      if (KID.active && heard && !quizSet[currentQuestion]?.read) {
        const sp = document.createElement('span');
        sp.className = 'opt-say'; sp.setAttribute('role', 'button'); sp.setAttribute('aria-label', _kt('aListen')); sp.textContent = '🔊';
        sp.addEventListener('click', e => { e.stopPropagation(); if (opt.sayParts) say(opt.sayParts, { stage: currentStage }); else if (ph) say(ph, { stage: currentStage }); else speakContent(heard); });
        b.appendChild(sp);
      }
      host.appendChild(b);
    });
  }

  // What a task (js/tasks.js) may ask the engine to do.
  function taskApi() {
    return {
      stage: currentStage, kid: KID.active,
      // helper = true: a phrase (not a lesson word), said in the helper language when there is a draft.
      speak: (text, helper) => { const t = helper && lessonLoc ? lessonLoc(text) : ''; return t ? say({ text: t, lang: HELPER, fallback: text }, { stage: currentStage }) : speakContent(text); },
      label: (en) => (HELPER !== 'en' && TASK_ARIA[en] ? _kt(TASK_ARIA[en]) : en),
      choices: renderChoices,
      // A miss: "try again" (helper language), then an optional plain-English hint such as "That is two. We need three."
      miss: (hint) => {
        wrongAttempts++;
        const fb = document.getElementById('quizFeedback');
        fb.className = 'quiz-feedback feedback-wrong';
        if (KID.active) {
          const l = kline('tryAgain');
          fb.innerHTML = '<span class="qfb-emoji">🤔</span><span class="qfb-text"></span>';
          showHelper(fb.querySelector('.qfb-text'), l.text);
          say(hint ? [{ text: hint, lang: 'en' }, helperPart(l)] : helperPart(l), { stage: currentStage });
        } else fb.innerHTML = '<span class="qfb-emoji">🤔</span>' + (hint || t('feedbackTryAgain'));
      },
      // The task is finished. firstTry = no misses on the way; word = English words to say first ("three").
      finish: (first = true, word = '') => {
        if (answered) return;
        const fb = document.getElementById('quizFeedback');
        fb.className = 'quiz-feedback feedback-correct';
        answered = true;
        document.getElementById('nextQBtn').disabled = false;
        answeredQuestions.add(currentQuestion);
        if (first) firstTry.add(currentQuestion);
        if (KID.active) {
          const l = kline('correct');
          fb.innerHTML = '<span class="qfb-emoji">⭐</span><span class="qfb-text"></span>';
          showHelper(fb.querySelector('.qfb-text'), l.text);
          say(word ? [{ text: word, lang: 'en' }, helperPart(l)] : helperPart(l), { stage: currentStage });
        } else fb.innerHTML = '<span class="qfb-emoji">⭐</span>' + t('feedbackCorrect');
        recordAttempt();
        recomputeProgress();
      },
    };
  }

  // The question is spoken, and a speaker beside it says it again (non-readers must be able to re-hear it).
  // A lesson can give its own spoken prompt: q.speak = [ part, ... ] where a part is a string (English),
  // { text: { en, hi, bn } } (helper language), or { clip: '/assets/audio/…', text: 'stand-in', pause: ms }
  // for recorded sounds. That is how phonics tasks work: "Which one starts with" + the recorded sound /s/,
  // or oral blending: /c/ … /a/ … /t/ with a pause between the sounds.
  function questionParts(q, qText, qLang) {
    if (!Array.isArray(q.speak)) return [{ text: qText, lang: qLang, fallback: pick(q.question, 'en') }];
    return q.speak.map(p => {
      if (typeof p === 'string') return { text: p, lang: 'en' };
      if (p.text && typeof p.text === 'object') {
        return { ...p, text: pick(p.text, HELPER), lang: pickedLang(p.text, HELPER), fallback: pick(p.text, 'en') };
      }
      return { lang: 'en', ...p };
    });
  }
  function speakQuestion(q, qText, qLang) {
    if (!KID.active) return;
    const parts = questionParts(q, qText, qLang);
    // READ tasks: the child reads the words first. They are spoken only after a first try (see answerQuiz).
    if (q.read) { KID.readParts = parts; return; }
    const qEl = document.getElementById('quizQuestion');
    const again = document.createElement('button');
    again.type = 'button'; again.className = 'q-say'; again.setAttribute('aria-label', _kt('aListenAgain')); again.textContent = '🔊';
    again.addEventListener('click', () => say(parts, { stage: currentStage }));
    qEl.appendChild(again);
    setTimeout(() => { if (KID.step === 'quiz') say(parts, { stage: currentStage }); }, 400);
  }

  // ── TASK TYPE: tap to count ──
  // q = { type: 'count', question, count, item: '<img …>' | emoji }
  // The child taps each object once; each tap lights it up and says the next number. When the last one
  // is tapped the total is said again ("three!"). There is no wrong answer here: it teaches one tap,
  // one number, and that the last number is how many there are.
  function renderCountTask(q, host) {
    const n = Math.max(1, Math.min(20, Number(q.count) || 1));
    const pad = document.createElement('div');
    pad.className = 'count-pad count-' + (n <= 3 ? 'lg' : n <= 6 ? 'md' : n <= 10 ? 'sm' : 'xs');
    pad.setAttribute('role', 'group');
    const total = document.createElement('div'); total.className = 'count-total'; total.setAttribute('aria-live', 'polite');
    let k = 0;
    for (let i = 0; i < n; i++) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'count-obj'; b.innerHTML = q.item || '🍯';
      b.setAttribute('aria-label', _kt('aCount'));
      b.addEventListener('click', () => {
        if (b.classList.contains('counted')) return;
        k++; b.classList.add('counted'); b.dataset.n = String(k);
        total.textContent = String(k);
        if (k < n) { speakContent(String(k)); return; }
        pad.classList.add('all');
        const fb = document.getElementById('quizFeedback');
        fb.className = 'quiz-feedback feedback-correct';
        answered = true;
        document.getElementById('nextQBtn').disabled = false;
        answeredQuestions.add(currentQuestion); firstTry.add(currentQuestion);
        if (KID.active) {
          const l = kline('correct');
          fb.innerHTML = '<span class="qfb-emoji">⭐</span><span class="qfb-text"></span>';
          showHelper(fb.querySelector('.qfb-text'), l.text);
          say([{ text: String(n), lang: 'en' }, helperPart(l)], { stage: currentStage });
        } else {
          fb.innerHTML = '<span class="qfb-emoji">⭐</span>' + t('feedbackCorrect');
          speakContent(String(n));
        }
        recordAttempt();
        recomputeProgress();
      });
      pad.appendChild(b);
    }
    host.append(pad, total);
  }

  function speakQuiz(text) { speakContent(text); }

  function answerQuiz(btn, correct) {
    if (btn.disabled) return;
    const fb = document.getElementById('quizFeedback');
    if (correct) {
      document.querySelectorAll('.quiz-option').forEach(b => b.disabled = true);
      btn.classList.add('correct');
      fb.className = 'quiz-feedback feedback-correct';
      quizFeedback(fb, '⭐', 'correct', 'feedbackCorrect');
      answered = true;
      document.getElementById('nextQBtn').disabled = false;
      answeredQuestions.add(currentQuestion);
      if (wrongAttempts === 0) firstTry.add(currentQuestion);
      recordAttempt();
      recomputeProgress();
    } else {
      btn.disabled = true;
      btn.classList.add('wrong');
      wrongAttempts++;
      if (wrongAttempts >= 2) {
        document.querySelectorAll('.quiz-option').forEach(b => {
          b.disabled = true;
          if (b.dataset.c === '1') b.classList.add('correct');
        });
        const rightBtn = document.querySelector('.quiz-option[data-c="1"]');
        const correctOpt = { say: rightBtn?.dataset.reveal, lang: rightBtn?.dataset.revealLang || 'en' };
        const correctLabel = rightBtn?.dataset.l || '';
        fb.className = 'quiz-feedback feedback-correct';
        if (KID.active) {
          const l = kline('reveal');
          fb.innerHTML = '<span class="qfb-emoji">✅</span><span class="qfb-text"></span>';
          showHelper(fb.querySelector('.qfb-text'), l.text);
          say([helperPart(l), { text: correctOpt?.say || correctLabel, lang: correctOpt.lang }], { stage: currentStage });
        } else {
          fb.innerHTML = '<span class="qfb-emoji">✅</span>' + t('feedbackReveal', correctLabel);
        }
        answered = true;
        document.getElementById('nextQBtn').disabled = false;
        recordAttempt();
      } else {
        fb.className = 'quiz-feedback feedback-wrong';
        quizFeedback(fb, '🤔', 'tryAgain', 'feedbackTryAgain');
        if (KID.active && quizSet[currentQuestion]?.read && KID.readParts) {
          const parts = KID.readParts; setTimeout(() => say(parts, { stage: currentStage }), 1400);
        }
        // Youngest stage: after one miss the right choice gently pulses, so the child ends on success.
        if (KID.active && currentStage === 'seedling') {
          document.querySelector('.quiz-option[data-c="1"]')?.classList.add('hint-pulse');
        }
      }
    }
  }

  // After the last question: a day counts towards "secure" only when every question in this go was right
  // first time. A plain rule the parent can understand, not a score (legal register Section 4).
  function recordAttempt() {
    if (currentQuestion < quizSet.length - 1) return;
    if (quizSet.length && firstTry.size >= quizSet.length && !ftDays.includes(today())) {
      ftDays = [...ftDays, today()].slice(-5);
    }
    saveProgress();
  }

  // Kid Mode: the line is shown and spoken in the helper language. Parent view: plain English text.
  function quizFeedback(fb, emoji, kidKey, parentKey) {
    if (KID.active) {
      const l = kline(kidKey);
      fb.innerHTML = `<span class="qfb-emoji">${emoji}</span><span class="qfb-text"></span>`;
      showHelper(fb.querySelector('.qfb-text'), l.text);
      say(helperPart(l), { stage: currentStage });
    } else {
      fb.innerHTML = `<span class="qfb-emoji">${emoji}</span>` + t(parentKey);
    }
  }

  function nextQuestion() {
    currentQuestion++;
    if (KID.active && currentQuestion >= quizSet.length) {
      // Brief mini-celebration: show the 🏆 "quiz complete" state + a Buzz hop, then
      // AUTO-advance to the story after 1.5s. No tap required — only the final
      // post-story celebration (kidShowDone) blocks and waits for the child.
      renderQuiz();
      kidBuzzJump();
      setTimeout(() => kidShowStep(!STORY_FIRST && hasStory() ? 'story' : 'done'), 1500);
      return;
    }
    renderQuiz();
  }

  // ── STORY ──
  // The story is read aloud one sentence at a time, and the sentence being read is highlighted.
  // In Kid Mode it starts by itself and the child moves on with the arrow when it ends (no "I read it").
  function storySentences() {
    const el = document.getElementById('storyText');
    if (!el.querySelector('.story-s')) {
      const en = (el.innerText || '').replace(/\s+/g, ' ').trim();
      const split = (x) => (x.match(/[^.!?…।]+[.!?…।]+["'”’)]*|[^.!?…।]+$/g) || (x ? [x] : [])).map(y => y.trim()).filter(Boolean);
      // The story in the helper language, when there is a draft with the same number of sentences
      // (pictures and the "what happens next" stop are counted in sentences). Read-along stories stay in English.
      const enParts = split(en);
      const tr = lessonLoc && !config.tapWords?.(currentStage) ? split(lessonLoc(en) || '') : [];
      const told = tr.length === enParts.length;
      const parts = told ? tr : enParts;
      el._en = enParts; el.dataset.lang = told ? HELPER : 'en';
      if (told) applyLang(el, HELPER);
      el.textContent = '';
      parts.map(x => x.trim()).filter(Boolean).forEach(x => {
        const sp = document.createElement('span'); sp.className = 'story-s';
        if (config.tapWords?.(currentStage)) {
          // Read-along: each word is its own piece, so a child who is starting to read can tap one to hear it.
          x.split(' ').forEach(wd => { const ws = document.createElement('span'); ws.className = 'story-w'; ws.textContent = wd; sp.append(ws, ' '); });
        } else sp.textContent = x + ' ';
        el.appendChild(sp);
      });
    }
    return [...el.querySelectorAll('.story-s')];
  }

  function listenStory() {
    const spans = storySentences();
    const btn = document.getElementById('listenBtn');
    const label = () => KID.active ? _kt('listenAgain') : t('listenBtn');
    if (btn) { btn.classList.add('speaking'); btn.textContent = KID.active ? _kt('speaking') : t('listenSpeaking'); }
    // One picture per sentence when the lesson has them (config.getStoryPictures); else the story's one picture stays.
    const pics = config.getStoryPictures?.(currentKey, currentStage) || null;
    const ill = document.getElementById('storyIllustration');
    const mark = i => { spans.forEach((sp, n) => sp.classList.toggle('reading', n === i));
      if (pics && pics[i] && ill && ill.dataset.pic !== String(i)) { ill.innerHTML = pics[i]; ill.dataset.pic = String(i); } };
    const textEl = document.getElementById('storyText'); textEl.classList.remove('can-tap');
    let finished = false;
    const finish = () => {
      if (finished) return; finished = true;
      clearTimeout(KID.storyTimer);
      mark(-1); spans.forEach(sp => sp.classList.remove('unread'));
      textEl.classList.add('can-tap');
      if (btn) { btn.classList.remove('speaking'); btn.textContent = label(); if (KID.active) applyLang(btn, HELPER); }
      // Kid Mode: one picture question about the story (when the lesson has one) before moving on.
      if (KID.active && KID.step === 'story' && !storyDone && showStoryQuestion()) return;
      storyDone = true;
      recomputeProgress();
      if (KID.active && KID.step === 'story') updateKidNav();
    };
    const part = sp => ({ text: sp.textContent, lang: textEl.dataset.lang || 'en' });
    const wordsIn = list => list.reduce((n, sp) => n + sp.textContent.split(/\s+/).length, 0);
    // Tell sentences [from, to). If the device cannot speak (or never reports the end), carry on after a fair reading time.
    const tell = (from, to, then) => {
      const list = spans.slice(from, to); let moved = false;
      const go = () => { if (moved) return; moved = true; clearTimeout(KID.storyTimer); then(); };
      clearTimeout(KID.storyTimer);
      KID.storyTimer = setTimeout(go, 4000 + wordsIn(list) * 700);
      const ok = say(list.map(part), { stage: currentStage, onpart: i => mark(from + i), onend: go });
      if (!ok) go();
    };
    // "What happens next?": the story stops after a set sentence, the rest stays hidden until the child has guessed.
    const predict = KID.active && KID.step === 'story' && !storyDone ? config.getStoryPredict?.(currentKey, currentStage) : null;
    document.getElementById('storyQuestion')?.remove();
    // The stop is given as a sentence count (after) or as the last words before it (afterText).
    const cut = !predict ? 0 : predict.afterText ? (textEl._en || spans.map(sp => sp.textContent)).findIndex(x => x.includes(predict.afterText)) + 1 : predict.after;
    if (predict && cut > 0 && cut < spans.length) {
      spans.forEach((sp, n) => sp.classList.toggle('unread', n >= cut));
      tell(0, cut, () => {
        mark(-1);
        const resume = () => { spans.forEach(sp => sp.classList.remove('unread')); tell(cut, spans.length, finish); };
        if (!(KID.active && KID.step === 'story') || !showStoryQuestion(predict, resume)) resume();
      });
    } else tell(0, spans.length, finish);
  }

  // config.getStoryQuestion(key, stage) -> { question: string | {en,hi,bn}, options: [{ e, l, c, say }] }
  // Picture choices, spoken question, never a wrong-answer dead end: after one miss the right one pulses.
  // With q and then: a question in the middle of the story (any guess is a good guess); the story carries on after it.
  function showStoryQuestion(q = null, then = null) {
    q = q || config.getStoryQuestion?.(currentKey, currentStage);
    if (!q || !Array.isArray(q.options) || q.options.length < 2) return false;
    q = { ...q, question: L(q.question) };
    document.getElementById('storyQuestion')?.remove();
    const box = document.createElement('div'); box.id = 'storyQuestion'; box.className = 'story-q';
    const qLang = pickedLang(q.question, HELPER), qText = pick(q.question, qLang);
    const head = document.createElement('div'); head.className = 'story-q-text'; showHelper(head, qText); applyLang(head, qLang);
    const row = document.createElement('div'); row.className = 'story-q-options';
    let wrongLeft = (CHOICES[currentStage] || 3) - 1;
    const spoken = [];
    q.options.filter(o => o.c || wrongLeft-- > 0).forEach(o => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'story-q-opt'; b.innerHTML = o.e;
      b.setAttribute('aria-label', cleanSpeech(o.l || ''));
      const ph = phraseOf(o); showPhrase(b, ph);
      // Word choices are read out after the question (no reading needed); picture choices are not.
      if (typeof o.say === 'string' && /class="kit-word"/.test(o.e || '')) spoken.push({ b, part: ph || { text: o.say, lang: 'en' } });
      if (o.c) b.dataset.c = '1';
      b.addEventListener('click', () => {
        if (then) {
          // A guess is never wrong: mark the choice, say "Let's find out!" and tell the rest of the story.
          row.querySelectorAll('button').forEach(x => { x.disabled = true; });
          b.classList.add('picked');
          let moved = false; const go = () => { if (moved) return; moved = true; box.remove(); then(); };
          if (!say(helperPart(kline('findOut')), { stage: currentStage, onend: go })) go();
          setTimeout(go, 3000);
          return;
        }
        if (o.c) {
          row.querySelectorAll('button').forEach(x => { x.disabled = true; });
          b.classList.add('correct');
          say(helperPart(kline('correct')), { stage: currentStage });
          storyDone = true; recomputeProgress(); updateKidNav();
        } else {
          b.disabled = true; b.classList.add('wrong');
          say(helperPart(kline('tryAgain')), { stage: currentStage });
          row.querySelector('[data-c="1"]')?.classList.add('hint-pulse');
        }
      });
      row.appendChild(b);
    });
    box.append(head, row);
    document.querySelector('#tab-story .story-actions')?.before(box);
    const mark = (i) => spoken.forEach((x, n) => x.b.classList.toggle('saying', n === i - 1));
    say([{ text: qText, lang: qLang, fallback: pick(q.question, 'en') }, ...spoken.map(x => ({ ...x.part, pause: 250 }))], { stage: currentStage, onpart: mark, onend: () => mark(-1) });
    setTimeout(() => mark(-1), 9000);
    return true;
  }

  function finishStory() {
    stopSpeech();
    storyDone = true;
    recomputeProgress();
    if (KID.active) setTimeout(() => kidShowStep('done'), 400);
  }

  // ── BUZZ (tap chips only) ──
  // Children cannot type or speak to Buzz (legal register C20, decision D8). The browser never
  // sends its own text: it asks the server for one of three fixed kinds of reply about the
  // current item, and the server builds the prompt. Buzz's replies are read aloud (Kid Mode)
  // or shown as plain text (parent view).
  async function askBuzz(chip) {
    const res = await fetch('/api/claude-proxy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind: 'chip', chip, item: String(currentKey), stage: currentStage })
    });
    if (!res.ok) throw new Error('proxy ' + res.status);
    const data = await res.json();
    return data?.content?.[0]?.text?.trim() || '';
  }

  // text:true shows the message as plain text (use for anything that came from the AI).
  function addMessage(role, content, text = false) {
    const chat = document.getElementById('chatMessages');
    const div = document.createElement('div');
    div.className = 'msg ' + role;
    div.innerHTML = `<div class="msg-avatar">${role === 'buzz' ? '🐝' : '👤'}</div><div class="msg-bubble"></div>`;
    const bubble = div.querySelector('.msg-bubble');
    if (text) bubble.textContent = content; else bubble.innerHTML = content;
    chat.appendChild(div); chat.scrollTop = chat.scrollHeight;
  }

  function showTyping() {
    const chat = document.getElementById('chatMessages');
    const div = document.createElement('div');
    div.className = 'msg buzz'; div.id = 'typingIndicator';
    div.innerHTML = `<div class="msg-avatar">🐝</div><div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>`;
    chat.appendChild(div); chat.scrollTop = chat.scrollHeight;
  }
  function removeTyping() { document.getElementById('typingIndicator')?.remove(); }

  async function sendChip(chip) {
    if (isTyping) return;
    isTyping = true;
    showTyping();
    try {
      const reply = await askBuzz(chip);
      removeTyping();
      addMessage('buzz', reply || t('buzzTired'), true);
    } catch (err) {
      removeTyping();
      addMessage('buzz', t('buzzTired'), true);
      console.error(err);
    }
    isTyping = false;
  }

  // ── QUICK PROMPTS ──
  // The lesson config still lists its own quick buttons (written as chat messages). Each one is
  // mapped to one of the three fixed chips; buttons that do not fit (e.g. "Easier", "Harder",
  // "Write A") are dropped, because they need free-form chat.
  function chipForPrompt(m) {
    if (/\bcount\b/i.test(m)) return 'count';
    if (/fun fact/i.test(m)) return 'fact';
    if (/words that start|about the number/i.test(m)) return 'sound';
    if (/tell me about/i.test(m)) return 'fact';
    return null;
  }

  function buildQuickPrompts() {
    const el = document.getElementById('quickPrompts');
    el.innerHTML = '';
    config.getQuickPrompts(currentKey).forEach(c => {
      const chip = chipForPrompt(c.m);
      if (!chip) return;
      const b = document.createElement('button');
      b.className = 'quick-chip'; b.textContent = c.t;
      b.onclick = () => sendChip(chip);
      el.appendChild(b);
    });
  }

  // ── PROGRESS ──

  function recomputeProgress(save = true) {
    const totalCards     = config.getCards(currentKey).length;
    const totalQuestions = quizSet.length || 1;
    const noStory = !hasStory();              // an item without a story is finished after its cards and questions
    const xp = Math.round(
      (seenCards.size / totalCards) * 40 +
      (quizSet.length ? answeredQuestions.size / totalQuestions : 1) * 40 +
      (storyDone || noStory ? 1 : 0) * 20
    );
    document.getElementById('xpBadge').textContent = xp + ' 🍯';
    document.getElementById('progressFill').style.width = xp + '%';
    document.getElementById('s1')?.classList.toggle('earned', storyDone);
    document.getElementById('s2')?.classList.toggle('earned', seenCards.size >= totalCards);
    document.getElementById('s3')?.classList.toggle('earned', answeredQuestions.size >= totalQuestions);
    if (save) saveProgress();      // opening an item is not practice: only real activity is written
    if (xp >= 100 && !completionShown) { completionShown = true; showCompletion(); }
  }

  // ── COMPLETION ──
  function showCompletion() {
    document.getElementById('key-' + currentKey)?.classList.add('done');
    itemCompleted = true;
    saveProgress();
    if (KID.active) return; // modal suppressed in kid mode; celebration via kid done screen
    document.getElementById('modalSubtitle').innerHTML =
      `You finished ${config.getItemDisplayName(currentKey)}!<br>Buzz the Bee is so proud of you!`;
    document.getElementById('completionModal').classList.add('visible');
  }

  function closeModal() { document.getElementById('completionModal').classList.remove('visible'); }

  // ── PROGRESS STORAGE ──
  // Progress is kept per child (js/progress-store.js), so siblings on one device don't share stars.
  function saveProgress(completed = itemCompleted) {
    if (!KID.active) return;   // a parent looking through a lesson is not the child's practice
    writeItem(CHILD.id, config.lessonKey, currentKey, currentStage, {
      seenCards: [...seenCards], answeredQuestions: [...answeredQuestions], storyDone, completed,
      firstTry: [...firstTry], ftDays,
    });
  }

  function loadProgress() {
    seenCards = new Set(); answeredQuestions = new Set(); storyDone = false; firstTry = new Set(); ftDays = [];
    itemCompleted = false;
    try {
      const d = readItem(CHILD.id, config.lessonKey, currentKey, currentStage);
      if (d) {
        seenCards         = new Set(d.seenCards || []);
        answeredQuestions = new Set(d.answeredQuestions || []);
        storyDone         = d.storyDone || false;
        ftDays            = Array.isArray(d.ftDays) ? d.ftDays.slice(-5) : [];
        firstTry          = new Set(d.firstTry || []);
        if (d.completed) { completionShown = true; itemCompleted = true; }
      }
    } catch (e) {}
    recomputeProgress(false);
  }

  function isItemDone(key) {
    return Object.keys(config.stages).some(st => {
      return !!readItem(CHILD.id, config.lessonKey, key, st)?.completed;
    });
  }

  // ── WORKSHEET ──
  function buildWorksheet() {
    document.getElementById('print-worksheet').innerHTML =
      config.renderWorksheet(currentKey, currentStage, true);
  }

  function buildFullWorksheet() {
    const items = getStageItems(currentStage);
    document.getElementById('print-worksheet').innerHTML =
      items.map((key, i) =>
        config.renderWorksheet(key, currentStage, i === items.length - 1)
      ).join('');
  }

  function printWorksheet() {
    buildWorksheet();
    window.onbeforeprint = buildWorksheet;
    window.print();
  }

  function printPack() {
    buildFullWorksheet();
    window.onbeforeprint = buildFullWorksheet;
    window.print();
  }

  // ── KID MODE ──

  // ── ACTIVE TIME (parent view: minutes per day) ──
  let _lastTouch = 0;
  document.addEventListener('pointerdown', () => { _lastTouch = Date.now(); }, { passive: true });
  setInterval(() => {
    if (KID.active && document.visibilityState === 'visible' && Date.now() - _lastTouch < 60000) {
      addActiveSeconds(CHILD.id, 15);
    }
  }, 15000);

  function enterKidMode() {
    _lastTouch = Date.now();
    // The child's theme (scene + shapes) carries through the lesson (Abhi, 13 Dec 2026).
    if (!document.getElementById('kw-css')) {
      const l = document.createElement('link'); l.id = 'kw-css'; l.rel = 'stylesheet'; l.href = '/css/kid-world.css'; document.head.appendChild(l);
    }
    const kmEl = document.getElementById('kidMode');
    requestAnimationFrame(() => { mountWorld(kmEl, PREFS.scene === 'auto' ? undefined : PREFS.scene); kidCalm(KID.step !== 'done'); });
    KID.active = true;
    KID.step   = 'cards';
    const km = document.getElementById('kidMode');
    km.classList.add('active');
    // Fullscreen on document root (broader support); scroll trick as iOS fallback for address bar
    const fsEl = document.documentElement;
    const rfs = fsEl.requestFullscreen || fsEl.webkitRequestFullscreen || fsEl.mozRequestFullScreen || fsEl.msRequestFullscreen;
    // Browsers only allow full screen straight after a tap ("Hand to child"). Arriving from the Hive is a page
    // load, not a tap, so asking there only logs a warning.
    if (navigator.userActivation?.isActive) rfs?.call(fsEl)?.catch?.(() => {});
    setTimeout(() => window.scrollTo(0, 1), 80);
    document.body.classList.add('kid-active');
    startBuzzWiggle();
    // From the Hive, a sitting is a short planned set (rubric): one warm-up the child already knows, then the
    // next new items, picking up where they stopped last time. Not "start again at the first item".
    if (FROM_HIVE) {
      if (capReached(CHILD.id)) { location.replace('/app/kid.html'); return; }
      const items = getStageItems(currentStage);
      SESSION_QUEUE = planSession(CHILD.id, config.lessonKey, items, currentStage)
        .map(q => ({ ...q, key: items.find(k => String(k) === q.key) ?? q.key }));
      sessionIdx = 0;
      if (SESSION_QUEUE.length) loadItem(SESSION_QUEUE[0].key); else SESSION_QUEUE = null;
    }
    kidShowStep('cards');
    showKidHint(_kt('grownUps'));
  }

  function exitKidMode() {
    kidDismissChips();
    stopBuzzWiggle();
    document.body.classList.remove('kid-active');
    kidRestoreTab();
    document.getElementById('kidMode').classList.remove('active');
    KID.active = false;
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      (document.exitFullscreen || document.webkitExitFullscreen || document.mozCancelFullScreen || document.msExitFullscreen)?.call(document).catch(() => {});
    }
  }

  // Theme shapes slow down and thin out while a question is on screen; back to full after an answer.
  function kidCalm(on) {
    const km = document.getElementById('kidMode');
    if (km?.classList.contains('kw-host')) setCalm(km, on);
  }

  function kidShowStep(step) {
    kidRestoreTab();
    stopCardWobble();
    KID.step = step;
    document.getElementById('kidMode').dataset.step = step;
    // Learning screens stay calm (slow, few shapes); the full scene comes back for the celebration.
    kidCalm(step !== 'done');
    stopSpeech(); clearTimeout(KID.storyTimer);

    const wrap = document.getElementById('kidActivityWrap');
    const done = document.getElementById('kidDoneScreen');
    if (done) done.style.display = (step === 'done') ? 'flex' : 'none';

    if (step === 'done') { kidShowDone(); }
    if (step !== 'done') {
      const tabEl = document.getElementById('tab-' + step);
      if (tabEl) {
        tabEl.classList.add('active');
        wrap.appendChild(tabEl);
        KID.lastMoved = step;
      }
      // Re-render content for the new step
      if (step === 'cards') {
        currentCard = 0;
        updateCard();
        seenCards.add(0);
        recomputeProgress();
        startCardWobble();
        ensureKidSpeakerBtn();
        // The meet line ("Cow. Moo!") is spoken when the card opens, so a non-reader hears what it is.
        const meet = document.getElementById('cardEmoji')?.dataset.auto;
        const mp = cardParts;
        // A sitting from the Hive opens with Buzz's two short lines for this subject, said once.
        let hello = [];
        if (SESSION_QUEUE && sessionIdx === 0 && !KID.introSaid) {
          KID.introSaid = true;
          hello = ['welcome', 'intro'].map(subjectLine).filter(Boolean).map(l => ({ ...l, pause: 250 }));
        }
        if (mp || meet || hello.length) setTimeout(() => { if (KID.active && KID.step === 'cards') {
          say([...hello, ...(mp || (meet ? [{ text: meet, lang: 'en' }] : []))], { stage: currentStage }); } }, 600);
      }
      if (step === 'quiz') {
        currentQuestion = 0; answered = false; wrongAttempts = 0;
        buildQuizData();
        renderQuiz();
      }
      // story: already rendered by applyStage() when the item was loaded. It reads itself aloud.
      if (step === 'story') {
        const again = document.getElementById('listenBtn');
        if (again) showHelper(again, _kt('listenAgain'));
        setTimeout(() => { if (KID.active && KID.step === 'story') listenStory(); }, 700);
      }
    }

    updateKidNav();
    updateKidDots();
  }

  function kidRestoreTab() {
    if (!KID.lastMoved) return;
    const tabEl = document.getElementById('tab-' + KID.lastMoved);
    if (tabEl) {
      tabEl.classList.remove('active');
      document.querySelector('.panel-card')?.appendChild(tabEl);
    }
    KID.lastMoved = null;
  }

  function kidAdvance() {
    if (KID.step === 'cards') {
      const cards = config.getCards(currentKey);
      if (currentCard < cards.length - 1) {
        nextCard();
        updateKidNav();
      } else {
        kidShowStep(STORY_FIRST && hasStory() ? 'story' : quizSet.length ? 'quiz' : hasStory() ? 'story' : 'done');
      }
    } else if (KID.step === 'story' && storyDone) {
      kidShowStep(STORY_FIRST && quizSet.length ? 'quiz' : 'done');
    }
    // The quiz advances via its own button.
  }

  function kidBack() {
    if (KID.step === 'cards' && currentCard > 0) {
      prevCard();
      updateKidNav();
    }
  }

  function kidShowDone() {
    const items  = getStageItems(currentStage);
    const emoji  = document.getElementById('kidDoneEmoji');
    const label  = document.getElementById('kidDoneLabel');
    const nextBtn = document.getElementById('kidNextItemBtn');
    const exitBtn = document.getElementById('kidDoneExitBtn');
    const km = document.getElementById('kidMode');
    // From the Hive: one small "well done" per item, and one celebration for the whole sitting.
    // The sitting ends after its planned items, or when today's time is used up.
    if (SESSION_QUEUE) {
      const capped = capReached(CHILD.id);
      const last = capped || sessionIdx >= SESSION_QUEUE.length - 1;
      let l = kline(capped ? 'capDone' : last ? 'sessionDone' : 'itemDone');
      // The end of a sitting uses Buzz's own line for this subject ("You kept the beat. Brilliant!") when there is one.
      const cheer = last && !capped ? subjectLine('celebrate') : null;
      const cheerLine = cheer ? cheer.text : '';
      if (emoji) emoji.textContent = last ? '🏆' : '⭐';
      if (cheer) { label.textContent = cheerLine; applyLang(label, cheer.lang); } else showHelper(label, l.text);
      if (nextBtn) nextBtn.style.display = last ? 'none' : '';
      if (exitBtn) { exitBtn.style.display = last ? '' : 'none'; showHelper(exitBtn, _kt('backToHive')); }
      // The sitting ends with one off-screen idea ("Find something red!") when the lesson has one.
      const challengeEn = last && !capped ? config.getChallenge?.(currentKey, currentStage) : '';
      const challengeL = L(challengeEn), chLang = pickedLang(challengeL, HELPER), challenge = pick(challengeL, chLang);
      document.getElementById('kidChallenge')?.remove();
      if (challenge) {
        const c = document.createElement('p'); c.id = 'kidChallenge'; c.className = 'kid-challenge'; c.textContent = challenge; applyLang(c, chLang);
        label.after(c);
      }
      const endPart = cheer || helperPart(l);
      say(challenge ? [endPart, { text: challenge, lang: chLang, fallback: challengeEn }] : endPart, { stage: currentStage });
      if (last) {
        if (km?.classList.contains('kw-host')) { setCalm(km, false); burst(km); }
        spawnConfetti();
      }
      kidBuzzJump();
      return;
    }
    const isLast = items.indexOf(currentKey) >= items.length - 1;
    if (emoji)   emoji.textContent  = isLast ? '🏆' : '🎉';
    if (label)   label.textContent  = isLast
      ? 'You did it all! Amazing! 🌟'
      : (n => n.charAt(0).toUpperCase() + n.slice(1))(String(config.getItemDisplayName(currentKey))) + ' — well done!';
    if (nextBtn) nextBtn.style.display = isLast ? 'none' : '';
    if (exitBtn) exitBtn.style.display = (isLast || FROM_HIVE) ? '' : 'none';
    if (exitBtn && FROM_HIVE) exitBtn.textContent = _kt('backToHive');
    if (km?.classList.contains('kw-host')) { setCalm(km, false); burst(km); }
    spawnConfetti();
    kidBuzzJump();
  }

  function kidNextItem() {
    if (SESSION_QUEUE) {
      sessionIdx = Math.min(sessionIdx + 1, SESSION_QUEUE.length - 1);
      loadItem(SESSION_QUEUE[sessionIdx].key);
    } else {
      nextItem();        // loads next item: resets state, re-renders tabs into .panel-card
    }
    kidShowStep('cards');
  }

  // ── KID MODE — PHASE 2B HELPERS ──

  function prefersReducedMotion() {
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  }

  function kidBuzzTap() {
    if (KID.isThinking) return;
    kidShowChips();
  }

  function kidBuzzJump() {
    if (prefersReducedMotion()) return;
    const buzz = document.getElementById('kidBuzz');
    if (!buzz) return;
    buzz.classList.add('buzz-jump');
    setTimeout(() => buzz.classList.remove('buzz-jump'), 920);
  }

  function startBuzzWiggle() {
    stopBuzzWiggle();
    if (prefersReducedMotion()) return;
    KID.wiggleTimer = setInterval(() => {
      if (!KID.active) { stopBuzzWiggle(); return; }
      const buzz = document.getElementById('kidBuzz');
      if (!buzz || document.getElementById('kidChipOverlay')) return;
      buzz.classList.add('buzz-wiggle');
      setTimeout(() => buzz?.classList.remove('buzz-wiggle'), 900);
    }, 5000);
  }

  function stopBuzzWiggle() {
    clearInterval(KID.wiggleTimer);
    KID.wiggleTimer = null;
    document.getElementById('kidBuzz')?.classList.remove('buzz-wiggle');
  }

  // Tap chips: fixed, written lines only. Nothing is sent anywhere and no AI answers in Kid Mode
  // (Abhi, 13 Dec 2026; D8 stays: the child taps, never types or speaks).
  // A lesson can give its own picture chips per item: config.getChips(key, stage) ->
  //   [{ icon, say: { en, hi, bn } | string, then: 'English words spoken after it' (optional) }]
  // Otherwise these three safe lines are used.
  function kidChips() {
    const own = config.getChips?.(currentKey, currentStage);
    if (Array.isArray(own) && own.length) return own.slice(0, 6).map(c => typeof c.say === 'string' ? { ...c, say: L(c.say) } : c);
    const name = cleanSpeech(document.getElementById('cardEmoji')?.dataset.speak || config.getItemDisplayName(currentKey));
    return [
      { icon: '🔊', line: kline('chipSay'), then: name },
      { icon: '⭐', line: kline('chipCheer') },
      { icon: '🤗', line: kline('chipCalm') },
    ];
  }

  function kidShowChips() {
    if (document.getElementById('kidChipOverlay')) { kidDismissChips(); return; }
    const chips = kidChips();
    const overlay = document.createElement('div');
    overlay.id = 'kidChipOverlay';
    overlay.innerHTML = '<div class="kid-chips-container"></div>';
    const box = overlay.firstChild;
    chips.forEach(c => {
      const btn = document.createElement('button');
      btn.className = 'kid-chip'; btn.textContent = c.icon;
      btn.addEventListener('click', e => { e.stopPropagation(); kidChipAction(c); });
      box.appendChild(btn);
    });
    overlay.addEventListener('click', e => { if (e.target === overlay) kidDismissChips(); });
    document.getElementById('kidMode').appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('visible'));
  }

  function kidDismissChips() {
    const overlay = document.getElementById('kidChipOverlay');
    if (!overlay) return;
    overlay.classList.remove('visible');
    setTimeout(() => overlay.remove(), 260);
  }

  function kidChipAction(chip) {
    kidDismissChips();
    const parts = [];
    // A line with sounds in it: the words around the sound are said in the helper language, the sound never changes.
    if (chip.parts) parts.push(...chip.parts.map(p => { const t = lessonLoc && !p.clip && p.text ? lessonLoc(p.text) : ''; return t ? { ...p, text: t, lang: HELPER, fallback: p.text } : p; }));
    else if (chip.line) parts.push(helperPart(chip.line));
    else if (chip.say != null) parts.push({ text: pick(chip.say, HELPER), lang: pickedLang(chip.say, HELPER), fallback: pick(chip.say, 'en') });
    if (chip.then) parts.push({ text: chip.then, lang: 'en' });
    say(parts, { stage: currentStage });
    kidBuzzJump();
  }

  function spawnConfetti() {
    if (prefersReducedMotion()) {
      const screen = document.getElementById('kidDoneScreen');
      if (screen && !screen.querySelector('.kid-star-static')) {
        const stars = document.createElement('div');
        stars.className = 'kid-star-static';
        stars.textContent = '⭐ ⭐ ⭐';
        stars.style.cssText = 'font-size:32px;text-align:center;margin:8px 0;position:relative;z-index:5';
        screen.insertBefore(stars, screen.firstChild);
        setTimeout(() => stars.remove(), 3000);
      }
      return;
    }
    const screen = document.getElementById('kidDoneScreen');
    if (!screen) return;
    const COLORS = [
      'var(--vivid-red)', 'var(--vivid-blue)', 'var(--vivid-green)',
      'var(--vivid-yellow)', 'var(--vivid-purple)', 'var(--vivid-orange)'
    ];
    for (let i = 0; i < 24; i++) {
      const el = document.createElement('div');
      el.className = 'kid-confetti';
      el.style.cssText = [
        `left:${5 + Math.random() * 90}%`,
        `top:${5 + Math.random() * 30}%`,
        `background:${COLORS[i % COLORS.length]}`,
        `animation-delay:${(Math.random() * 0.4).toFixed(2)}s`,
        `animation-duration:${(1.2 + Math.random() * 0.9).toFixed(2)}s`,
        `width:${8 + Math.floor(Math.random() * 8)}px`,
        `height:${8 + Math.floor(Math.random() * 8)}px`,
        `border-radius:${Math.random() > 0.5 ? '50%' : '3px'}`,
        `transform:rotate(${Math.floor(Math.random() * 360)}deg)`,
      ].join(';');
      screen.appendChild(el);
      setTimeout(() => el.remove(), 2800);
    }
  }

  function startCardWobble() {
    stopCardWobble();
    if (prefersReducedMotion()) return;
    KID.wobbleTimer = setInterval(() => {
      if (KID.step !== 'cards') { stopCardWobble(); return; }
      const card = document.getElementById('flashcard');
      if (!card || card.classList.contains('flipped')) return;
      card.classList.add('kid-wobble');
      setTimeout(() => card?.classList.remove('kid-wobble'), 700);
    }, 3800);
  }

  function stopCardWobble() {
    clearInterval(KID.wobbleTimer);
    KID.wobbleTimer = null;
    document.getElementById('flashcard')?.classList.remove('kid-wobble');
  }

  function ensureKidSpeakerBtn() {
    if (document.getElementById('kidCardSpeaker')) return;
    const front = document.querySelector('#kidActivityWrap .flashcard-front');
    if (!front) return;
    const btn = document.createElement('button');
    btn.id = 'kidCardSpeaker';
    btn.setAttribute('aria-label', _kt('aListen'));
    btn.innerHTML = '🔊';
    btn.addEventListener('click', e => {
      e.stopPropagation();
      if (cardParts) { say(cardParts, { stage: currentStage }); return; }
      const speak = document.getElementById('cardEmoji')?.dataset.speak?.trim();
      const word  = speak || document.getElementById('cardWord')?.textContent?.trim();
      if (word) speakQuiz(word);
    });
    front.appendChild(btn);
  }

  function updateKidNav() {
    const fwd = document.getElementById('kidFwdBtn');
    const bk  = document.getElementById('kidBackBtn');
    const bar = document.getElementById('kidNavBar');
    if (!fwd || !bk || !bar) return;

    if (KID.step === 'done') {
      bar.style.display = 'none';
      return;
    }
    bar.style.display = '';

    if (KID.step === 'cards') {
      bk.style.visibility  = currentCard === 0 ? 'hidden' : '';
      fwd.style.visibility = '';
      fwd.disabled = false;
    } else if (KID.step === 'story') {
      // Story: the arrow appears once it has been read aloud.
      bk.style.visibility  = 'hidden';
      fwd.style.visibility = storyDone ? '' : 'hidden';
      fwd.disabled = !storyDone;
    } else {
      // Quiz: hide both arrows; the child answers on the screen.
      bk.style.visibility  = 'hidden';
      fwd.style.visibility = 'hidden';
    }
  }

  function updateKidDots() {
    const FLOW = STORY_FIRST ? ['cards', 'story', 'quiz'] : ['cards', 'quiz', 'story'];
    const idx  = FLOW.indexOf(KID.step);
    FLOW.forEach((s, i) => {
      const dot = document.getElementById('kidDot' + i);
      if (!dot) return;
      dot.className = 'kid-dot';
      if (i < idx) dot.classList.add('done');
      else if (i === idx) dot.classList.add('active');
    });
  }

  // Leaving Kid Mode: hold the lock 3 s, then the grown-up PIN (D7).
  async function requestKidExit() {
    kidLockEnd();
    if (!(await askPin())) return;
    if (FROM_HIVE) { location.href = '/app/dashboard.html'; return; }
    exitKidMode();
  }

  function kidLockStart() {
    KID.holdTimer = setTimeout(requestKidExit, 3000);
    document.getElementById('kidLockBtn')?.classList.add('holding');
  }

  function kidLockEnd() {
    clearTimeout(KID.holdTimer);
    document.getElementById('kidLockBtn')?.classList.remove('holding');
  }

  function showKidHint(msg) {
    const el = document.getElementById('kidHint');
    if (!el) return;
    showHelper(el, msg);
    el.classList.add('visible');
    setTimeout(() => el.classList.remove('visible'), 3500);
  }

  // ESC / browser back exits kid mode via fullscreenchange
  // Leaving full screen (Esc, swipe) no longer leaves Kid Mode: only the grown-up PIN does (D7).

  function injectKidModeDom() {
    // ── PWA meta: minimize browser chrome on mobile ──
    [['apple-mobile-web-app-capable','yes'],['mobile-web-app-capable','yes']].forEach(([n,v]) => {
      if (!document.querySelector(`meta[name="${n}"]`)) {
        const m = document.createElement('meta'); m.name = n; m.content = v;
        document.head.appendChild(m);
      }
    });

    // ── CSS ──
    // Pre-compute the encoded honeycomb SVG for the data-URI background
    const _hexSVG = encodeURIComponent(
      "<svg xmlns='http://www.w3.org/2000/svg' width='28' height='24'>" +
      "<polygon points='14,2 24,8.5 24,15.5 14,22 4,15.5 4,8.5' " +
      "fill='none' stroke='rgba(200,140,40,0.09)' stroke-width='1'/></svg>"
    );

    const style = document.createElement('style');
    style.textContent = `
      /* ═══════════════════════════════════════════
         KID MODE — injected by lesson-engine.js
         All selectors scoped to #kidMode / #kidActivityWrap
         to guarantee zero impact on parent view.
      ═══════════════════════════════════════════ */

      /* ── Vivid palette (learning objects only; chrome stays warm neutrals) ── */
      #kidMode {
        --vivid-red:    #E8281C;
        --vivid-blue:   #1C6AE8;
        --vivid-green:  #16A34A;
        --vivid-yellow: #FACC15;
        --vivid-purple: #7C3AED;
        --vivid-orange: #EA580C;
      }

      /* Overlay container — sky-gradient background replaces flat cream */
      #kidMode {
        display: none; position: fixed; inset: 0; z-index: 9999;
        background: linear-gradient(175deg, #A8DCEF 0%, #C6E8F2 28%, #F5E8C8 70%, #F0D88A 100%);
        flex-direction: column; overflow: hidden;
        font-family: 'Fredoka', 'Nunito', sans-serif;
        height: 100dvh; height: 100vh; /* dvh with vh fallback */
      }
      #kidMode.active { display: flex; }

      /* ── World backdrop (absolute, behind all content) ── */
      #kidBg {
        position: absolute; inset: 0; pointer-events: none; z-index: 0; overflow: hidden;
      }
      #kidBgDrip {
        position: absolute; top: 0; left: 0; right: 0; height: 36px; z-index: 2;
      }
      #kidBgDrip svg { display: block; width: 100%; height: 36px; }
      #kidBgHive {
        position: absolute; top: 54px; right: 14px; z-index: 2; opacity: .82;
        line-height: 0;
      }
      .kid-bg-bee {
        position: absolute; z-index: 2; line-height: 0;
        will-change: transform;
      }
      .kid-bee-1 { top: 10%; left:  6%; animation: kid-bee-drift1 16s ease-in-out infinite; }
      .kid-bee-2 { top: 22%; left: 52%; animation: kid-bee-drift2 21s ease-in-out infinite 3s; }
      .kid-bee-3 { top:  7%; left: 28%; animation: kid-bee-drift3 13s ease-in-out infinite 7s; }
      #kidBgGround {
        position: absolute; bottom: 0; left: 0; right: 0; z-index: 1; line-height: 0;
      }
      #kidBgGround svg { display: block; width: 100%; }

      /* ── Buzz the Bee character (lower corner) ── */
      #kidBuzz {
        position: absolute; bottom: 92px; right: 16px; z-index: 10;
        width: clamp(44px, 10dvh, 62px); height: auto; line-height: 0;
        cursor: pointer; animation: kid-buzz-bob 2.8s ease-in-out infinite;
        -webkit-user-select: none; user-select: none; touch-action: none;
        will-change: transform;
      }
      #kidBuzz svg { display: block; width: 100%; height: auto; }
      #kidBuzz.is-buddy { width: clamp(56px, 12dvh, 84px); }

      /* ── ANIMATIONS ── */
      @keyframes kid-bee-drift1 {
        0%   { transform: translate(0,    0)     rotate(0deg);   }
        20%  { transform: translate(22px,-18px)  rotate(-10deg); }
        45%  { transform: translate(40px, 12px)  rotate(7deg);   }
        70%  { transform: translate(18px,-24px)  rotate(-6deg);  }
        100% { transform: translate(0,    0)     rotate(0deg);   }
      }
      @keyframes kid-bee-drift2 {
        0%   { transform: translate(0,    0)     rotate(0deg); }
        30%  { transform: translate(-28px,14px)  rotate(9deg); }
        60%  { transform: translate(-12px,-20px) rotate(-7deg); }
        100% { transform: translate(0,    0)     rotate(0deg); }
      }
      @keyframes kid-bee-drift3 {
        0%   { transform: translate(0,    0)    rotate(0deg);   }
        35%  { transform: translate(16px, 20px) rotate(12deg);  }
        65%  { transform: translate(-10px, 8px) rotate(-5deg);  }
        100% { transform: translate(0,    0)    rotate(0deg);   }
      }
      @keyframes kid-buzz-bob {
        0%, 100% { transform: translateY(0);    }
        50%       { transform: translateY(-8px); }
      }
      @keyframes kid-buzz-jump {
        0%   { transform: translateY(0)     scale(1);    }
        30%  { transform: translateY(-28px) scale(1.15); }
        60%  { transform: translateY(-8px)  scale(1.05); }
        100% { transform: translateY(0)     scale(1);    }
      }
      #kidBuzz.buzz-jump  { animation: kid-buzz-jump  .92s ease-out forwards; }
      #kidBuzz.buzz-speak { animation: kid-buzz-jump  .55s ease-out forwards; }
      @keyframes kid-buzz-wiggle {
        0%, 100% { transform: translateY(0)    rotate(0deg);   }
        20%      { transform: translateY(-5px) rotate(-10deg); }
        45%      { transform: translateY(-3px) rotate(8deg);   }
        70%      { transform: translateY(-6px) rotate(-5deg);  }
      }
      #kidBuzz.buzz-wiggle { animation: kid-buzz-wiggle .9s ease-in-out; }
      @keyframes kid-buzz-thinking {
        0%, 100% { transform: translateY(0)    scale(1);    }
        50%      { transform: translateY(-7px) scale(1.12); }
      }
      #kidBuzz.buzz-thinking { animation: kid-buzz-thinking .65s ease-in-out infinite; }

      /* ── Buzz chip overlay ── */
      #kidChipOverlay {
        position: absolute; inset: 0; z-index: 15;
        background: rgba(0,0,0,.2);
        opacity: 0; transition: opacity .22s;
      }
      #kidChipOverlay.visible { opacity: 1; }
      .kid-chips-container {
        position: absolute; bottom: 196px; right: 14px;
        display: flex; flex-direction: column; align-items: center; gap: 12px;
      }
      .kid-chip {
        display: flex; align-items: center; justify-content: center;
        width: 72px; height: 72px;
        background: white; border: none; border-radius: 50%;
        font-size: clamp(28px, 6dvh, 40px);
        box-shadow: 0 6px 22px rgba(0,0,0,.22);
        cursor: pointer; touch-action: manipulation;
        animation: kid-chip-pop .24s cubic-bezier(.34,1.56,.64,1) both;
        -webkit-user-select: none; user-select: none;
      }
      .kid-chip:nth-child(1) { animation-delay: .04s; }
      .kid-chip:nth-child(2) { animation-delay: .10s; }
      .kid-chip:nth-child(3) { animation-delay: .16s; }
      .kid-chip:active { transform: scale(.88); }
      @keyframes kid-chip-pop {
        from { opacity: 0; transform: translateY(16px) scale(.82); }
        to   { opacity: 1; transform: translateY(0)    scale(1);   }
      }

      @keyframes kid-card-wobble {
        0%,100% { transform: rotate(0deg);  }
        20%      { transform: rotate(-3deg); }
        40%      { transform: rotate(3deg);  }
        60%      { transform: rotate(-2deg); }
        80%      { transform: rotate(2deg);  }
      }
      #kidActivityWrap .flashcard.kid-wobble {
        animation: kid-card-wobble .7s ease-in-out;
      }

      /* Confetti particles */
      .kid-confetti {
        position: absolute; z-index: 20; pointer-events: none;
        animation: kid-confetti-fall 1.8s ease-in forwards;
        will-change: transform, opacity;
      }
      @keyframes kid-confetti-fall {
        0%   { transform: translateY(0)     rotate(0deg);   opacity: 1; }
        80%  { opacity: 0.8; }
        100% { transform: translateY(150px) rotate(360deg); opacity: 0; }
      }

      /* ── Speaker button (card front, kid-layer only) ── */
      #kidCardSpeaker {
        display: none; /* hidden when flashcard is in parent view */
        position: absolute; bottom: 6px; left: 6px; z-index: 10; /* bottom-left, matches the card back */
        font-size: 1.6rem; background: rgba(255,255,255,.78); border: none;
        border-radius: 50%; width: 52px; height: 52px;
        align-items: center; justify-content: center;
        cursor: pointer; transition: background .15s;
        -webkit-user-select: none; user-select: none;
      }
      #kidActivityWrap .flashcard-front #kidCardSpeaker { display: flex; }
      #kidCardSpeaker:active { background: rgba(245,166,35,.3); }
      /* When flipped to the back, hide the front speaker — some mobile browsers leak
         an absolutely-positioned child through backface-visibility, showing it as a
         second speaker over the card back. The back has its own .card-back-speak. */
      #kidActivityWrap .flashcard.flipped #kidCardSpeaker { display: none !important; }

      /* ── Honeycomb texture on the flashcard area only ── */
      #kidActivityWrap .flashcard-area {
        background-image: url("data:image/svg+xml,${_hexSVG}");
        background-size: 28px 24px;
        background-repeat: repeat;
        border-radius: 16px;
      }

      /* ── Vivid colors on learning content ── */
      #kidActivityWrap .quiz-option.correct {
        box-shadow: 0 0 0 3px var(--vivid-green), 0 4px 16px rgba(22,163,74,.22);
      }
      #kidActivityWrap .story-illustration {
        filter: drop-shadow(0 0 12px rgba(245,195,35,.38));
      }
      /* Hide the illustration slot entirely when a lesson supplies no illustration
         (e.g. alphabet, whose photo lives inside the story text) — no empty box. */
      .story-illustration:empty { display: none !important; }
      #kidDoneScreen #kidDoneEmoji {
        filter: drop-shadow(0 0 20px rgba(250,204,21,.52));
      }

      /* ── NO-WORDS: hide option text labels (emoji carries the meaning) ── */
      #kidActivityWrap .quiz-option { font-size: 0 !important; }

      /* ── REDUCED MOTION ── */
      @media (prefers-reduced-motion: reduce) {
        .kid-bg-bee, #kidBuzz,
        #kidActivityWrap .flashcard.kid-wobble,
        .kid-confetti, .kid-chip { animation: none !important; }
        #kidChipOverlay { transition: none; }
      }

      /* Ensure flex content sits above the absolute #kidBg layer */
      #kidHeader, #kidActivityWrap, #kidDoneScreen, #kidNavBar {
        position: relative; z-index: 1;
      }

      /* During the quiz, hide the drifting bees — they float over the counting
         objects and make "How many?" ambiguous. */
      #kidMode[data-step="quiz"] .kid-bg-bee { display: none !important; }

      /* ── Header row: lock + progress bar placeholder ── */
      #kidHeader {
        display: flex; align-items: center;
        padding: 10px 14px; flex-shrink: 0; gap: 12px;
      }
      #kidLockBtn {
        font-size: 24px; background: none; border: 2px solid transparent;
        border-radius: 50%; width: 44px; height: 44px;
        display: flex; align-items: center; justify-content: center;
        cursor: pointer; transition: background .2s, border-color .2s;
        -webkit-user-select: none; user-select: none; touch-action: none;
        flex-shrink: 0;
      }
      #kidHiveBtn {
        font-size: 26px; width: 52px; height: 52px; border-radius: 50%; border: 0; flex-shrink: 0;
        background: rgba(255,255,255,.92); box-shadow: 0 2px 6px rgba(0,0,0,.18); cursor: pointer;
        display: flex; align-items: center; justify-content: center;
      }
      #kidHiveBtn[hidden] { display: none; }
      #kidLockBtn.holding {
        background: rgba(212,112,10,.15); border-color: var(--amber);
        animation: kid-lock-pulse 3s linear forwards;
      }
      @keyframes kid-lock-pulse {
        0%   { box-shadow: 0 0 0 0  rgba(212,112,10,.5); }
        100% { box-shadow: 0 0 0 24px rgba(212,112,10,0); }
      }
      #kidProgressPlaceholder {
        flex: 1; height: 8px; background: var(--comb); border-radius: 100px;
        /* Phase 3: replace with bee + honey-jar SVG progress visualization */
      }

      /* ── Activity content host ── */
      #kidActivityWrap {
        flex: 1; min-height: 0; overflow: hidden;
        display: flex; flex-direction: column;
        padding: 0 14px;
      }
      /* Hide parent-only chrome that lives inside the moved tabs */
      #kidMode .activity-tabs     { display: none !important; }
      #kidMode .worksheet-preview { display: none !important; }
      /* Tab divs become full-height flex columns inside the wrap */
      #kidActivityWrap .activity-content {
        display: flex !important; flex-direction: column;
        flex: 1; min-height: 0; padding: 0;
      }
      /* Hide parent chat panel while kid mode is active */
      body.kid-active .buzz-panel { display: none !important; }
      html:has(body.kid-active), body.kid-active { overflow: hidden !important; overscroll-behavior: none; }
      body.kid-active .page-wrap { visibility: hidden; }

      /* ── Number card FRONT: big numeral + honeypot grid (parent view + kid mode) ── */
      /* space-evenly + height:100% spreads the numeral and honeypots down the whole emoji
         area so the front fills the card (the word sits just below, via .card-word). */
      .num-combo {
        display: flex; flex-direction: column; align-items: center; justify-content: space-evenly;
        gap: 4px; width: 100%; height: 100%; max-height: 100%; overflow: hidden;
      }
      .num-big {
        font-size: 1em; font-weight: 700;
        color: var(--amber, #F5A623); line-height: 1;
      }
      /* Double-digit numerals (10–20): smaller so the tall glyph never clips off the top. */
      .num-big-2d { font-size: 0.58em; }

      /* ── Shared count grid: honeypots (front) + photos (back), centered adaptive rows ── */
      /* width:100% gives a definite reference so each photo's per-card max-width cap resolves. */
      .num-grid {
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        gap: 4px; width: 100%;
      }
      .num-grid-row {
        display: flex; flex-direction: row; align-items: center; justify-content: center;
        gap: 4px; width: 100%;
      }
      .num-grid img { margin: 0; }

      /* Quiz image — big bold numeral / number word (no counting objects). */
      .num-quiz-big {
        font-family: 'Fredoka One', 'Fredoka', cursive; font-weight: bold;
        font-size: clamp(48px, 10dvh, 80px); line-height: 1;
        color: var(--amber, #E8850A);
      }

      /* Honeypot size tiers (card front) — mirror the back photo tiers (getBackPhotoSize).
         Transparent, no border so the PNG never shows a white square. */
      .counting-obj-hero, .counting-obj-lg, .counting-obj-md,
      .counting-obj-sm, .counting-obj-xs, .counting-obj-xxs {
        height: auto; vertical-align: middle; background: transparent; border: none;
      }
      .counting-obj-hero { width: clamp(100px, 14dvh, 100px); }
      .counting-obj-lg   { width: clamp(80px,  12dvh,  80px); }
      .counting-obj-md   { width: clamp(70px,  10dvh,  70px); }
      .counting-obj-sm   { width: clamp(65px,   9dvh,  65px); }
      .counting-obj-xs   { width: clamp(60px,   8dvh,  60px); }
      .counting-obj-xxs  { width: clamp(50px,   7dvh,  50px); }

      /* ═══ Number card BACK (numbers lesson only) — parent view + Kid Mode ═══ */
      /* White face + white border so white-background photos blend seamlessly.
         Two selectors: the plain one wins in parent view; the #kidActivityWrap one
         is needed in Kid Mode to out-specify "#kidActivityWrap .flashcard-back". */
      body[data-lesson="numbers"] .flashcard-back,
      body[data-lesson="numbers"] #kidActivityWrap .flashcard-back {
        background: #FFFFFF; border-color: #FFFFFF; overflow: hidden; padding: 8px;
      }
      /* Remove the shell's static decorative speaker — keep only #cardBackText. */
      body[data-lesson="numbers"] .flashcard-back > div:not(#cardBackText) {
        display: none !important;
      }
      /* Let the back text host fill the card so the column can distribute top→bottom. */
      body[data-lesson="numbers"] #cardBackText {
        width: 100%; height: 100%;
        display: flex; align-items: stretch;
      }
      /* Back = a children's-book page: photo grid is the hero; word + speaker sit in corners. */
      .num-back {
        position: relative; flex: 1; width: 100%; min-height: 0;
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        background: #FFFFFF; overflow: hidden; padding: 0;
      }
      /* Photo grid zone — fills the center (the word + speaker are out of flow in corners).
         margin-top clears the absolute header labels so the first photo row never overlaps them. */
      .num-photo-zone {
        flex: 1; min-height: 0; width: 100%; margin-top: clamp(40px, 6dvh, 56px);
        display: flex; align-items: stretch; justify-content: center; overflow: hidden;
      }
      /* Hero card (single elephant): less top margin → more vertical room for the lone image. */
      .num-photo-zone-hero { margin-top: clamp(28px, 4dvh, 36px); }
      /* padding-top keeps the first row off the very top edge below the labels. */
      .num-photo-zone .num-grid { height: 100%; padding-top: 4px; }
      /* Content-height rows (not stretched) so the vertical gap between rows is the real 4px
         grid gap — equal to the horizontal gap — instead of tall rows with centered photos. */
      .num-photo-zone .num-grid-row { flex: 0 0 auto; }
      /* Photos: transparent + no border (no white squares). Capped by the tier width, by the
         per-card column cap (inline max-width), and by their row height (max-height:100%). */
      .num-photo {
        object-fit: contain; background: transparent; border: none;
        vertical-align: middle; display: inline-block; max-height: 100%;
      }
      .num-photo-hero .num-photo { max-width: 100%; max-height: 90%; }
      .num-photo-lg   .num-photo { width: clamp(160px, 30dvh, 280px); height: auto; }
      .num-photo-md   .num-photo { width: clamp(110px, 20dvh, 180px); height: auto; }
      .num-photo-sm   .num-photo { width: clamp(90px,  16dvh, 140px); height: auto; }
      .num-photo-xs   .num-photo { width: clamp(65px,  12dvh, 100px); height: auto; }
      .num-photo-xxs  .num-photo { width: clamp(60px,  10dvh,  85px); height: auto; }
      /* Header labels — numeral top-left, number word top-right. Big, bold, amber. */
      .num-back-numeral, .num-back-word {
        position: absolute; top: 4px; z-index: 2; pointer-events: none;
        font-family: 'Fredoka One', 'Fredoka', cursive; font-weight: bold;
        font-size: clamp(28px, 5dvh, 42px); line-height: 1;
        color: var(--amber, #E8850A);
      }
      .num-back-numeral { left: 10px; }
      .num-back-word    { right: 10px; }
      /* Fun fact — compact, centered, just below the photo grid. Padded clear of the corners. */
      .num-back-fact {
        flex: 0 0 auto; max-width: 100%; padding: 0 46px 2px;
        font-size: clamp(11px, 2dvh, 16px); line-height: 1.3;
        color: var(--moss, #6B8F3E); text-align: center;
      }
      /* Single speaker — small, bottom-left corner, out of the way (not centered). */
      .card-back-speak {
        position: absolute; bottom: 6px; left: 6px; z-index: 2;
        width: 52px; height: 52px;
        font-size: 1.6rem; line-height: 1;
        background: rgba(245,166,35,.14); border: none; border-radius: 50%;
        display: inline-flex; align-items: center; justify-content: center;
        cursor: pointer; -webkit-user-select: none; user-select: none;
        transition: background .15s;
      }
      .card-back-speak:active { background: rgba(245,166,35,.32); }

      /* ── Alphabet card back: white book page (mirrors the numbers-scoped back). ──
         The shell back has a green gradient + a static decorative 🔊 div; scope a white,
         full-bleed back for alphabet and hide that static speaker (the inline backHtml
         supplies its own .card-back-speak). */
      body[data-lesson="alphabet"] .flashcard-back,
      body[data-lesson="alphabet"] #kidActivityWrap .flashcard-back {
        background: #FFFFFF; border-color: #FFFFFF; overflow: hidden; padding: 0;
      }
      body[data-lesson="alphabet"] .flashcard-back > div:not(#cardBackText) {
        display: none !important;
      }
      body[data-lesson="alphabet"] #cardBackText {
        width: 100%; height: 100%; display: flex; padding: 0;
      }

      /* ── CARDS layout ── */
      /* Definitively hide all text nav chrome — real class is .flashcard-nav */
      #kidActivityWrap .flashcard-nav,
      #kidActivityWrap .card-nav,
      #kidActivityWrap .card-counter,
      #kidActivityWrap .card-btn      { display: none !important; }
      #kidActivityWrap .card-hint     { display: none !important; }

      #kidActivityWrap .flashcard-area {
        flex: 1; min-height: 0;
        display: flex; flex-direction: column;
        align-items: center; justify-content: center;
        gap: 0;
      }
      /* Card sized to fill ~75 % of the viewport height */
      #kidActivityWrap .flashcard {
        width:  min(90vw, 56dvh);
        height: min(72dvh, 112vw);
        max-width: unset; aspect-ratio: unset;
        border-radius: 24px;
        /* override any inline width/height the HTML shell may set */
      }
      #kidActivityWrap .flashcard-inner {
        height: 100%;
      }
      /* Force front absolute so it fills the enlarged card
         (numbers / colors-shapes shells use position:relative for content-driven height;
          in kid mode we always have a fixed card size) */
      #kidActivityWrap .flashcard-front {
        position: absolute !important; inset: 0 !important;
        display: flex !important; flex-direction: column;
        align-items: center; justify-content: space-evenly;
        gap: 2px; padding: 10px; overflow: hidden;
      }
      #kidActivityWrap .card-emoji {
        font-size: clamp(80px, 24dvh, 180px);
        line-height: 1; flex: 1; min-height: 0; margin: 0;
        display: flex; align-items: center; justify-content: center;
        text-align: center; overflow: hidden;
      }
      /* Scale up inline SVGs (colors-shapes, numbers ten-frames) */
      #kidActivityWrap .card-emoji svg {
        width:  clamp(110px, 30dvh, 240px) !important;
        height: clamp(110px, 30dvh, 240px) !important;
      }
      #kidActivityWrap .card-word {
        font-size: clamp(22px, 5.5dvh, 44px); flex-shrink: 0;
      }
      #kidActivityWrap .flashcard-back {
        display: flex; align-items: center; justify-content: center;
        padding: 20px; overflow: hidden;
      }
      #kidActivityWrap .card-back-text {
        font-size: clamp(12px, 2.8dvh, 22px);
        line-height: 1.45; overflow: hidden; text-align: center;
      }

      /* ── Parent/desktop quiz layout (consolidated). Scoped to body:not(.kid-active) so none
         of it leaks into the same #tab-quiz element after it's relocated into #kidActivityWrap
         in Kid Mode. The body+id+class chain also out-specifies the shell's .quiz-* rules. ── */
      /* Push content to bottom, tight spacing */
      body:not(.kid-active) #tab-quiz.active {
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        padding: 8px 0 0 0;
        overflow-y: auto;
      }
      /* Photo gets remaining top space */
      body:not(.kid-active) #tab-quiz .quiz-image {
        flex: 1 1 auto;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-top: clamp(8px, 2dvh, 16px);
        min-height: 0;
      }
      /* Question text tight to options */
      body:not(.kid-active) #tab-quiz .quiz-question {
        margin-bottom: 4px;
      }
      /* Options grid — centered, compact, close to Next button */
      body:not(.kid-active) #tab-quiz .quiz-options {
        max-width: min(100%, 500px);
        margin: 0 auto 4px auto;
        gap: 6px;
      }
      /* Option tiles — half the current height, tight padding */
      body:not(.kid-active) #tab-quiz .quiz-option {
        height: clamp(36px, 5dvh, 48px);
        max-height: clamp(36px, 5dvh, 48px);
        min-height: 0;
        padding: 4px 10px;
        font-size: 20px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
      }
      /* Hide emoji slot in parent quiz — alphabet options are just letters */
      body:not(.kid-active) #tab-quiz .quiz-option .opt-emoji {
        display: none;
      }

      /* ── QUIZ layout — three balanced zones ── */
      #kidActivityWrap #tab-quiz {
        gap: clamp(4px, 1dvh, 10px); padding: clamp(4px, 1dvh, 8px) 0 0;
      }
      /* ZONE 1: stage — counting objects / numeral / decorative emoji.
         Grows to ~50-55% of the quiz zone so objects display large & countable. */
      #kidActivityWrap .quiz-image {
        flex: 1.3 1 0; min-height: 0; overflow: hidden;
        font-size: clamp(44px, 13dvh, 88px); line-height: 1.05;
        display: flex; align-items: center; justify-content: center;
        flex-wrap: wrap; word-break: break-all;
      }
      #kidActivityWrap .quiz-image svg {
        width:  clamp(64px, 16dvh, 120px) !important;
        height: clamp(64px, 16dvh, 120px) !important;
      }
      /* ZONE 2: prompt — question + feedback */
      #kidActivityWrap .quiz-question {
        flex: 0 0 auto;
        font-size: clamp(14px, 3dvh, 22px);
        text-align: center; margin: 0;
      }
      #kidActivityWrap .quiz-feedback {
        flex: 0 0 auto;
        font-size: clamp(12px, 2.8dvh, 18px) !important;
        min-height: clamp(18px, 3.5dvh, 28px);
      }
      /* ZONE 3: actions — 2×2 grid, ~45% share; tiles stay tappable but not oversized. */
      #kidActivityWrap .quiz-options {
        flex: 1 1 0; min-height: 0; max-height: 42dvh;
        display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr;
        gap: 8px;
      }
      /* L6: three answers never leave a hole: 2 + 1 centred in portrait, one row of 3 in landscape */
      #kidActivityWrap .quiz-options:has(> .quiz-option:nth-child(3):last-child) > .quiz-option:last-child {
        grid-column: 1 / -1; justify-self: center; width: calc(50% - 4px);
      }
      @media (min-aspect-ratio: 1/1) {
        #kidActivityWrap .quiz-options:has(> .quiz-option:nth-child(3):last-child) {
          grid-template-columns: repeat(3, 1fr); grid-template-rows: 1fr;
          width: 100%; max-width: 860px; margin-inline: auto;
        }
        #kidActivityWrap .quiz-options:has(> .quiz-option:nth-child(3):last-child) > .quiz-option:last-child {
          grid-column: auto; justify-self: stretch; width: auto;
        }
      }
      #kidActivityWrap .quiz-option {
        min-height: clamp(60px, 9dvh, 84px);
        padding: 6px 4px;
        display: flex; flex-direction: column;
        align-items: center; justify-content: center; gap: 4px;
        border-radius: 14px;
      }
      #kidActivityWrap .opt-emoji {
        font-size: clamp(22px, 5.5dvh, 42px) !important; line-height: 1; display: block;
      }
      #kidActivityWrap .opt-emoji svg {
        width:  clamp(26px, 6dvh, 46px) !important;
        height: clamp(26px, 6dvh, 46px) !important;
      }
      #kidActivityWrap #nextQBtn {
        flex: 0 0 auto;
        font-size: clamp(13px, 3dvh, 20px);
        padding: clamp(8px, 1.6dvh, 14px) clamp(16px, 3vw, 26px);
        margin-top: 2px; border-radius: 100px;
      }

      /* ── STORY layout — three balanced zones, no scroll ── */
      #kidActivityWrap #tab-story {
        align-items: center; justify-content: flex-start;
        gap: clamp(6px, 1.5dvh, 14px);
        text-align: center; padding: clamp(4px, 1dvh, 10px) 0 0;
      }
      /* ZONE 1: stage — story emoji/photo, compact so text gets more room.
         width:100% gives a stable reference for a percentage-width <img> child. */
      #kidActivityWrap .story-illustration {
        flex: 0 0 auto; width: 100%;
        font-size: clamp(36px, 9dvh, 68px); line-height: 1;
      }
      /* ZONE 2: prompt — auto-scales to fill remaining space, NO scroll ever */
      #kidActivityWrap #storyText {
        flex: 1; min-height: 0; overflow: hidden;
        font-size: clamp(11px, 2.6dvh, 20px);
        line-height: 1.45; text-align: center;
        padding: 0 4px; width: 100%;
      }
      /* Strip any left-align or list-indent the subject config may have set */
      #kidActivityWrap #storyText p,
      #kidActivityWrap #storyText ul,
      #kidActivityWrap #storyText li { text-align: center; list-style: none; padding: 0; margin: 0; }
      /* ZONE 3: actions */
      #kidActivityWrap .story-actions {
        flex: 0 0 auto;
        display: flex; gap: 12px;
        flex-wrap: wrap; justify-content: center; align-items: center;
        padding-bottom: clamp(4px, 1dvh, 10px);
      }
      #kidActivityWrap .story-actions button {
        font-family: 'Fredoka', sans-serif;
        font-size: clamp(14px, 3.2dvh, 22px); font-weight: 700;
        padding: clamp(10px, 1.8dvh, 16px) clamp(18px, 4vw, 32px);
        border-radius: 100px;
      }

      /* ── DONE / celebration screen ── */
      #kidDoneScreen {
        display: none; flex: 1; flex-direction: column;
        align-items: center; justify-content: center;
        gap: clamp(14px, 3dvh, 28px); padding: 28px; text-align: center;
      }
      .kid-done-emoji {
        font-size: clamp(72px, 18dvh, 130px); line-height: 1;
      }
      .kid-done-label {
        font-family: 'Fredoka', sans-serif;
        font-size: clamp(20px, 4.5dvh, 34px);
        font-weight: 700; color: var(--amber); margin: 0;
      }
      .kid-done-actions {
        display: flex; gap: 16px; align-items: center; justify-content: center; flex-wrap: wrap;
      }
      /* Giant → for "next item" — thumb-reachable, honey-colored */
      .kid-next-item-btn {
        font-size: clamp(30px, 7dvh, 52px); font-weight: 700; line-height: 1;
        background: var(--honey); border: none; border-radius: 50%; color: white;
        width: clamp(70px, 15dvh, 104px); height: clamp(70px, 15dvh, 104px);
        display: flex; align-items: center; justify-content: center;
        cursor: pointer; transition: all .18s;
        box-shadow: 0 6px 24px rgba(200,120,20,.4);
        -webkit-user-select: none; user-select: none;
      }
      .kid-next-item-btn:active { transform: scale(0.93); }
      /* Smaller exit button for last-item screen */
      .kid-done-exit-btn {
        font-family: 'Fredoka', sans-serif;
        font-size: clamp(15px, 3.5dvh, 22px); font-weight: 700;
        background: var(--honey-pale); color: var(--amber);
        border: 2px solid var(--honey-light); border-radius: 100px;
        padding: clamp(10px, 2dvh, 14px) clamp(22px, 4vw, 36px);
        cursor: pointer; transition: all .18s;
      }
      .kid-done-exit-btn:hover { background: var(--honey-light); }

      /* ── Nav bar: ← dots → (cards step only) ── */
      #kidNavBar {
        display: flex; align-items: center; justify-content: space-between;
        padding: 10px 18px; flex-shrink: 0;
        background: var(--cream); border-top: 2px solid var(--comb);
      }
      .kid-arrow {
        font-size: clamp(24px, 6vw, 32px); font-weight: 700; line-height: 1;
        background: var(--honey-pale); border: 3px solid var(--honey-light);
        border-radius: 50%;
        width:  clamp(54px, 13vw, 70px);
        height: clamp(54px, 13vw, 70px);
        display: flex; align-items: center; justify-content: center;
        cursor: pointer; transition: all .18s; flex-shrink: 0;
        -webkit-user-select: none; user-select: none;
      }
      .kid-arrow:disabled { opacity: .3; cursor: default; }
      .kid-arrow:not(:disabled):active { transform: scale(0.91); background: var(--honey-light); }
      .kid-step-dots { display: flex; gap: 10px; align-items: center; }
      .kid-dot {
        width: 12px; height: 12px; border-radius: 50%;
        background: var(--comb); transition: all .3s;
      }
      .kid-dot.active { background: var(--honey); transform: scale(1.4); box-shadow: 0 0 0 3px rgba(245,166,35,.25); }
      .kid-dot.done   { background: var(--leaf); }

      /* ── Hint toast ── */
      #kidHint {
        position: fixed; top: 16px; left: 62px;   /* beside the lock it explains; never over a question */
        background: rgba(58,42,10,.88); color: white;
        padding: 8px 16px; border-radius: 100px;
        font-family: 'Fredoka', sans-serif; font-size: 15px; font-weight: 700;
        z-index: 10000; opacity: 0; transition: opacity .35s;
        pointer-events: none; white-space: nowrap;
      }
      #kidHint.visible { opacity: 1; }

      /* ── Hand-to-child button (parent nav, injected) ── */
      .hand-to-child-btn {
        display: flex; align-items: center; gap: 6px;
        background: var(--honey); border: none; border-radius: 100px;
        padding: 8px 16px;
        font-family: 'Fredoka', sans-serif; font-size: 15px; font-weight: 700;
        color: white; cursor: pointer; transition: all .18s;
        box-shadow: 0 3px 12px rgba(200,120,20,.25); white-space: nowrap;
      }
      .hand-to-child-btn:hover { background: var(--honey-deep); transform: translateY(-1px); }
    `;
    document.head.appendChild(style);

    // ── KID MODE OVERLAY HTML ──
    const km = document.createElement('div');
    km.id = 'kidMode';
    km.setAttribute('role', 'dialog');
    km.setAttribute('aria-modal', 'true');
    km.setAttribute('aria-label', 'Kid mode');
    km.innerHTML = `
      <div id="kidBg" aria-hidden="true">
        <div id="kidBgDrip"></div>
        <div id="kidBgHive"></div>
        <div class="kid-bg-bee kid-bee-1"></div>
        <div class="kid-bg-bee kid-bee-2"></div>
        <div class="kid-bg-bee kid-bee-3"></div>
        <div id="kidBgGround"></div>
      </div>
      <div id="kidHeader">
        <button id="kidLockBtn" aria-label="Hold 3 seconds to exit kid mode">🔒</button>
        <div id="kidProgressPlaceholder" aria-hidden="true"></div>
        <button id="kidHiveBtn" type="button" aria-label="Back to the Hive" hidden>🏠</button>
      </div>
      <div id="kidActivityWrap" aria-live="polite"></div>
      <div id="kidDoneScreen">
        <div class="kid-done-emoji" id="kidDoneEmoji">🎉</div>
        <p class="kid-done-label" id="kidDoneLabel">Well done!</p>
        <div class="kid-done-actions">
          <button class="kid-next-item-btn" id="kidNextItemBtn" aria-label="Next">→</button>
          <button class="kid-done-exit-btn" id="kidDoneExitBtn">✅ All done</button>
        </div>
      </div>
      <div id="kidNavBar">
        <button class="kid-arrow" id="kidBackBtn" aria-label="Previous card">←</button>
        <div class="kid-step-dots" aria-hidden="true">
          <span class="kid-dot" id="kidDot0"></span>
          <span class="kid-dot" id="kidDot1"></span>
          <span class="kid-dot" id="kidDot2"></span>
        </div>
        <button class="kid-arrow" id="kidFwdBtn" aria-label="Next card">→</button>
      </div>
      <div id="kidBuzz" role="button" tabindex="0" aria-label="Buzz says hi — tap me!"></div>
    `;
    document.body.appendChild(km);
    // Kid Mode labels in the helper language (the button text and what a screen reader says).
    if (HELPER !== 'en') {
      const nq = document.getElementById('nextQBtn'); if (nq) { nq.textContent = _kt('nextQuestion'); applyLang(nq, HELPER); }
      for (const [id, key] of [['kidLockBtn', 'aLock'], ['kidHiveBtn', 'aHive'], ['kidNextItemBtn', 'aNext'], ['kidBackBtn', 'aPrevCard'], ['kidFwdBtn', 'aNextCard']]) document.getElementById(id)?.setAttribute('aria-label', _kt(key));
      document.getElementById('kidBuzz')?.setAttribute('aria-label', _kt('aBuddy', 'Buzz'));
    }

    // ── Buzz — front-facing bee SVG ──
    document.getElementById('kidBuzz').innerHTML =
      "<svg viewBox='0 0 58 66' xmlns='http://www.w3.org/2000/svg'>" +
        // Wings (behind body, slight transparency)
        "<ellipse cx='12' cy='34' rx='12' ry='7.5' transform='rotate(-22 12 34)' fill='rgba(235,248,255,.88)' stroke='#C8A820' stroke-width='.7'/>" +
        "<ellipse cx='46' cy='34' rx='12' ry='7.5' transform='rotate(22 46 34)' fill='rgba(235,248,255,.88)' stroke='#C8A820' stroke-width='.7'/>" +
        // Body
        "<ellipse cx='29' cy='48' rx='12' ry='16' fill='#F5C823'/>" +
        "<path d='M17.5,44 Q29,47 40.5,44 L40.5,51 Q29,54 17.5,51 Z' fill='#2A1A05'/>" +
        "<path d='M18.5,55 Q29,58 39.5,55 L39,61 Q29,64 19,61 Z' fill='#2A1A05'/>" +
        // Head
        "<circle cx='29' cy='22' r='15' fill='#F5C823'/>" +
        // Antennae
        "<line x1='24' y1='10' x2='17' y2='3' stroke='#2A1A05' stroke-width='1.6' stroke-linecap='round'/>" +
        "<line x1='34' y1='10' x2='41' y2='3' stroke='#2A1A05' stroke-width='1.6' stroke-linecap='round'/>" +
        "<circle cx='16.5' cy='2.5' r='2.6' fill='#F5C823' stroke='#2A1A05' stroke-width='1.2'/>" +
        "<circle cx='41.5' cy='2.5' r='2.6' fill='#F5C823' stroke='#2A1A05' stroke-width='1.2'/>" +
        // Eyes
        "<circle cx='22' cy='20' r='5.5' fill='white'/>" +
        "<circle cx='36' cy='20' r='5.5' fill='white'/>" +
        "<circle cx='23' cy='20' r='3.2' fill='#1A0A00'/>" +
        "<circle cx='37' cy='20' r='3.2' fill='#1A0A00'/>" +
        "<circle cx='23.8' cy='18.8' r='1.1' fill='white'/>" +
        "<circle cx='37.8' cy='18.8' r='1.1' fill='white'/>" +
        // Smile
        "<path d='M23,28 Q29,33.5 35,28' stroke='#2A1A05' stroke-width='2' fill='none' stroke-linecap='round'/>" +
        // Cheek blush
        "<ellipse cx='16' cy='26' rx='4' ry='2.5' fill='rgba(255,110,110,.22)'/>" +
        "<ellipse cx='42' cy='26' rx='4' ry='2.5' fill='rgba(255,110,110,.22)'/>" +
      "</svg>";

    // ── WORLD SVGs ──
    document.getElementById('kidBgDrip').innerHTML =
      "<svg viewBox='0 0 400 32' preserveAspectRatio='none' xmlns='http://www.w3.org/2000/svg'>" +
        "<rect x='0' y='0' width='400' height='10' fill='#F5A623'/>" +
        "<path d='M76,10 L76,19 Q76,30 80,30 Q84,30 84,19 L84,10 Z' fill='#F5A623'/>" +
        "<path d='M216,10 L216,22 Q216,32 220,32 Q224,32 224,22 L224,10 Z' fill='#F5A623'/>" +
        "<path d='M336,10 L336,17 Q336,26 340,26 Q344,26 344,17 L344,10 Z' fill='#F5A623'/>" +
      "</svg>";

    document.getElementById('kidBgHive').innerHTML =
      "<svg viewBox='0 0 88 112' width='68' height='86' xmlns='http://www.w3.org/2000/svg'>" +
        "<rect x='40' y='0' width='8' height='22' rx='3' fill='#8B6A3E'/>" +
        "<ellipse cx='26' cy='8' rx='14' ry='5' fill='#5A9A2A' transform='rotate(-25,26,8)'/>" +
        "<ellipse cx='62' cy='13' rx='12' ry='4.5' fill='#4A8A20' transform='rotate(22,62,13)'/>" +
        "<path d='M44,22 Q44,30 44,32' stroke='#C8901A' stroke-width='2' fill='none'/>" +
        "<path d='M16,108 Q16,58 24,38 Q32,20 44,18 Q56,20 64,38 Q72,58 72,108 Z' fill='#F5A623'/>" +
        "<ellipse cx='44' cy='100' rx='28' ry='5.5' fill='none' stroke='#B87010' stroke-width='1.2' opacity='.5'/>" +
        "<ellipse cx='44' cy='90'  rx='26' ry='5'   fill='none' stroke='#B87010' stroke-width='1.2' opacity='.5'/>" +
        "<ellipse cx='44' cy='80'  rx='23' ry='4.5' fill='none' stroke='#B87010' stroke-width='1.2' opacity='.5'/>" +
        "<ellipse cx='44' cy='70'  rx='19' ry='4'   fill='none' stroke='#B87010' stroke-width='1.2' opacity='.5'/>" +
        "<ellipse cx='44' cy='61'  rx='15' ry='3.5' fill='none' stroke='#B87010' stroke-width='1.2' opacity='.5'/>" +
        "<ellipse cx='44' cy='53'  rx='11' ry='3'   fill='none' stroke='#B87010' stroke-width='1.2' opacity='.5'/>" +
        "<ellipse cx='44' cy='46'  rx='7'  ry='2.5' fill='none' stroke='#B87010' stroke-width='1.2' opacity='.5'/>" +
        "<ellipse cx='44' cy='107' rx='29' ry='6' fill='#D4780A'/>" +
        "<ellipse cx='44' cy='95'  rx='10' ry='6' fill='#1A0A00'/>" +
        "<ellipse cx='44' cy='95'  rx='13' ry='8' fill='none' stroke='#F5C823' stroke-width='1.5' opacity='.4'/>" +
      "</svg>";

    const _beeSVG =
      "<svg viewBox='0 0 36 24' width='28' height='18' xmlns='http://www.w3.org/2000/svg' style='overflow:visible'>" +
        "<ellipse cx='13' cy='8' rx='11' ry='5' fill='rgba(255,255,255,0.7)' stroke='#d4b040' stroke-width='0.6'/>" +
        "<ellipse cx='23' cy='8' rx='11' ry='5' fill='rgba(255,255,255,0.7)' stroke='#d4b040' stroke-width='0.6'/>" +
        "<ellipse cx='18' cy='16' rx='11' ry='7' fill='#F5C823'/>" +
        "<path d='M8,16 Q18,14 28,16 M8,19 Q18,17 28,19' stroke='#2A1A05' stroke-width='2.5' fill='none'/>" +
        "<circle cx='18' cy='7' r='5.5' fill='#F5C823'/>" +
        "<circle cx='16' cy='6' r='1.3' fill='#2A1A05'/><circle cx='20' cy='6' r='1.3' fill='#2A1A05'/>" +
        "<path d='M15,3 Q11,0 10,-1 M21,3 Q25,0 26,-1' stroke='#2A1A05' stroke-width='1.2' fill='none'/>" +
        "<circle cx='10' cy='-1' r='1.3' fill='#2A1A05'/><circle cx='26' cy='-1' r='1.3' fill='#2A1A05'/>" +
      "</svg>";
    document.querySelectorAll('.kid-bg-bee').forEach(el => { el.innerHTML = _beeSVG; });

    document.getElementById('kidBgGround').innerHTML =
      "<svg viewBox='0 0 1000 80' width='100%' height='80' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'>" +
        "<path d='M0,45 C120,18 250,62 400,32 C540,8 660,55 800,28 C900,10 960,42 1000,22 L1000,80 L0,80 Z' fill='#88C03A'/>" +
        "<path d='M0,62 C100,38 220,72 360,52 C480,34 600,68 740,50 C850,34 940,60 1000,44 L1000,80 L0,80 Z' fill='#5A9020'/>" +
        "<g transform='translate(140,40)'>" +
          "<line x1='0' y1='6' x2='0' y2='22' stroke='#3A8020' stroke-width='2.5'/>" +
          "<circle cx='-5' cy='-3' r='4.5' fill='#FF8C00'/><circle cx='5' cy='-3' r='4.5' fill='#FF8C00'/>" +
          "<circle cx='0' cy='-8' r='4.5' fill='#FF8C00'/><circle cx='-4' cy='5' r='4' fill='#FF8C00'/><circle cx='4' cy='5' r='4' fill='#FF8C00'/>" +
          "<circle cx='0' cy='0' r='5.5' fill='#FFD700'/>" +
        "</g>" +
        "<g transform='translate(490,32)'>" +
          "<line x1='0' y1='5' x2='-2' y2='20' stroke='#3A8020' stroke-width='2'/>" +
          "<circle cx='-5' cy='-3' r='3.8' fill='#FF1493'/><circle cx='5' cy='-3' r='3.8' fill='#FF1493'/>" +
          "<circle cx='0' cy='-7' r='3.8' fill='#FF1493'/><circle cx='-4' cy='4' r='3.5' fill='#FF1493'/><circle cx='4' cy='4' r='3.5' fill='#FF1493'/>" +
          "<circle cx='0' cy='0' r='5' fill='#FF69B4'/>" +
        "</g>" +
        "<g transform='translate(810,44)'>" +
          "<line x1='0' y1='5' x2='2' y2='18' stroke='#3A8020' stroke-width='2'/>" +
          "<circle cx='-5' cy='-3' r='3.8' fill='#9B0090'/><circle cx='5' cy='-3' r='3.8' fill='#9B0090'/>" +
          "<circle cx='0' cy='-7' r='3.8' fill='#9B0090'/><circle cx='-4' cy='4' r='3.5' fill='#9B0090'/><circle cx='4' cy='4' r='3.5' fill='#9B0090'/>" +
          "<circle cx='0' cy='0' r='5' fill='#DA70D6'/>" +
        "</g>" +
      "</svg>";

    // ── Buzz tap event ──
    // The child's own buddy (chosen with a parent in Settings) stands in the corner instead of Buzz.
    if (PREFS.buddy) {
      const corner = document.getElementById('kidBuzz'), name = buddyByName(PREFS.buddy);
      corner.innerHTML = buddySVG(name); corner.classList.add('kw-buddy', 'is-buddy');
      corner.setAttribute('aria-label', _kt('aBuddy', name));
    }
    const _buzz = document.getElementById('kidBuzz');
    _buzz.addEventListener('click', kidBuzzTap);
    _buzz.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); kidBuzzTap(); } });

    // ── HINT TOAST ──
    const hint = document.createElement('div');
    hint.id = 'kidHint';
    hint.setAttribute('aria-live', 'assertive');
    hint.setAttribute('aria-atomic', 'true');
    document.body.appendChild(hint);

    // ── HAND-TO-CHILD BUTTON in parent nav ──
    const navRight = document.querySelector('.nav-right');
    if (navRight) {
      const htcBtn = document.createElement('button');
      htcBtn.className = 'hand-to-child-btn';
      htcBtn.textContent = '🧒 Hand to child';
      htcBtn.onclick = async () => { if (await ensurePin()) { lock(); enterKidMode(); } };
      navRight.insertBefore(htcBtn, navRight.firstChild);
    }

    // ── EVENT WIRING ──
    document.getElementById('kidLockBtn').addEventListener('pointerdown',  kidLockStart);
    document.getElementById('kidLockBtn').addEventListener('pointerup',    kidLockEnd);
    document.getElementById('kidLockBtn').addEventListener('pointerleave', kidLockEnd);
    document.getElementById('kidLockBtn').addEventListener('pointercancel',kidLockEnd);
    // A child can leave a sitting for another honeycomb at any time (finished items are already saved).
    // Read-along stories: once the story has been told, a tap on a word says that word.
    document.getElementById('storyText').addEventListener('click', e => {
      const w = e.target.closest?.('.story-w');
      if (w && e.currentTarget.classList.contains('can-tap')) { w.classList.add('said'); setTimeout(() => w.classList.remove('said'), 700); speakContent(w.textContent.replace(/[^\p{L}\p{N}'’-]/gu, '')); }
    });
    const hiveBtn = document.getElementById('kidHiveBtn');
    hiveBtn.hidden = !FROM_HIVE;
    hiveBtn.addEventListener('click', () => { stopSpeech(); location.href = '/app/kid.html'; });
    document.getElementById('kidBackBtn').addEventListener('click', kidBack);
    document.getElementById('kidFwdBtn').addEventListener('click',  kidAdvance);
    document.getElementById('kidNextItemBtn').addEventListener('click', kidNextItem);
    document.getElementById('kidDoneExitBtn').addEventListener('click', () => {
      if (!FROM_HIVE) { requestKidExit(); return; }
      // Buzz says goodbye for this subject, then the Hive opens (at once if there is nothing to say or no voice).
      const bye = subjectLine('bye');
      let gone = false; const go = () => { if (!gone) { gone = true; location.href = '/app/kid.html'; } };
      if (!bye) { go(); return; }
      say(bye, { stage: currentStage, onend: go });
      setTimeout(go, 3500);
    });
  }

  // ── GLOBAL HANDLERS (inline onclick in HTML) ──
  window.setStage      = setStage;
  window.switchTab     = switchTab;
  window.flipCard      = flipCard;
  window.prevCard      = prevCard;
  window.nextCard      = nextCard;
  window.nextQuestion  = nextQuestion;
  window.listenStory   = listenStory;
  window.finishStory   = finishStory;
  window.printWorksheet= printWorksheet;
  window.printPack     = printPack;
  window.closeModal    = closeModal;
  window.nextItem      = nextItem;
  // Kid mode (also wired via addEventListener in injectKidModeDom, exposed here for completeness)
  window.enterKidMode  = enterKidMode;
  window.exitKidMode   = exitKidMode;
  window.kidAdvance    = kidAdvance;
  window.kidBack       = kidBack;
  window.kidNextItem   = kidNextItem;
}

# LearnHives: STATUS

**The one status page.** Read this first after any break. Updated at each weekly handoff.
The code and git history beat anything written here; if they disagree, fix this page.
Old plans are in `docs/archive/` (history only).

_Last updated: 31 Dec 2026_

---

## Goal
Launch **Mon 29 Mar 2027** (likely range: to mid-April). Launch thin: every subject works, English finished first,
then Hindi and Bengali. First paying families around May–June 2027.

## Build plan to launch (agreed 13 Dec 2026)
| When | What | Who |
|---|---|---|
| 14 Dec – 3 Jan | Engine fixes (session unit + resume + 20-min daily cap, non-reader quiz, Numbers by quantity, phonics, story narration, en-GB voice, calm learning screens). Multi-language engine: helper languages EN / HI / BN, built for any script incl. right-to-left. Scripted buddy/Buzz line library with tap chips. Rubric update. | Claude builds; **Abhi says "start" first** |
| By early Jan | Supabase: new project in Mumbai (created 14 Dec). Run `supabase/schema.sql`, set the keys in Vercel, send Claude the publishable key. | Abhi |
| 4 – 17 Jan | Numbers and Sounds & Letters rebuilt in English. AI voice sample. | Claude builds · **Abhi records phonics sounds, picks the voice** |
| 18 Jan – 21 Feb | The other 13 subjects, thin (rebalanced list). | Claude builds · Abhi spot-checks on the preview |
| 1 Feb – 7 Mar | Hindi and Bengali: AI translation + AI pre-check. | Claude · **Abhi reviews both languages** |
| February | Legal drafts (privacy, terms, refunds, consent), lawyer review (consent method changes sign-up), Stripe live, Vercel Pro. | Claude drafts · **Abhi + lawyer decide, Abhi switches on** |
| 8 – 26 Mar | Beta with 3–5 families; fix what they find. | Abhi recruits · Claude fixes |
| 29 Mar | Launch: Abhi merges `site/full-build` to `main` after the Before launch list is all ticked. | **Abhi** |

How each step runs: Claude builds on a `claude/*` branch → own screenshot + rubric gate → `site/full-build` preview →
Abhi looks when a phase ends (one consolidated question, no click-through lists) → next phase.
Abhi decides: start of engine work, voice, prices, legal text, Stripe/Vercel/Supabase settings, merge to `main`.

## Two lines of work
- **`main` → learnhives.com (live):** an "opening soon" page only (since 13 Dec 2026). Only Abhi merges to `main`.
- **`site/full-build` → preview** https://website-git-site-full-build-learn-hives-projects.vercel.app : the whole site,
  built and tested here, merged to `main` at launch. Claude merges into it after its own screenshot gate.

## On `site/full-build` today (13 Dec 2026)
- Landing with honest copy (no invented numbers or reviews), Log in link. Pricing marked as indicative.
- Parent side (calm palette, one menu: My children · Settings · Plans): dashboard child cards show progress and
  "Hand to <child>"; child progress page (minutes this week, per subject finished / worth practising);
  Settings (buddy, scene, grown-up PIN, clear progress on this device).
- Kid side: Hive map (`app/kid.html`): honeycomb of 14 subjects (honey = progress), scene + falling shapes, talking buddy,
  Buzz as host. Lessons open from it in Kid Mode with the child's scene; shapes calm down during questions.
- Grown-up PIN (D7): set on first hand-over, needed to leave Kid Mode; 5 wrong tries = 5-minute rest. Parent pages
  send a locked device back to the Hive. Esc / leaving full screen no longer exits Kid Mode.
- Progress kept per child (browser storage until the Supabase tables exist). Fonts self-hosted.
- Lessons built from the curriculum drafts (20 Dec 2026), all four stages each: Sounds & Letters (replaces Alphabet), Numbers,
  Shapes Patterns & Position, Colours, Animals, Food & Growing, Going Places, Feelings & Friends (launch packs; "after launch" packs not built).
  One lesson page for every subject (`app/lesson.html?s=<key>`), content in `js/lessons/<subject>.js` via `js/lessons/kit.js`.
  New task types in `js/tasks.js`: build, flash, sort, order, beat, move. A story plays once per sitting, with a spoken challenge at the end.
  328 lesson pictures in `assets/images/` (213 Tier 1 pictures added as 512px copies). Layout bugs L1–L6 fixed in the engine.
- Engine phase 1, first part (13 Dec): helper language (English / Hindi / Bengali, any script; `js/lang.js`, `js/i18n/`),
  one speech module (`js/speech.js`: British voice, slower for the young, no emojis read, recorded clips can plug in),
  sittings (`js/session.js`: warm-up + new items by stage, resume, daily limit with goodbye screen), quiz choices
  2/3/3/4 enforced and each choice can be heard, story reads itself with highlighting, Kid Mode chips speak written
  lines (no AI call), calm learning screens, first-try record (practising / secure). Settings: language and daily limit.
  Numbers quiz now starts from quantity: tap-to-count (engine task type `count`), "how many?", "find the group";
  number words only for Bloom. Every question has a listen-again speaker; a lesson can give a spoken prompt with recorded sounds (phonics, blending);
  the story ends with one picture question. Chip line library done (1 Jan 2027):
  every one of the 576 cards has 4 to 6 written chips (`js/lessons/more-chips.js` fills thin cards, safe lines as a last resort);
  the full list is in the project files (`content/tap-chip-library.md`) for Abhi's review. Parent pages in the helper language done (1 Jan 2027): My children, a child's progress, Settings and the PIN pad
  show in Hindi or Bengali when that is the child's helper language (`js/parent-i18n.js`, lines in `js/i18n/parent.js`; first drafts, Abhi reviews;
  nothing new is stored). Home, log-in, sign-up and Plans stay in English.
  Buzz's subject lines (welcome, intro, celebration, goodbye) are drafted in Hindi and Bengali too (`js/lessons/lines-hi-bn.js`);
  questions and take-home challenges inside lessons are drafted for all 14 subjects (`js/lessons/i18n/<subject>.js`, loaded only
  when the helper language is not English; the lesson word stays English inside the sentence); tap chips, stories and phrase answer choices are drafted too (1 Jan 2027; rhymes, songs, Sounds & Letters stories and the Bloom read-along stories stay in English on purpose; word choices are read aloud after a story question). All Hindi and Bengali drafts are listed for Abhi in the project files
  (`content/hindi-bengali-drafts-for-review.md`). The child page now says Secure / Practising.

## Known problems
- All 14 subjects exist as lessons (first pass from the content drafts, 576 cards). Nature & Seasons and People Who Help Us start at Sprout: for a 2-year-old their Hive cells say "This one is for when you are bigger!". Lines written during the build to fill gaps in the drafts are marked `[build]` in `js/lessons/*.js` and wait for Abhi's review.
- Me & My Body has 10 of about 35 pictures: parts share pictures, "find the part" is replaced by actions, three cards are name cards. Nature & Seasons and People Who Help Us use the nearest picture where one is missing.
- Cards whose illustration is not drawn yet show a plain name card (road-crossing scenes, some Feelings scenes, some Move & Make poses, Pat-a-cake). Feelings & Friends is practice only: the parent view shows "Explored", never right or wrong. Missing pictures by prompt number: project files, `content/missing-pictures.md`. The 264 `[build]` lines are listed for review in `content/build-lines-for-review.md`.
- Music & Rhymes: the device voice speaks the rhymes (it cannot sing) and instrument sounds are spoken sound words until recordings are approved. Stories: a title card, then the story told one sentence at a time, a "what happens next?" stop in Blossom stories (any guess is accepted), questions after, and tap-a-word read-along for Bloom. Blossom stories end with a picture retell: three pictures to tap in order, made from pictures that already exist (1 Jan 2027). Each story still has one picture; to add scene pictures, save them as `assets/images/people/stories/story-<key>-<sentence number>.png` and list the sentence numbers in `SCENES` in `js/lessons/stories.js` (a sentence with no scene keeps the one picture). Move & Make: Buzz says "Find some space" once when the sitting starts.
- Buzz's lines per subject and stage are in `js/lessons/lines.js` (welcome and intro when a sitting starts, celebration at the end, goodbye on the way back to the Hive), with Hindi and Bengali drafts.
- Phonics sounds use stand-in speech until Abhi records the 42 sounds (`js/phonics.js`). Lines marked `[build]` in the lesson files were written while coding and need Abhi's review. Printable worksheets are dropped from the new lessons.
- Progress and settings sync to the account (`js/cloud.js`) once the new Supabase project (Mumbai) has its tables and keys; untested against the real project (only against a pretend database); the pages now point at the new project (14 Dec), but real sign up / log in only work once `supabase/schema.sql` is run and the redirect URL is set (use Explore until then).
- Lesson Kid Mode shows the child's chosen buddy in the corner (Buzz when no buddy is chosen). Hindi and Bengali lines are first drafts (Abhi reviews).
- Lesson questions, tap chips and stories have Hindi and Bengali first drafts (1 Jan 2027); none is checked by a native speaker yet.
- Rubric check of all 14 subjects (1 Jan 2027, `docs/pedagogy-rubric.md`): stories, tap chips and card labels now fit the stage limits; no banned word, no American spelling, Buzz lines are two sentences or fewer. Kept on purpose, for Abhi to confirm: rhyme and story titles on Seedling and Sprout cards are longer than 1 to 2 words ("Twinkle, Twinkle, Little Star", "The Lost Sock"), the Sprout card "in, on, under" has three words, and a bear, a fox and a snake appear as words below Blossom (a rhyme, a colour and a playdough shape), not as fierce animals.
- Kid Mode buttons and screen-reader labels in lessons are in the helper language too (1 Jan 2027).
- Kid photos keep white backgrounds (L7). No privacy, terms or refund pages.
- Slow connection and accessibility check (1 Jan 2027): report in the project files, `audit/slow-connection-and-accessibility-2027-01-01.md`. Fixed: white-on-yellow buttons and pale text (contrast), form labels, small tap targets on parent pages, home page motion when the device asks for less. Lesson pictures now load as small WebP copies kept beside the PNGs (330 pictures, 89 MB as PNG, 6.8 MB as WebP; PNGs untouched and used as the fallback; steps in `docs/image-pipeline.md`). One lesson item's four pictures on a poor phone signal: about 20 seconds before, about 2 seconds now.
- Code and security review of sign-up, log-in, account sync, row rules, PIN lock and `api/` (1 Jan 2027): report in the project files, `audit/security-review-2027-01-01.md`. Fixed: a save that failed (for example offline) was dropped instead of sent again; Enter pressed twice logged in twice. Reported for Abhi, not changed: checkout accepts any price and asks for a card during the trial (D9), the Buzz proxy needs no login, no security headers, the Supabase script is loaded unpinned from a CDN (C18), no consent or adult check at sign-up (D6). Drafts of the privacy notice, terms, refund policy and consent wording for Abhi and the lawyer: project files, `legal-drafts/` (not on the site).

## Waiting on Abhi
1. A real sign-up test on the preview (sign up, confirm the email, log in, reset the password, add a child, open a lesson, check the same child on a second device). No result is recorded yet, and Claude cannot run it: the Supabase host is blocked from the build machine.
2. Decide D5 (delete a child / account, and whether "Clear progress" also clears the account copy), D6 (consent wording, legal pages) and D9 (trial wording, card or no card).
3. Record the 42 phonics sounds; review the lines marked `[build]` and the Hindi and Bengali drafts.
4. Tier 2 pictures (made by Abhi): the exact list is in the project files, `content/missing-pictures.md`.
5. Branch protection on `main` (require a PR, block force pushes). Remove `learnhives-legacy` from the org only after nothing depends on it.

Done by Abhi (reported 14 Dec 2026, not checked by Claude): `supabase/schema.sql` run on the Mumbai project `hxlmtxrijazoimvatrfq`; Auth Site URL and preview redirect set; `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` set in Vercel and redeployed; "start" for the engine work. Still to confirm in the sign-up test: the redirect list covers `/app/update-password.html`. `main` still serves the old app pages under `/app/` (they point at the abandoned Supabase project) until launch.

## Before launch (check every line before `site/full-build` is merged to `main`)
1. Pricing: plan prices (indicative Free / $9.99 / $14.99), what each plan includes, trial length, card or no card (D9; `docs/no-card-trial-plan.md`).
2. Voices: pre-generated AI voice files (no voice artist) chosen from the sample; Abhi's phonics recordings in place; any new voice provider listed in the legal register.
3. Buddy art: illustrator redraw of the 6 buddies (puppy, kitten, bunny, duckling, panda, monkey) and their names.
4. Supabase (new Mumbai project): `supabase/schema.sql` run, keys in Vercel, pages pointed at it, progress / settings / buddy moved from the device to the account, sign up + log in + reset tested.
5. Legal: privacy, terms, refunds, consent at sign-up (D6), "delete my child's data" (D5), legal register current, lawyer sign-off (C17).
6. Landing and pricing copy: every claim true (no invented numbers, reviews, features or subjects).
7. All subjects built and rubric-checked in English (rebalanced list, phonics for every stage); Hindi and Bengali helper language reviewed by Abhi.
8. Transparent images (L7); regenerate the potato photo.
9. Kid Mode uses scripted lines only (tap chips, safe fallbacks; no live AI for under-5s); chosen buddy shown in lessons; 20-minute daily cap on.
10. Stripe live mode, Vercel Pro, branch protection on `main`, `learnhives-legacy` removed from the org, repo public or private.
11. Restore real login and remove the preview explore mode: delete `js/preview-mode.js`, `js/demo-supabase.js` and their script tags (they switch themselves off on learnhives.com, but delete anyway). Then test sign up, log in, reset with Supabase.
12. Beta with 3–5 families; launch date.
13. Security: every "Before launch" line in `audit/security-review-2027-01-01.md` (project files) closed or accepted by Abhi.

## Decisions in force (don't reopen without a real reason)
- Product and legal decisions D1–D11: `docs/LEGAL-REQUIREMENTS.md`, Section 3.
- Content rules: `docs/pedagogy-rubric.md`.
- Launch with all subjects together, thin (Abhi, 13 Dec 2026); the 14 are final (Abhi, 14 Dec 2026): Sounds & Letters, Numbers, Shapes Patterns & Position, Colours, Animals, Food & Growing, Going Places, Feelings & Friends, Music & Rhymes, Stories, Me & My Body, Nature & Seasons (Sprout+), People Who Help Us (Sprout+), Move & Make. No 15th before launch.
- Learning method (Abhi, 13 Dec 2026): scripted buddy/Buzz lines with 4–6 tap chips per card, no live AI in Kid Mode (D8 stays);
  phonics/literacy for every stage; default 20-minute daily cap; progress adds first-try + date (legal register entry first);
  AI-generated voices as pre-made files, Abhi records phonics sounds; helper languages English, Hindi, Bengali first
  (cards stay English; buddy speech, questions, feedback, stories and parent pages in the parent's language); engine ready for
  any major language. Arabic not a priority.
- Each lesson = content file in `js/lessons/` (kit) shown by the one page `app/lesson.html` over `js/lesson-engine.js`. Fix layout in the engine. No engine rewrite before launch; lessons move to Supabase after launch.
- Photos (farm, wild, birds, fruits, vegetables, transport) move into the Animals, Food & Growing and Going Places packs; emoji/SVG for the rest. See `docs/image-pipeline.md`.
- Plans (indicative until launch): Free, Family $9.99/mo, Family Plus $14.99/mo, trial without a card (D9). Vercel Pro before the first paying family.

## Open decisions
- Buzz model for parent-side use (D4). Repo stays public until launch (Vercel Hobby can't deploy a private org repo). Canonical domain (`learnhives.com` or `www`).

## Later (not before launch)
More Indian languages after EN/HI/BN are verified, then global languages. Pronunciation checking, child voice input (needs consent), personalisation, Fine Motor and Motion & Movement subjects, grade-school expansion.

## Where things live
- `STATUS.md`: this page. `CLAUDE.md`: rules for Claude in this repo.
- `docs/`: legal register, pedagogy rubric, Stripe test plan, no-card trial plan, image pipeline, engine-v2 proposal, archive.
- `emails/drafts/`: email drafts (not wired up).
- Project files (outside the repo): audits, image masters, thread reports.

## Dev notes
- Buzz works only on a deployed site (production or a Vercel preview), not on a local static server.
- `?preview=1` shows the stage selector. `npm run shots` takes screenshots at 390 / 820 / 1280.

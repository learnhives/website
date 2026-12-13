# LearnHives: STATUS

**The one status page.** Read this first after any break. Updated at each weekly handoff.
The code and git history beat anything written here; if they disagree, fix this page.
Old plans are in `docs/archive/` (history only).

_Last updated: 13 Dec 2026_

---

## Goal
By March 2027: a working product and 10–20 paying families. Fewer finished subjects beat many half-built ones.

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
- Lessons built: Alphabet (Seedling/Sprout) and Numbers (all stages). Layout bugs L1–L6 fixed in the engine.

## Known problems
- Only 2 of 14 subjects exist; the rest show "coming soon" on the Hive map.
- Progress, PIN and buddy choice live on the device only (no Supabase tables yet; project paused, Abhi restoring).
- Lesson Kid Mode still shows Buzz in the corner, not the chosen buddy; Buzz chips still call the AI.
- Live Alphabet content predates the rubric (wolf/lion for the youngest stages, "hunt", US spelling, long stories).
- Kid photos keep white backgrounds (L7). No privacy, terms or refund pages.

## Waiting on Abhi
1. Supabase: click **Restore project** (don't create a new one), then run `supabase/progress-tables.sql`.
2. Add `SUPABASE_SERVICE_ROLE_KEY` in Vercel (Production) and redeploy (welcome email + Stripe webhook need it).
3. Branch protection on `main` (require a PR, block force pushes). Remove `learnhives-legacy` from the org.
4. OK on the browser-storage row in the legal register (Section 4, marked pending).

## Before launch (check every line before `site/full-build` is merged to `main`)
1. Pricing: plan prices (indicative Free / $9.99 / $14.99), what each plan includes, trial length, card or no card (D9; `docs/no-card-trial-plan.md`).
2. Buddy voices: free device voices vs a paid voice service (cost per family per month; a new processor goes in the legal register).
3. Buddy art: illustrator redraw of the 6 buddies (puppy, kitten, bunny, duckling, panda, monkey) and their names.
4. Supabase: restored, service key in Vercel, progress tables live, progress / PIN / buddy moved from the device to the account.
5. Legal: privacy, terms, refunds, consent at sign-up (D6), "delete my child's data" (D5), legal register current, lawyer sign-off (C17).
6. Landing and pricing copy: every claim true (no invented numbers, reviews, features or subjects).
7. All 14 subjects built and rubric-checked, including the Alphabet rewrite (wolf/lion, spelling, story length) and First Words for Blossom/Bloom.
8. Transparent images (L7); regenerate the potato photo.
9. Buzz AI: model and cost (D4); buddy talking through the same guardrails; chosen buddy shown in lessons.
10. Stripe live mode, Vercel Pro, branch protection on `main`, `learnhives-legacy` removed from the org, repo public or private.
11. Restore real login and remove the preview explore mode: delete `js/preview-mode.js`, `js/demo-supabase.js` and their script tags (they switch themselves off on learnhives.com, but delete anyway). Then test sign up, log in, reset with Supabase.
12. Beta with 3–5 families; launch date.

## Decisions in force (don't reopen without a real reason)
- Product and legal decisions D1–D11: `docs/LEGAL-REQUIREMENTS.md`, Section 3.
- Content rules: `docs/pedagogy-rubric.md`.
- 14 subjects (12 all-stage + Occupations, My World for Blossom/Bloom); launch with all 14 together (Abhi, 13 Dec 2026).
- Each lesson = config in `js/lessons/` + thin HTML page over `js/lesson-engine.js`. Fix layout in the engine. No engine rewrite before launch; lessons move to Supabase after launch.
- Photos for Farm Animals, Wild Animals, Birds, Fruits, Vegetables, Transport; emoji/SVG for the rest. See `docs/image-pipeline.md`.
- Plans (indicative until launch): Free, Family $9.99/mo, Family Plus $14.99/mo, trial without a card (D9). Vercel Pro before the first paying family.

## Open decisions
- Buzz model (D4). Repo stays public until launch (Vercel Hobby can't deploy a private org repo). First Words for Blossom/Bloom (recommended: after launch). Arabic as a target language (decides RTL work). Canonical domain (`learnhives.com` or `www`).

## Later (not before launch)
Pronunciation checking, child voice input (needs consent), personalisation, Fine Motor and Motion & Movement subjects, grade-school expansion.

## Where things live
- `STATUS.md`: this page. `CLAUDE.md`: rules for Claude in this repo.
- `docs/`: legal register, pedagogy rubric, Stripe test plan, no-card trial plan, image pipeline, engine-v2 proposal, archive.
- `emails/drafts/`: email drafts (not wired up).
- Project files (outside the repo): audits, image masters, thread reports.

## Dev notes
- Buzz works only on a deployed site (production or a Vercel preview), not on a local static server.
- `?preview=1` shows the stage selector. `npm run shots` takes screenshots at 390 / 820 / 1280.

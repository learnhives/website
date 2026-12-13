# LearnHives: STATUS

**The one status page.** Read this first after any break. Updated at each weekly handoff.
The code and git history beat anything written here; if they disagree, fix this page.
Old plans are in `docs/archive/` (history only).

_Last updated: 13 Dec 2026_

---

## Goal
By March 2027: a working product and 10–20 paying families. Fewer finished subjects beat many half-built ones.

## Live today (`main` → learnhives.com, last deploy 10 Oct 2026)
- Landing page with a Buzz demo. Sign-up, login, reset. Dashboard with child profiles.
- Stripe checkout with a 30-day trial (still asks for a card; D9 says no card).
- Lessons: Alphabet (Seedling/Sprout), Numbers (all stages), old Colours & Shapes (to delete).
  Lessons are not linked from the dashboard and need no login.
- Progress is saved only in the browser.

## Known problems (from the 13 Dec audits)
- Security fixes are not live yet (see Waiting on Abhi).
- A parent who signs up cannot reach a lesson: "Start Learning" on the dashboard does nothing.
- The landing and pricing pages show invented numbers and reviews, and promise things that don't exist
  (no-card trial, 14 subjects, other languages, weekly reports, child voice). Must be fixed before any marketing.
- Lesson layout: top bar cut off on phones; Kid Mode wider than phones; "Hold to exit" covers "Next Question";
  Alphabet header word overflows; Numbers quiz shows under the Cards tab.
- Live Alphabet content predates the rubric (wolf/lion for the youngest stages, "hunt", US spelling, long stories).
- No privacy, terms or refund pages.

## Waiting on Abhi
1. Test the Vercel preview of `bus/security-hotfix`, then merge it.
2. Turn on branch protection for `main`.
3. Decide: launch subject set (recommended: Alphabets, Numbers, Farm Animals, Colours, Shapes, Fruits).
4. Decide: Buzz model (D4, recommended: smaller model). Repo public or private.

## Next 3, in order
1. Merge the security fixes.
2. Make the site honest: remove invented stats/reviews and false claims; delete Colours & Shapes.
3. Connect the journey: log in → dashboard → child → pick subject → lesson with the child's name and stage → back.

## Road to launch (rough order)
1. Security, honesty, journey (above).
2. Fix the engine layout once (gate: screenshots at 390 / 820 / 1280).
3. Legal and data foundations: privacy/terms/refund pages, consent at sign-up, parent PIN, progress per child in Supabase (legal register first).
4. Parent view = progress, not the lesson.
5. Content: rebuild Farm Animals on the fixed engine, Alphabet content pass, then the rest of the launch set.
6. Launch readiness: no-card trial (`docs/no-card-trial-plan.md`), Buzz login check + smaller model, Vercel Pro, lawyer sign-off (C17), Stripe live, 5–10 beta families.

## Branches
| Branch | State |
|---|---|
| `bus/security-hotfix` | Ready; waiting for the preview test, then merge first |
| `bus/farm-animals` | Do not merge. Rebuild on the fixed engine; reuse its config and camel.png |
| `bus/status-docs` | Superseded by this page; delete after this PR merges |
| `bus/engine-v2` | Docs copied to `docs/engine-v2/`; delete after this PR merges |

## Decisions in force (don't reopen without a real reason)
- Product and legal decisions D1–D11: `docs/LEGAL-REQUIREMENTS.md`, Section 3.
- Content rules: `docs/pedagogy-rubric.md`.
- Curriculum ceiling 14 subjects (12 all-stage + Occupations, My World for Blossom/Bloom); launch with fewer.
- Each lesson = config in `js/lessons/` + thin HTML page over `js/lesson-engine.js`. Fix layout in the engine. No engine rewrite before launch; lessons move to Supabase after launch.
- Photos for Farm Animals, Wild Animals, Birds, Fruits, Vegetables, Transport; emoji/SVG for the rest. See `docs/image-pipeline.md`.
- Plans: Free, Family $9.99/mo, Family Plus $14.99/mo, 30-day trial without a card. Vercel Pro before the first paying family.

## Open decisions
- Launch subject set. Buzz model (D4). Repo public or private. First Words for Blossom/Bloom (recommended: after launch). Arabic as a target language (decides RTL work). Canonical domain (`learnhives.com` or `www`).

## Later (not before launch)
Hive-world gamification, pronunciation checking, child voice input (needs consent), personalisation, themed backgrounds and ambient animation, Fine Motor and Motion & Movement subjects, grade-school expansion.

## Where things live
- `STATUS.md`: this page. `CLAUDE.md`: rules for Claude in this repo.
- `docs/`: legal register, pedagogy rubric, Stripe test plan, no-card trial plan, image pipeline, engine-v2 proposal, archive.
- `emails/drafts/`: email drafts (not wired up).
- Project files (outside the repo): audits, image masters, thread reports.

## Dev notes
- Buzz works only on a deployed site (production or a Vercel preview), not on a local static server.
- `?preview=1` shows the stage selector. `npm run shots` takes screenshots at 390 / 820 / 1280.

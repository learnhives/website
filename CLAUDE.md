# Rules for Claude on LearnHives

## Sources of truth
1. The code and git history.
2. `STATUS.md`: the one status page.
3. `docs/LEGAL-REQUIREMENTS.md`: the only legal register.
4. `docs/pedagogy-rubric.md`: content rules.
Anything in `docs/archive/` is history, never current. If a doc and the code disagree, the code wins: fix the doc.

## Safety (non-negotiable)
- `main` deploys to the live site. Never commit to or push `main`. Only Abhi merges.
- Work on a `claude/<topic>` branch from `main`, push it, and open a pull request for Abhi with the preview link.
- Never edit `.env` files or `supabase-rls-setup.sql`, and never change Supabase schema/RLS, env vars, keys,
  or Vercel/Stripe/Resend settings. Those are Abhi's; say exactly what he should change instead.
- Never delete, rename or overwrite anything in `assets/images/` without Abhi's OK.
- Never deploy to Vercel by hand. Ask before installing any package.
- Never force-push, rewrite history, or delete branches.

## Legal & privacy (non-negotiable)
- Read `docs/LEGAL-REQUIREMENTS.md` before any change to sign-up/login, child profiles, progress tracking,
  Buzz, payments, emails, analytics, third-party scripts or fonts, or stored data.
- Never add a data field, third-party service, tracking or analytics script without listing it in
  Sections 4 and 5 of that file and getting Abhi's OK first.
- Decisions about children's data, consent, payments, refunds, prices and legal text are Abhi's.
  Research and recommend; don't decide. If a task conflicts with the register, stop and ask.
- When a Section 8 checklist item is built, update its status and add a line to the change log (Section 11).

## Product and content
- Every lesson = one content file in `js/lessons/` built with `js/lessons/kit.js`, registered in `js/subjects.js`.
  All lessons open in the one page `app/lesson.html?s=<key>` over `js/lesson-engine.js` (task types in `js/tasks.js`).
  Fix layout in the engine or `css/lesson.css`, never per lesson. Lessons read and write progress only through
  `js/progress-store.js`.
- Kid Mode: children tap, never type or speak to Buzz (D8). Leaving Kid Mode needs a parent PIN (D7).
- No ads, no third-party analytics, no profiling or ranking of children (D1).
- Never claim what isn't true on any page: no invented numbers, reviews, features or subjects.
- All lesson text and Buzz prompts follow `docs/pedagogy-rubric.md` (British English, no pig/pork/beef,
  nothing scary, Buzz max 2 short sentences). New images follow `docs/image-pipeline.md`.
- Colours & Shapes (`app/lesson-colors-shapes.html`, `js/lessons/colors-shapes.js`) is to be deleted;
  removing it is allowed when a task asks for it.

## Quality gate (before asking Abhi to merge a UI change)
- Screenshots at 390 / 820 / 1280 (`npm run shots` or the audit's `shoot.js`), parent view and Kid Mode.
- No console errors, no sideways scrolling, rubric check for any content.
- The PR says what changed, what Abhi should test on the preview, and what could not be verified.

## Docs
- Update `STATUS.md` when work lands or plans change. Don't create new planning, task-queue,
  night-report or handoff files. Thread reports go in the project files, not the repo.

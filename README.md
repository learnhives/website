# LearnHives

Preschool learning web app for ages 2–6, with Buzz the Bee as an AI tutor. Live at [learnhives.com](https://learnhives.com).

**Start here:** [`STATUS.md`](STATUS.md) for what's live and what's next. Rules for working in this repo: [`CLAUDE.md`](CLAUDE.md).

## How it's built
- Static HTML, CSS and JavaScript (ES modules), no build step.
- Hosted on Vercel: `main` deploys to the live site; every branch gets a preview.
- Serverless functions in `api/`: Buzz proxy (Anthropic), Stripe checkout and webhook, welcome email (Resend).
- Supabase for login and child profiles, protected by row-level security.
- Secrets live only in Vercel environment variables.

## Layout
| Path | What |
|---|---|
| `index.html` | Landing page |
| `app/` | Sign-up, login, reset, pricing, dashboard, lesson pages |
| `js/lesson-engine.js` | Shared lesson engine (cards, quiz, story, Kid Mode, Buzz chips) |
| `js/lessons/` | One config file per lesson |
| `assets/images/` | 512 px lesson photos and shared images |
| `docs/` | Legal register, pedagogy rubric, Stripe test plan, no-card trial plan, image pipeline, engine v2 proposal, archive |
| `emails/drafts/` | Email drafts (not wired up yet) |
| `scripts/screenshot.js` | Screenshots at 390 / 820 / 1280 (`npm run shots`) |

## Running locally
Serve the folder with any static server (ES modules don't work from `file://`). Buzz replies need a deployed site or Vercel preview. Add `?preview=1` to a lesson URL to show the stage selector.

# No-card free trial: implementation plan

Source: NIGHT-REPORT.md on Abhi's Mac, "Farm fixes run, Task 4", written 2026-10-10 by Claude Code from a read of `api/stripe-checkout.js` and `api/webhook.js` on main. Copied into the repo on 13 Dec 2026 (NIGHT-REPORT.md itself was never committed).

Status on 13 Dec 2026: **not built**. Checkout still collects a card (legal register C27). Decision D9 (free trial with no card at launch) still stands.
Re-check before building: Stripe's docs still describe card-less trials via Checkout (https://docs.stripe.com/payments/checkout/free-trials), so the approach is [Likely] still valid, but confirm parameter names against the current API version first. Stripe now also offers "trial offers" (https://docs.stripe.com/payments/checkout/trial-offers); worth a look when this is built.

---

Read `api/stripe-checkout.js` and `api/webhook.js` on main. Today: Checkout is `mode:'subscription'`, `payment_method_types:['card']`, `subscription_data.trial_period_days:30` with `metadata.userId`. Stripe therefore asks for a card up front, then starts the trial. The webhook syncs `checkout.session.completed`, `customer.subscription.updated` and `.deleted` into the `subscriptions` table (status, plan, current_period_end, cancel_at_period_end).

**Changes needed in api/stripe-checkout.js**
1. Add `payment_method_collection: 'if_required'` to `checkout.sessions.create`. With a trial and no amount due now, Checkout then skips the card form.
2. Remove `payment_method_types: ['card']` (or leave it; it is not what asks for the card, but removing lets Stripe pick dynamic methods).
3. Add to `subscription_data`: `trial_settings: { end_behavior: { missing_payment_method: 'cancel' } }` (or `'pause'`, see below). This is REQUIRED for no-card trials; without it Stripe's default at trial end with no card is to try to invoice and the subscription goes `past_due`/`unpaid` per your invoice settings.
4. Keep `trial_period_days: 30` and `metadata.userId`.

**What happens at trial end with no card (depends on `missing_payment_method`)**
- `'cancel'`: subscription ends, status `canceled`, webhook receives `customer.subscription.deleted` and the existing code writes status `canceled`. Simple, but resuming later means a new Checkout (new subscription; with no `trial_period_days` repeat guard they could get a second free trial, so the checkout should skip the trial if a `subscriptions` row already exists for the user). Recommended.
- `'pause'`: status `paused`, webhook gets `customer.subscription.updated` (and `.paused`); the existing handler stores status `paused`. Parent can resume by adding a card (needs a resume path, which doesn't exist).
- `'create_invoice'`: sends an invoice instead; not suitable.

**Changes needed in api/webhook.js**
1. Stripe webhook endpoint (Stripe dashboard setting, not code) must include `customer.subscription.trial_will_end`, plus `customer.subscription.paused` if using pause. Currently only three event types are handled; others are ignored.
2. Add `case 'customer.subscription.trial_will_end'`: fires 3 days before trial end; send the new trial-ending email (needs a send function like send-welcome-email.js, using {{firstName}} and {{trialEndDate}} from `subscription.trial_end`). Note: an email 3 days before may not match "a few days" copy; fine.
3. `syncSubscription` already handles status generically. No change needed for `trialing`, `canceled`, `paused`. `current_period_end` during a trial is the trial end, so it works as trial end date. Optionally also store `trial_end` (needs a new column; supabase SQL is off limits to me).
4. `PRICE_PLANS` price IDs are hardcoded; unchanged.

**Adding a card later (new endpoint, doesn't exist today)**
- Nothing in the repo lets a parent add a card. Needs a new authenticated API (like stripe-checkout.js) that creates either a Stripe Billing Portal session (`stripe.billingPortal.sessions.create({customer, return_url})`; enable payment-method updates in the Stripe portal settings) or a Checkout `mode:'setup'` session for the existing subscription. The customer ID is in `subscriptions.stripe_customer_id`. A "Add card" button must be added to the dashboard (off limits to me) and pricing page (off limits).
- If the parent adds a card DURING the trial, Stripe charges automatically at trial end; no code change beyond the endpoint.
- If they add it AFTER a `'cancel'` end, they must start a fresh subscription (new Checkout). After `'pause'` they can resume the same one.

**Other things that must change for consistency**
- Access gating: dashboard/lesson pages must treat `trialing` and `active` as allowed and `canceled`/`paused`/`past_due` as locked. I found no gating logic that reads the `subscriptions` table (dashboard banner is static "30 days remaining"). Cannot verify; TO CONFIRM.
- Pricing/signup text already says "no credit card required"; this change would make it true.
- Welcome email may say card/charge wording: TO CONFIRM when editing (api/send-welcome-email.js, off limits).
- Stripe settings (dashboard): confirm trial/no-card behaviour in Test mode first; the "if_required" param and `trial_settings` are from my knowledge of the Stripe API and I could not verify them against the current API version or your account.

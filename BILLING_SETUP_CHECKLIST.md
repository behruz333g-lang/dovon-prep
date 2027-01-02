# Billing setup checklist

Until every step here is done, the site stays open and "Get Pro" shows "Online Checkout Opening Soon". Nothing breaks.

## Dodo Payments (built, 2 January 2027)

The Dodo adapter is `src/lib/billing/dodo.ts`; `src/lib/billing/provider.ts` picks the provider from `BILLING_PROVIDER`.

- [ ] Sign up at dodopayments.com and finish identity verification (KYC) and payout bank details yourself.
- [ ] Optional but safer: email compliance@dodopayments.com with the text in step 0 and keep the written yes. Their policy lists "exam tools" under businesses that need a review.
- [ ] In **test mode** create subscription products in USD: Pro $17 monthly and $149 yearly, Max $35 monthly and $299 yearly, teacher plans $49 / $99 / $199 monthly.
- [ ] Developer -> API Keys: create a key. Developer -> Webhooks: add `https://dovon-prep.vercel.app/api/billing/webhook` with all `subscription.*` events and copy the `whsec_...` secret.
- [ ] In Vercel set `BILLING_PROVIDER=dodo`, `DODO_ENV=test`, `DODO_API_KEY`, `DODO_WEBHOOK_SECRET` and the `DODO_PRODUCT_*` ids, then redeploy.
- [ ] Buy Pro with Dodo's test card; `/billing/success` must turn into Pro within a minute; cancel it in the portal.
- [ ] Repeat the products in **live mode**, switch the key, secret, product ids and `DODO_ENV=live`.

## 0. Get approval first

Checked on 31 December 2026. Payment companies treat exam preparation as a risky category:

| Provider | Result |
| --- | --- |
| **Polar** | The [Acceptable Use Policy](https://polar.sh/legal/acceptable-use-policy) names SAT. It disallows "test prep platforms reselling real or past exam questions". Orbis questions are original, but the policy also says the category is disallowed "entirely". |
| **Paddle** | [Exam preparation services](https://www.paddle.com/help/start/intro-to-paddle/what-am-i-not-allowed-to-sell-on-paddle) are on the prohibited list. |
| **Lemon Squeezy** | Takes no new sign-ups and [shuts down on 31 March 2027](https://docs.lemonsqueezy.com). No adapter was built for this reason. |
| **Dodo Payments** | [Uzbekistan is supported](https://docs.dodopayments.com/miscellaneous/accepted-countries-and-territories). Its [policy](https://docs.dodopayments.com/miscellaneous/merchant-acceptance) does not ban exam preparation. It forbids cheating tools. |

- [ ] Write to Polar support **before** creating live products. Get a written yes. Example:

> We run Orbis, a Digital SAT practice platform for students and teachers. All questions are original and written by us. We do not sell or resell real or past College Board questions. Can we sell subscriptions through Polar?

- [ ] If Polar says no, do not go live with it: the account and its balance could be frozen. Ask Dodo Payments the same question. Only `src/lib/billing/polar.ts` and the three routes in `src/app/api/billing` need a new adapter; the database already stores the provider name.

## 1. Test in the sandbox

- [ ] Create an account and organization at <https://sandbox.polar.sh/start>. It is separate from production.
- [ ] Do steps 2–5 there with `POLAR_ENV=sandbox`.
- [ ] Buy Pro with the test card `4242 4242 4242 4242`, any future date and any CVC.
- [ ] Check that `/billing/success` changes to "Your plan is active" and that Settings shows **Manage Subscription**.
- [ ] Cancel in the portal. Access must stay until the end of the paid period.

## 2. Create seven products

Catalog → New Product → Recurring subscription → Fixed price, in USD. The billing period cannot be changed later.

| Product name | Every | Price | Vercel variable for its product ID |
| --- | --- | --- | --- |
| Orbis Pro | 1 month | $17 | `POLAR_PRODUCT_PRO_MONTHLY` |
| Orbis Pro (yearly) | 1 year | $149 | `POLAR_PRODUCT_PRO_YEARLY` |
| Orbis Max | 1 month | $35 | `POLAR_PRODUCT_MAX_MONTHLY` |
| Orbis Max (yearly) | 1 year | $299 | `POLAR_PRODUCT_MAX_YEARLY` |
| Starter Classroom, 10 seats | 1 month | $49 | `POLAR_PRODUCT_TEACHER_STARTER` |
| Pro Classroom, 25 seats | 1 month | $99 | `POLAR_PRODUCT_TEACHER_PRO` |
| Academy, 60 seats | 1 month | $199 | `POLAR_PRODUCT_TEACHER_ACADEMY` |

Do not add a trial in Polar. Teachers already get a free 7-day trial from Orbis.

## 3. Create an access token

- [ ] Settings → Access Tokens → Create token. Scopes: `checkouts:write` and `customer_sessions:write`. Nothing else is needed.
- [ ] Copy it at once; it is shown only one time. Never paste it in a chat or in Git.

## 4. Create the webhook

- [ ] Settings → Webhooks → Add Endpoint.
- [ ] URL: `https://dovon-prep.vercel.app/api/billing/webhook` (change it when you move to your own domain).
- [ ] Format: **Raw**. API version: **2026-10**.
- [ ] Events: `order.paid`, `subscription.created`, `subscription.active`, `subscription.updated`, `subscription.canceled`, `subscription.uncanceled`, `subscription.past_due`, `subscription.revoked`.
- [ ] Copy the secret before you close the window.

Polar switches an endpoint off after 10 failed events in a row. If plans stop activating, look there first.

## 5. Vercel variables

Project → Settings → Environment Variables → Production. Redeploy afterwards.

| Variable | Value |
| --- | --- |
| `BILLING_PROVIDER` | `polar` |
| `POLAR_ENV` | `production` (or `sandbox` while testing) |
| `POLAR_ACCESS_TOKEN` | from step 3 |
| `POLAR_WEBHOOK_SECRET` | from step 4 |
| `POLAR_PRODUCT_…` | the seven product IDs from step 2 |
| `SUPABASE_SERVICE_ROLE_KEY` | needed so the webhook can turn a plan on |
| `NEXT_PUBLIC_SITE_URL` | the public address, without a slash at the end |

Checkout opens by itself once the token, webhook secret, service role key and the product ID of the chosen plan are all present.

## 6. Payment methods

Cards, Apple Pay and Google Pay appear automatically on Polar's hosted checkout. Google Pay shows only in Chrome, to buyers who have it set up. There is nothing to switch on.

## How access works

- Only a correctly signed webhook turns a plan on. The success page only waits for it.
- Each event is stored once in `billing_events`, so a repeated delivery changes nothing.
- After a cancellation, access stays until the end of the paid period, then drops to Free.
- A student in an active class keeps Pro through the class, even when their own plan ends.
- When a renewal fails, access stays on for 7 days while Polar retries the card.

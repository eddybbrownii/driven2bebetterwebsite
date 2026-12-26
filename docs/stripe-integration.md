# Driven 2 Be Better — Stripe setup and launch plan

Stripe's implementation planner accepted hosted, one-time web Checkout plus
hosted invoice payment pages. The first plan covers direct sales in USD, with
no marketplace, subscriptions, or live payments. These are starting assumptions
to confirm with Eddy; do not promise or publish unapproved products or prices.

## Sandbox foundation

This branch adds a hidden development route at `/payments/sandbox`, a restricted
test Checkout API and a raw-body signature-verifying webhook. The Stripe SDK is
pinned to 23.4.0 / API 2026-12-16.endive. No existing assessment or Mailchimp
behavior changes, and no checkout links are added to the site's navigation.
The second API verifies current Stripe state without granting access or writing
orders. It is a test diagnostic, not production fulfillment.

The API requires all of the settings below and refuses to serve checkout
outside Vercel Preview, even with a valid live or test API key. The public
production site continues to have no payment collection. Keep Preview
deployment protection enabled. Scope variables to this branch where possible.

| Server setting | Purpose |
|---|---|
| STRIPE_SANDBOX_ENABLED | Explicitly opt into testing; leave absent/false until ready |
| STRIPE_SANDBOX_API_KEY | Dedicated Stripe restricted sandbox key, with Price read and Checkout Session read/write only as required; never a live key |
| STRIPE_SANDBOX_PRICE_ID | ID of the approved one-time USD sandbox Price |
| STRIPE_SANDBOX_WEBHOOK_SECRET | Signing secret for the specific sandbox event destination |

Create the **restricted** key and enter it directly in Vercel's Preview **Secret**
setting. No keys in chat, git, frontend code, or VITE_ variables. The price ID
is a server-side config value. Use a dedicated sandbox price, not a real offer.
The user must approve the test product/price and whether tax is inclusive or
exclusive. Create no real invoices, subscriptions, charges or registrations.
For the sandbox event destination, subscribe to checkout.session.completed,
checkout.session.async_payment_succeeded, and checkout.session.async_payment_failed.
Protected Preview URLs are not publicly callable. Establish a narrowly scoped
authenticated delivery path (or Stripe CLI forwarding to a secure local
test endpoint) without disabling the site's deployment protection. Verify
the endpoint on the target deployment before setting the enable flag.
A webhook signing secret is distinct from the API key.

## Test and release gates

Run `npm ci`, `node --test tests/stripe-sandbox.test.mjs`, existing site tests, and
`npm run build`. Test sandbox checkout with Stripe-provided test card details;
use an authorized test email if needed. Exercise success, cancellation, decline,
network retry with the same attempt ID, delayed payment success/failure, duplicate
and out-of-order events. Check Stripe Dashboard for current payment status and
webhook delivery. A return redirect is never proof of payment.

Before enabling real sales, choose a durable order store and implement authenticated
order creation, server-side product/price allowlist and quantity, durable stable
operation IDs (with the Stripe idempotency key, replayable parameters, and session IDs
stored transactionally), rate limits, signature-verified event inbox/deduplication
with current object retrieval and matching order/reference/amount/currency and atomic
fulfillment, async payment failure handling and refund/dispute reconciliation.
No personal health/assessment details may enter Stripe metadata. Use real policy,
refund/cancellation, privacy and contact pages before selling; provide accessible
receipt, fulfillment and support flows. Only enable production after successful
end-to-end tests and the owner's explicit release approval, with a separate restricted
live key, a distinct event destination and verified live products/prices.

## Invoicing

Manually create and review drafts in Stripe Dashboard for private sessions,
group instruction, corporate wellness, diving or emergency readiness training.
Use Stripe-hosted invoice pages; enable branding (logo and color) when approved.
Record the agreed line items, terms, refunds/cancellations and client billing details.
Do not finalize/send an invoice without explicit approval. Review invoice.paid,
invoice.payment_failed, refunds and disputes for reconciliation; Dashboard is
sufficient initially. Automate only when volume warrants integration.

## Stripe Tax

Tax is a separate requirement not covered by the planner's decision trees.
The sandbox currently has pending Tax Settings (head office missing), no active
tax registration, and no active Price. Do not enable automatic tax or create a
tax registration until the owner and qualified tax adviser identify the correct
legal registrations, head-office address, product classifications, and price
tax behavior. Hawaii's general excise tax needs specific professional review.

Stripe Tax collects no tax in a state or country until a registration is added
there, and adding a record in Stripe is not registration with a tax authority.
Review Stripe's canonical tax codes separately for online digital wellness,
live yoga/classes and training; the owner/adviser must confirm the applicable
codes. Decide whether displayed prices include tax or tax is added to the base
price. Use Tax Settings and Registrations in sandbox first and verify taxability_reason
with a sandbox calculation in the approved jurisdiction; not_collecting is not a
successful tax setup. Configure live settings independently before processing
real payments. Enable automatic_tax on new Checkout Sessions and invoices only
after those prerequisites, not on the demo. Stripe Tax collection/reporting does
not by itself file tax returns.

Official references:
- https://docs.stripe.com/checkout/fulfillment
- https://docs.stripe.com/invoicing/hosted-invoice-page
- https://docs.stripe.com/tax/set-up
- https://docs.stripe.com/tax/products-prices-tax-codes-tax-behavior
- https://docs.stripe.com/keys-best-practices
- https://docs.stripe.com/webhooks

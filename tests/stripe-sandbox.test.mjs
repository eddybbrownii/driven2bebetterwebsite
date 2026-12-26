import test from 'node:test'
import assert from 'node:assert/strict'
import Stripe from 'stripe'
import { sandboxHandlers, sandboxConfig } from '../lib/stripe-sandbox.js'

const env = {
  VERCEL_ENV: 'preview', VERCEL_URL: 'preview-example.vercel.app',
  STRIPE_SANDBOX_ENABLED: 'true', STRIPE_SANDBOX_API_KEY: 'rk_test_fixture',
  STRIPE_SANDBOX_PRICE_ID: 'price_fixture', STRIPE_SANDBOX_WEBHOOK_SECRET: 'whsec_fixture',
}
const attemptId = '3d31ff2d-ef3a-4bac-9c46-b20bb13142ab'
const origin = 'https://' + env.VERCEL_URL
const logging = { error() {}, info() {} }
const sdk = new Stripe(env.STRIPE_SANDBOX_API_KEY)
const price = { livemode: false, active: true, currency: 'usd', type: 'one_time', unit_amount: 100 }
const calls = []
let currentStatus = 'unpaid'
const stripe = {
  prices: { async retrieve(id) { assert.equal(id, env.STRIPE_SANDBOX_PRICE_ID); return price } },
  checkout: { sessions: {
    async create(params, options) { calls.push({ params, options }); return { livemode: false, url: 'https://checkout.stripe.com/c/pay/cs_test_fixture' } },
    async retrieve(id) { assert.equal(id, 'cs_test_fixture'); return {
      livemode: false, metadata: { purpose: 'd2bb-sandbox-checkout' }, payment_status: currentStatus,
      line_items: { data: [{ price: { id: env.STRIPE_SANDBOX_PRICE_ID }, quantity: 1 }] },
    } },
  } },
  webhooks: sdk.webhooks,
}
const handlers = sandboxHandlers({ env, client: () => stripe, log: logging })
function checkout(body = { attemptId }, requestOrigin = origin) {
  return new Request(origin + '/api/stripe-checkout', {
    method: 'POST', headers: { origin: requestOrigin, 'content-type': 'application/json' },
    body: JSON.stringify(body),
  })
}
function event(type, livemode = false, options = {}) {
  const payload = JSON.stringify({ id: 'evt_fixture', livemode, type, data: { object: {
    id: 'cs_test_fixture', metadata: { purpose: 'd2bb-sandbox-checkout' },
    payment_status: 'unpaid',
  } } })
  const signature = sdk.webhooks.generateTestHeaderString({ payload, secret: env.STRIPE_SANDBOX_WEBHOOK_SECRET })
  return new Request(origin + '/api/stripe-webhook', {
    method: 'POST', headers: { 'stripe-signature': options.invalid ? 'invalid' : signature }, body: payload,
  })
}

test('disabled unless Preview, explicit flag, restricted test key and all settings', async () => {
  assert.ok(sandboxConfig(env))
  for (const changed of [
    { VERCEL_ENV: 'production' }, { VERCEL_ENV: 'development' },
    { STRIPE_SANDBOX_ENABLED: 'false' }, { STRIPE_SANDBOX_API_KEY: 'rk_live_fixture' },
    { STRIPE_SANDBOX_API_KEY: 'sk_test_fixture' }, { STRIPE_SANDBOX_PRICE_ID: '' },
    { STRIPE_SANDBOX_WEBHOOK_SECRET: '' }, { VERCEL_URL: 'example.org' },
  ]) {
    const h = sandboxHandlers({ env: { ...env, ...changed }, client: () => { throw Error('should not call Stripe') } })
    assert.deepEqual(await h.GET().json(), { enabled: false })
    assert.equal((await h.checkout(checkout())).status, 503)
  }
})

test('checkout uses only verified server-side USD test price; retry params stable', async () => {
  assert.deepEqual(await handlers.GET().json(), { enabled: true })
  assert.equal((await handlers.checkout(checkout())).status, 200)
  assert.equal((await handlers.checkout(checkout())).status, 200)
  assert.deepEqual(calls[0], calls[1])
  assert.deepEqual(calls[0].params.line_items, [{ price: env.STRIPE_SANDBOX_PRICE_ID, quantity: 1 }])
  assert.equal(calls[0].params.automatic_tax.enabled, false)
  assert.equal(Object.hasOwn(calls[0].params, 'payment_method_types'), false)
  assert.equal(calls[0].params.success_url, origin + '/payments/sandbox?result=returned')
})

test('rejects cross-origin requests and malicious client price / malformed IDs', async () => {
  assert.equal((await handlers.checkout(checkout({ attemptId }, 'https://evil.test'))).status, 403)
  assert.equal((await handlers.checkout(checkout({ attemptId, price: 'price_bad' }))).status, 400)
  assert.equal((await handlers.checkout(checkout({ attemptId: 'not-a-uuid' }))).status, 400)
})

test('rejects unexpected live or inactive price before creating checkout', async () => {
  for (const change of [{ livemode: true }, { active: false }, { currency: 'eur' }, { type: 'recurring' }]) {
    const h = sandboxHandlers({ env, client: () => ({
      prices: { retrieve: async () => ({ ...price, ...change }) },
      checkout: { sessions: { create: () => { throw Error('must not create') } } },
    }) })
    assert.equal((await h.checkout(checkout())).status, 503)
  }
})

test('real SDK signature verification rejects invalid and live events', async () => {
  assert.equal((await handlers.webhook(event('checkout.session.completed', false, { invalid: true }))).status, 400)
  assert.equal((await handlers.webhook(event('checkout.session.completed', true))).status, 400)
})

test('signed completion, duplicate, async success and out-of-order events read current state; no fulfillment', async () => {
  currentStatus = 'unpaid'
  assert.equal((await handlers.webhook(event('checkout.session.completed'))).status, 204)
  currentStatus = 'paid'
  const observed = []
  const h = sandboxHandlers({ env, client: () => stripe, log: { error() {}, info(...a) { observed.push(a[1]) } } })
  assert.equal((await h.webhook(event('checkout.session.async_payment_succeeded'))).status, 204)
  assert.equal((await h.webhook(event('checkout.session.async_payment_succeeded'))).status, 204)
  assert.equal((await h.webhook(event('checkout.session.completed'))).status, 204)
  assert.equal((await h.webhook(event('checkout.session.async_payment_failed'))).status, 204)
  assert.deepEqual(observed, ['paid', 'paid', 'paid', 'paid'])
})

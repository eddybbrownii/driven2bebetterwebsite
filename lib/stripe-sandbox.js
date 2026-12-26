import Stripe from 'stripe'

const apiVersion = '2026-12-16.endive'
const testPurpose = 'd2bb-sandbox-checkout'
const noStore = { 'Cache-Control': 'no-store' }
const json = (data, status = 200) => Response.json(data, { status, headers: noStore })
const empty = (status = 204) => new Response(null, { status, headers: noStore })
const required = (value) => typeof value === 'string' ? value.trim() : ''
const attemptPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

// Deliberately impossible to enable on Production, even with an accidentally
// copied API key. No order fulfillment or business records exist in this demo.
export function sandboxConfig(env = process.env) {
  if (env.VERCEL_ENV !== 'preview' || env.STRIPE_SANDBOX_ENABLED !== 'true') return null
  const host = required(env.VERCEL_URL)
  const key = required(env.STRIPE_SANDBOX_API_KEY)
  const price = required(env.STRIPE_SANDBOX_PRICE_ID)
  const webhookSecret = required(env.STRIPE_SANDBOX_WEBHOOK_SECRET)
  if (!/^[a-z0-9-]+\.vercel\.app$/i.test(host) ||
      !/^rk_test_[a-zA-Z0-9_]+$/.test(key) ||
      !/^price_[a-zA-Z0-9]+$/.test(price) ||
      !/^whsec_[a-zA-Z0-9]+$/.test(webhookSecret)) return null
  return { key, price, webhookSecret, origin: `https://${host}` }
}

const defaultClient = key => new Stripe(key, { apiVersion, maxNetworkRetries: 2, timeout: 10000 })

export function sandboxHandlers({ env = process.env, client = defaultClient, log = console } = {}) {
  const config = () => sandboxConfig(env)
  return {
    GET() {
      return json({ enabled: Boolean(config()) })
    },
    async checkout(request) {
      const settings = config()
      if (!settings) return json({ ok: false }, 503)
      if (request.headers.get('origin') !== settings.origin) return json({ ok: false }, 403)
      if (!request.headers.get('content-type')?.startsWith('application/json')) return json({ ok: false }, 415)
      let body
      try {
        const raw = await request.text()
        if (raw.length > 256) return json({ ok: false }, 413)
        body = JSON.parse(raw)
      } catch { return json({ ok: false }, 400) }
      if (!body || typeof body !== 'object' || Array.isArray(body) ||
          Object.keys(body).length !== 1 || typeof body.attemptId !== 'string' ||
          !attemptPattern.test(body.attemptId)) return json({ ok: false }, 400)

      try {
        const stripe = client(settings.key)
        const price = await stripe.prices.retrieve(settings.price)
        if (price.livemode !== false || price.active !== true || price.type !== 'one_time' ||
            price.currency !== 'usd' || !Number.isSafeInteger(price.unit_amount) || price.unit_amount <= 0) {
          return json({ ok: false }, 503)
        }
        const session = await stripe.checkout.sessions.create({
          mode: 'payment',
          ui_mode: 'hosted_page',
          integration_identifier: 'd2bb_sandbox_vhtgrkqp',
          line_items: [{ price: settings.price, quantity: 1 }],
          client_reference_id: body.attemptId,
          metadata: { purpose: testPurpose },
          success_url: settings.origin + '/payments/sandbox?result=returned',
          cancel_url: settings.origin + '/payments/sandbox?result=cancelled',
          // Tax remains off in this sandbox demo while registrations,
          // product codes and price behavior are reviewed and tested.
          automatic_tax: { enabled: false },
        }, { idempotencyKey: testPurpose + ':' + body.attemptId })
        if (session.livemode !== false || typeof session.url !== 'string') return json({ ok: false }, 502)
        const url = new URL(session.url)
        if (url.protocol !== 'https:' || url.hostname !== 'checkout.stripe.com' || url.username || url.password) {
          return json({ ok: false }, 502)
        }
        return json({ ok: true, url: url.href })
      } catch {
        log.error('Stripe sandbox checkout failed')
        return json({ ok: false }, 502)
      }
    },
    async webhook(request) {
      const settings = config()
      if (!settings) return empty(503)
      const signature = request.headers.get('stripe-signature')
      if (!signature) return empty(400)
      const stripe = client(settings.key)
      let event
      try {
        const raw = Buffer.from(await request.arrayBuffer())
        if (raw.length > 256 * 1024) return empty(413)
        event = stripe.webhooks.constructEvent(raw, signature, settings.webhookSecret)
      } catch {
        return empty(400)
      }
      if (event.livemode !== false) return empty(400)
      if (!['checkout.session.completed', 'checkout.session.async_payment_succeeded', 'checkout.session.async_payment_failed'].includes(event.type)) return empty()
      const session = event.data?.object
      if (session?.metadata?.purpose !== testPurpose) return empty()
      try {
        const current = await stripe.checkout.sessions.retrieve(session.id, { expand: ['line_items'] })
        if (current.livemode !== false || current.metadata?.purpose !== testPurpose ||
            current.line_items?.data?.length !== 1 ||
            current.line_items.data[0].price?.id !== settings.price ||
            current.line_items.data[0].quantity !== 1) return empty(400)
        // Sandbox demonstration only: intentionally NO fulfillment or email.
        // Duplicate/out-of-order events are harmless because this handler
        // reads current Stripe state and performs no business mutations.
        log.info('Stripe sandbox checkout event verified:', current.payment_status)
        return empty()
      } catch {
        log.error('Stripe sandbox webhook retrieval failed')
        return empty(502) // Stripe can retry.
      }
    }
  }
}

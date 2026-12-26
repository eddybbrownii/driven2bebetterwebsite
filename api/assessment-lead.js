import { tracks } from '../src/data/assessment.js'

function config() {
  const key = process.env.MAILCHIMP_API_KEY?.trim()
  const audience = process.env.MAILCHIMP_AUDIENCE_ID?.trim()
  const dc = key?.match(/-(us[0-9]+)$/)?.[1]
  return process.env.MAILCHIMP_CAPTURE_ENABLED === 'true' && key && audience && dc && /^[a-zA-Z0-9]+$/.test(audience) ? { key, audience, dc } : null
}

const reply = (data, status=200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } })

export async function GET() { return reply({ enabled: Boolean(config()) }) }

export async function POST(request) {
  const settings = config()
  if (!settings) return reply({ ok:false }, 503)
  const origin = request.headers.get('origin')
  const host = request.headers.get('host')
  if (!origin || (host && origin !== 'https://' + host && origin !== 'http://' + host)) return reply({ ok:false }, 403)
  if (!request.headers.get('content-type')?.startsWith('application/json')) return reply({ ok:false }, 415)

  let body
  try {
    const raw = await request.text()
    if (raw.length > 2048) return reply({ ok:false },413)
    body = JSON.parse(raw)
  } catch { return reply({ ok:false },400) }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return reply({ ok:false },400)
  if (body.website) return reply({ ok:true }) // Honeypot: don't contact Mailchimp.
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  const firstName = typeof body.firstName === 'string' ? body.firstName.trim() : ''
  if (body.consent !== true || firstName.length > 80 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !Object.hasOwn(tracks,body.interest)) return reply({ ok:false },400)

  // New contacts must confirm. Never overwrite an existing member's status,
  // and never send raw assessment answers or an inferred wellness score.
  const payload = {
    email_address: email, status:'pending',
    tags: ['D2BB Source: Assessment', tracks[body.interest].tag],
    ...(firstName ? { merge_fields: { FNAME: firstName } } : {})
  }
  try {
    const response = await fetch('https://' + settings.dc + '.api.mailchimp.com/3.0/lists/' + settings.audience + '/members', {
      method:'POST',
      headers:{ Authorization: 'Bearer ' + settings.key, 'Content-Type':'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10000)
    })
    if (response.ok) return reply({ ok:true })
    const data = await response.json().catch(() => ({}))
    if (response.status === 400 && data.title === 'Member Exists') return reply({ ok:true })
    // Log only the provider status, not contact details or the response body.
    console.error('Assessment signup provider rejected request:', response.status)
    return reply({ ok:false },502)
  } catch {
    console.error('Assessment signup provider unavailable')
    return reply({ ok:false },502)
  }
}

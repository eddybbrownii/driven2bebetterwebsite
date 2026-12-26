import { evaluateLifeChoices } from '../server/lifeChoicesScoring.js'

const reply = (data, status=200) => Response.json(data, {
  status,
  headers: { 'Cache-Control': 'no-store' },
})

// The assessment is deliberately anonymous and stateless: only answer IDs
// enter this handler. No persistence, analytics events or external integrations.
export async function POST(request) {
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
    return reply({ ok: false }, 415)
  }
  const size = Number(request.headers.get('content-length'))
  if (Number.isFinite(size) && size > 1024) return reply({ ok: false }, 413)
  let body
  try {
    const raw = await request.text()
    if (raw.length > 1024) return reply({ ok: false }, 413)
    body = JSON.parse(raw)
  } catch { return reply({ ok: false }, 400) }
  if (!body || typeof body !== 'object' || Array.isArray(body) ||
      Object.keys(body).length !== 1 || !Object.hasOwn(body, 'answers')) {
    return reply({ ok: false }, 400)
  }
  const result = evaluateLifeChoices(body.answers)
  if (!result) return reply({ ok: false }, 400)
  return reply({ ok: true, result })
}

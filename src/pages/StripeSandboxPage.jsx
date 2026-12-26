import { useEffect, useState, useRef } from 'react'
import './StripeSandboxPage.css'

export default function StripeSandboxPage() {
  const [enabled, setEnabled] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const attempt = useRef(null)
  const result = new URLSearchParams(window.location.search).get('result')

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/stripe-checkout', { signal: controller.signal, cache: 'no-store' })
      .then(response => response.ok ? response.json() : null)
      .then(data => setEnabled(data?.enabled === true))
      .catch(() => { if (!controller.signal.aborted) setEnabled(false) })
    return () => controller.abort()
  }, [])

  async function begin() {
    if (busy || !enabled) return
    setBusy(true)
    setError('')
    attempt.current ||= crypto.randomUUID()
    try {
      const response = await fetch('/api/stripe-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ attemptId: attempt.current }),
      })
      const data = await response.json()
      if (!response.ok || !data.ok) throw new Error()
      const url = new URL(data.url)
      if (url.protocol !== 'https:' || url.hostname !== 'checkout.stripe.com') throw new Error()
      window.location.assign(url.href)
    } catch {
      setError('Checkout could not be opened. Retry the same test or check the sandbox settings.')
      setBusy(false)
    }
  }

  return (
    <section className="d2bb-sandbox container">
      <div className="d2bb-sandbox-card">
        <p className="eyebrow">DEVELOPMENT PREVIEW</p>
        <h1>Stripe checkout test</h1>
        <p>Use only Stripe test payment details. This is not a real sale, and does not enroll anyone in a class or program.</p>
        {enabled === null ? <p role="status">Checking sandbox availability…</p> : !enabled ? (
          <p role="status">Sandbox checkout is unavailable. Production payments are not enabled.</p>
        ) : (
          <>
            {result === 'returned' && <p role="status">You returned from checkout. Verify the payment and signed webhook in the Stripe sandbox dashboard.</p>}
            {result === 'cancelled' && <p role="status">Checkout was cancelled. You can start a fresh test.</p>}
            <button type="button" className="d2bb-sandbox-button" disabled={busy} onClick={begin}>
              {busy ? 'Opening checkout…' : 'Open Stripe test checkout'}
            </button>
            {error && <p role="alert">{error}</p>}
          </>
        )}
      </div>
    </section>
  )
}

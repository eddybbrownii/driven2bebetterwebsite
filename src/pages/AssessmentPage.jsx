import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { getResult, questions, tracks } from '../data/assessment.js'
import './AssessmentPage.css'

function FollowUp({ recommended }) {
  const [available, setAvailable] = useState(null)
  const [interest, setInterest] = useState(recommended)
  const [email, setEmail] = useState('')
  const [firstName, setFirstName] = useState('')
  const [consent, setConsent] = useState(false)
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState('idle')
  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/assessment-lead', { signal: controller.signal })
      .then(async response => response.ok && (await response.json()).enabled === true)
      .then(setAvailable)
      .catch(error => { if (error.name !== 'AbortError') setAvailable(false) })
    return () => controller.abort()
  }, [])

  async function subscribe(event) {
    event.preventDefault()
    if (!available || !consent || status === 'sending') return
    setStatus('sending')
    try {
      const response = await fetch('/api/assessment-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName: firstName.trim(), email: email.trim(), interest, consent, website })
      })
      const data = await response.json()
      if (!response.ok || !data.ok) throw new Error('Signup not accepted')
      setStatus('success')
      setEmail('')
      setFirstName('')
    } catch {
      setStatus('error')
    }
  }

  return <aside className="assessment-panel follow-up">
    <h2>Keep going with Driven.</h2>
    <p>Get practical tips for the path that interests you, and updates about the upcoming 7-Day Reset.</p>
    {available === null ? <p role="status">Checking email availability…</p> : available === false ? <p className="assessment-info">Email updates aren't open yet. Your assessment results are available now, with no email required.</p> : status === 'success' ? <p role="status" className="assessment-info">Thanks! If this is a new signup, look for a confirmation email from Driven 2 Be Better. Existing subscribers can manage their preferences through the links in our emails.</p> :
      <form className="assessment-signup" onSubmit={subscribe}>
        <label htmlFor="follow-interest">I would like more about</label>
        <select id="follow-interest" value={interest} onChange={event => setInterest(event.target.value)}>
          {Object.entries(tracks).map(([key, track]) => <option value={key} key={key}>{track.title}</option>)}
        </select>
        <label htmlFor="follow-name">First name (optional)</label>
        <input id="follow-name" autoComplete="given-name" maxLength={80} value={firstName} onChange={event => setFirstName(event.target.value)} />
        <label htmlFor="follow-email">Email address</label>
        <input type="email" id="follow-email" autoComplete="email" maxLength={254} required value={email} onChange={event => setEmail(event.target.value)} />
        <div hidden aria-hidden="true"><label htmlFor="follow-website">Website</label><input id="follow-website" tabIndex={-1} autoComplete="off" value={website} onChange={event => setWebsite(event.target.value)} /></div>
        <label className="assessment-consent"><input type="checkbox" required checked={consent} onChange={event => setConsent(event.target.checked)} /><span>I want to receive wellness tips, program news and offers from Driven 2 Be Better by email. I can unsubscribe at any time.</span></label>
        <p className="assessment-privacy">With your permission, we share your contact details and selected content interest with Mailchimp for email updates. Your individual assessment answers are not sent. <a href="https://www.intuit.com/privacy/statement/" target="_blank" rel="noreferrer">Mailchimp privacy information</a>.</p>
        <button className="assessment-button" type="submit" disabled={!consent || status === 'sending'}>{status === 'sending' ? 'Submitting…' : 'Send me updates'}</button>
        {status === 'error' && <p role="alert">We couldn't accept your signup right now. Please try again later; your results are still available.</p>}
      </form>}
  </aside>
}

export default function AssessmentPage() {
  const [answers, setAnswers] = useState({})
  const [step, setStep] = useState(0)
  const heading = useRef(null)
  const firstRender = useRef(true)
  const complete = step === questions.length
  const question = questions[step]
  const result = complete ? getResult(answers) : null

  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return }
    heading.current?.focus({ preventScroll: true })
    heading.current?.scrollIntoView({ block: 'nearest', behavior: 'auto' })
  }, [step])

  function restart() { setAnswers({}); setStep(0) }

  return <div className="assessment-page">
    <section className="assessment-hero">
      <div className="container">
        <p className="eyebrow">FREE HEALTH, MOVEMENT & MINDSET ASSESSMENT</p>
        <h1>Start where you are.<span>Go further, your way.</span></h1>
        <p>Six simple questions to reflect on your habits, preferences and goals. Discover a practical starting point for movement and wellness that works in real life.</p>
      </div>
    </section>
    <section className="container assessment-main">
      {!complete ? <div className="assessment-panel">
        <div className="assessment-progress"><span>Question {step + 1} of {questions.length}</span><span>{Math.round(step / questions.length * 100)}% complete</span></div>
        <progress max={questions.length} value={step} aria-label="Assessment progress" />
        <h2 ref={heading} tabIndex={-1}>{question.prompt}</h2>
        {question.note && <p>{question.note}</p>}
        <fieldset className="assessment-options" aria-label={question.prompt}>
          {question.options.map((option, index) => <label className={answers[question.id] === index ? 'selected' : ''} key={question.id + index}>
            <input type="radio" name={question.id} checked={answers[question.id] === index} onChange={() => setAnswers(previous => ({ ...previous, [question.id]: index }))} />
            <span>{option.label}</span>
          </label>)}
        </fieldset>
        <div className="assessment-actions">
          <button type="button" className="assessment-secondary" onClick={() => setStep(previous => previous - 1)} disabled={step === 0}>← Back</button>
          <button type="button" className="assessment-button" disabled={answers[question.id] === undefined} onClick={() => setStep(previous => previous + 1)}>{step === questions.length - 1 ? 'See my starting point' : 'Next →'}</button>
        </div>
        <p className="assessment-privacy">No email required. Your answers stay in this browser session and are used only to suggest a starting point.</p>
      </div> : <div className="assessment-results">
        <div className="assessment-panel result-panel">
          <p className="eyebrow">YOUR SUGGESTED STARTING POINT</p>
          <h2 ref={heading} tabIndex={-1}>{result.title}</h2>
          <p className="assessment-result-lead">{result.description}</p>
          <p className="assessment-info">Your preferred practice window: <strong>{result.time}</strong>. Start with what feels manageable and adjust as needed.</p>
          <h3>Three things to try this week</h3>
          <ol className="assessment-steps">{result.actions.map(action => <li key={action}>{action}</li>)}</ol>
          <div className="assessment-actions result-actions">
            <Link to="/yoga" className="assessment-button">Explore yoga and movement →</Link>
            <button type="button" className="assessment-secondary" onClick={restart}>Start over</button>
          </div>
        </div>
        <FollowUp recommended={result.track} />
      </div>}
      <p className="assessment-disclaimer">For adult educational self-reflection only, not a clinical screening or exercise clearance. Choose practices appropriate for you, follow any healthcare guidance, and never practice while operating a vehicle.</p>
    </section>
  </div>
}

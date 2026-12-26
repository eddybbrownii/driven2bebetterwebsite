import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router'
import { lifeChoices } from '../data/lifeChoices.js'
import './LifeChoices.css'

export default function LifeChoices() {
  const [answers, setAnswers] = useState({})
  const [step, setStep] = useState(0)
  const [status, setStatus] = useState('idle')
  const [result, setResult] = useState(null)
  const heading = useRef(null)
  const firstRender = useRef(true)
  const questionHeading = useId()
  const question = lifeChoices[step]
  const finished = Object.keys(answers).length
  const pending = status === 'sending'
  const progress = result ? lifeChoices.length : finished

  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return }
    heading.current?.focus({ preventScroll: true })
    heading.current?.scrollIntoView({ block: 'nearest', behavior: 'auto' })
  }, [step, result])

  async function advance() {
    if (!answers[question.id] || pending) return
    if (step < lifeChoices.length - 1) {
      setStep(previous => previous + 1)
      setStatus('idle')
      return
    }
    setStatus('sending')
    try {
      const response = await fetch('/api/life-choices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers }),
        signal: AbortSignal.timeout(10000),
      })
      const data = await response.json()
      if (!response.ok || !data.ok || typeof data.result?.title !== 'string' ||
        typeof data.result?.description !== 'string' || typeof data.result?.focus !== 'string' ||
        typeof data.result?.experiment !== 'string') throw new Error('Result unavailable')
      setResult(data.result)
      setStatus('idle')
    } catch { setStatus('error') }
  }

  function reset() {
    setAnswers({})
    setStep(0)
    setStatus('idle')
    setResult(null)
  }

  return <section className="about-section life-choices-section" id="life-choices" aria-labelledby="life-choices-title">
    <div className="container life-choices-layout">
      <div className="life-choices-intro">
        <p className="about-label">Life Choices Assessment</p>
        <h2 id="life-choices-title">Small choices. Real-life change.</h2>
        <p>Life rarely unfolds perfectly. What matters is how we respond to the choices in front of us.</p>
        <p>Explore four everyday situations and choose what you would actually do. See one practical way to build on your choices.</p>
        <p className="life-choices-detail">About one minute. No email or sign-up. This is for personal reflection — not a test of your health or worth.</p>
      </div>
      <div className="life-choices-panel">
        {!result ? <>
          <div className="life-choices-progress">
            <span>Question {step + 1} of {lifeChoices.length}</span><span>{finished} answered</span>
          </div>
          <progress max={lifeChoices.length} value={progress} aria-label="Life choices assessment progress" />
          <h3 ref={heading} id={questionHeading} tabIndex={-1}>{question.prompt}</h3>
          <fieldset className="life-choices-options" aria-labelledby={questionHeading} disabled={pending}>
            {question.options.map(option => (
              <label key={option.id} className={answers[question.id] === option.id ? 'selected' : ''}>
                <input type="radio" name={'life-' + question.id} value={option.id} checked={answers[question.id] === option.id} onChange={() => {
                  setAnswers(previous => ({ ...previous, [question.id]: option.id }))
                  setStatus('idle')
                }} />
                <span>{option.label}</span>
              </label>
            ))}
          </fieldset>
          <div className="life-choices-actions">
            <button type="button" className="life-choices-secondary" disabled={!step || pending} onClick={() => { setStatus('idle'); setStep(previous => previous - 1) }}>Back</button>
            <button type="button" className="about-primary-button" disabled={!answers[question.id] || pending} onClick={advance}>
              {pending ? 'Finding your result…' : step === lifeChoices.length - 1 ? 'See my reflection' : 'Next'}
            </button>
          </div>
          {pending && <p role="status" className="life-choices-note">Calculating your reflection.</p>}
          {status === 'error' && <p role="alert" className="life-choices-error">We couldn’t calculate your result right now. Your selections are still here. Please try again.</p>}
          <p className="life-choices-note">Only your selected choices are sent to calculate the result. Driven does not save them or ask for your identity.</p>
        </> : <div className="life-choices-result">
          <p className="about-label">Your reflection</p>
          <h3 ref={heading} tabIndex={-1}>{result.title}</h3>
          <p>{result.description}</p>
          {result.strength && <div className="life-choices-strength"><strong>Something you’re already building</strong><p>{result.strength}</p></div>}
          <div className="life-choices-experiment">
            <strong>One choice to explore this week</strong>
            <h4>{result.focus}</h4>
            <p>{result.experiment}</p>
          </div>
          <div className="life-choices-actions life-choices-result-actions">
            <Link to="/assessment" className="about-primary-button">Explore the full assessment</Link>
            <button className="life-choices-secondary" type="button" onClick={reset}>Try again</button>
          </div>
          <p className="life-choices-note">This reflects the choices you selected, not a medical or psychological assessment. There is no perfect result.</p>
        </div>}
      </div>
    </div>
  </section>
}

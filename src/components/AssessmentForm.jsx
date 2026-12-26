import { Link } from 'react-router'
import './AssessmentForm.css'

export default function AssessmentForm() {
  return (
    <aside className="assessment-card" id="assessment">
      <h2>Take the Free<br />Health, Movement and<br />Mindset Assessment</h2>
      <p>Discover a practical starting point for movement, mindfulness and everyday wellness, based on your life and your goals.</p>
      <Link className="assessment-start-link" to="/assessment">TAKE THE FREE ASSESSMENT →</Link>
      <small>6 questions · No email required to see your results.</small>
      <p className="card-script">A healthier you can take you further.</p>
    </aside>
  )
}

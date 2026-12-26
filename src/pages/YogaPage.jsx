import { Link } from 'react-router'
import './YogaPage.css'

const pathways = [
  { title: 'Start where you are', text: 'New to yoga, returning after a long break, or not sure you belong in a yoga class? Begin with an approachable practice and progress at your own pace.', label: 'Beginner-friendly' },
  { title: 'Yoga for the road', text: 'Seated and supported movement, short breaks, and realistic routines for drivers, travelers, people who spend long hours sitting, and people with demanding shifts.', label: 'Work & travel' },
  { title: 'Strength and mobility', text: 'Explore mindful movement, balance, and building confidence through accessible yoga practices that can adapt to different experience levels.', label: 'Functional movement' },
  { title: 'Slow down and reset', text: 'Make time for gentle movement, restorative practices, mindfulness, and comfortable breathing without needing to perform or compete.', label: 'Rest & awareness' },
]

export default function YogaPage() {
  return <div className="yoga-page">
    <section className="yoga-hero">
      <div className="container yoga-hero-inner">
        <div>
          <p className="eyebrow">DRIVEN 2 BE BETTER • YOGA</p>
          <h1>Yoga for real life.<span>Not just life on the mat.</span></h1>
          <p className="yoga-lead">You don't need to be flexible, wear special clothes, or have a perfect schedule. Yoga can meet you where you are — at home, on the road, or in the middle of a busy life.</p>
          <div className="yoga-buttons"><Link to="/assessment" className="yoga-button">Find your starting point →</Link><Link to="/videos" className="yoga-secondary">Explore videos</Link></div>
        </div>
        <aside className="yoga-manifesto">
          <p className="yoga-script">Your practice.<br />Your pace.<br />Your journey.</p>
          <p>Movement that fits life, instead of asking life to fit movement.</p>
        </aside>
      </div>
    </section>
    <section className="yoga-section">
      <div className="container">
        <h2>Find the practice that fits you.</h2>
        <p className="yoga-intro">Whether you're starting in your 40s, 50s, or later, sitting behind a wheel, or simply looking for a different way to move, there's room to explore.</p>
        <div className="yoga-grid">{pathways.map(path => <article className="yoga-card" key={path.title}><p className="yoga-label">{path.label}</p><h3>{path.title}</h3><p>{path.text}</p></article>)}</div>
      </div>
    </section>
    <section className="yoga-section yoga-tint">
      <div className="container yoga-two-col">
        <div>
          <h2>Movement, awareness, and real-world habits.</h2>
          <p>Driven's approach combines yoga with an understanding of how demanding schedules, long periods of sitting, and everyday responsibilities shape our routines.</p>
          <p>We are also developing somatic movement and life-coaching offerings. The focus is learning to notice, explore, and make sustainable choices — not forcing your body into a pose or promising a medical outcome.</p>
          <p>New classes and programs will be added as they are ready. There is no need to wait to discover your starting point.</p>
        </div>
        <div className="yoga-instructor">
          <p className="yoga-label">YOUR GUIDE</p>
          <h3>Eddy Brown</h3>
          <p>Professional driver and yoga teacher, with 200-hour and 300-hour yoga teacher training completed. Currently continuing his education in Somatic Yoga and Life Coaching.</p>
          <p>Driven was built around the idea that healthy habits need to work wherever life takes us.</p>
        </div>
      </div>
    </section>
    <section className="yoga-section">
      <div className="container yoga-cta">
        <div><h2>Start with one step.</h2><p>Take the free assessment to explore which movement and wellness path might fit your life.</p></div>
        <Link className="yoga-button" to="/assessment">Take the free assessment →</Link>
      </div>
      <div className="container"><p className="yoga-note">Educational wellness and movement resources only. Adapt practices to your needs and follow any guidance from your healthcare team. Never practice yoga while operating a vehicle.</p></div>
    </section>
  </div>
}

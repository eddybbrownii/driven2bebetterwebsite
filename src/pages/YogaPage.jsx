import { Link } from 'react-router'
import './YogaPage.css'

const practices = [
  {
    title: 'Hatha Flow',
    text: 'Build a foundation with deliberate movement, accessible postures, strength, balance and time to find your feet. A place to start or return to practice.',
    focus: 'Steady, intentional movement',
  },
  {
    title: 'Vinyasa Flow',
    text: 'Connect movement with breath in a flowing sequence. Explore coordination, mobility and functional strength at a pace you can adapt.',
    focus: 'Movement and breath',
  },
  {
    title: 'Chair Yoga',
    text: 'Explore seated movement and chair-assisted standing practices. A stable chair can be a tool for support, confidence and accessibility, not a compromise.',
    focus: 'Seated and supported options',
  },
]

const everyday = [
  { title: 'Get moving', text: 'Start with a few minutes of approachable movement. You do not need a full hour, a perfect schedule or a fancy yoga outfit.' },
  { title: 'Build strength and mobility', text: 'Explore useful ranges of motion, balance and control for the things you do in everyday life. Progress matters more than pose perfection.' },
  { title: 'Driven to Move', text: 'Dedicated practices for professional drivers, commuters and people who spend long periods sitting. Think before your shift, during a safe parked break, or after work.' },
]

export default function YogaPage() {
  return (
    <div className="yoga-page">
      <section className="yoga-hero">
        <div className="container yoga-hero-inner">
          <div>
            <p className="eyebrow">DRIVEN 2 BE BETTER • YOGA</p>
            <h1>Yoga for real life.<span>Movement over poses.</span></h1>
            <p className="yoga-lead">Built with Gen X in mind, especially those of us who never thought yoga was for us. You don’t need to touch your toes, buy special clothes or rearrange your entire life. Start where you are, and move within your abilities.</p>
            <div className="yoga-buttons">
              <Link to="/assessment" className="yoga-button">Find your starting point →</Link>
              <Link to="/videos" className="yoga-secondary">Explore videos</Link>
            </div>
          </div>
          <aside className="yoga-manifesto">
            <p className="yoga-script">Get off your ass and move.</p>
            <p>That means showing up for yourself, however you can today. Challenge your excuses, not your worth. Rest when you need it. Progress over perfection.</p>
          </aside>
        </div>
      </section>

      <section className="yoga-section" aria-labelledby="practice-heading">
        <div className="container">
          <h2 id="practice-heading">Find your way to move.</h2>
          <p className="yoga-intro">Three foundational practices, with options for different levels of experience, mobility and confidence.</p>
          <div className="yoga-grid yoga-practice-grid">
            {practices.map(practice => (
              <article className="yoga-card" key={practice.title}>
                <h3>{practice.title}</h3>
                <p className="yoga-focus">{practice.focus}</p>
                <p>{practice.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="yoga-section yoga-tint" aria-labelledby="everyday-heading">
        <div className="container">
          <h2 id="everyday-heading">Make movement part of your day.</h2>
          <p className="yoga-intro">We’re building an on-demand library of short, pre-recorded sessions you can fit into real life. Longer, full-length practices can follow as the library grows.</p>
          <div className="yoga-grid yoga-practice-grid">
            {everyday.map(item => (
              <article className="yoga-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <div className="yoga-library-callout">
            <div>
              <h3>Start small. Build from there.</h3>
              <p>Short movement sessions are our first priority. You’ll find real instruction from Eddy alongside clearly identified AI-assisted educational content from our fictional Driven coaches as new videos become available.</p>
            </div>
            <Link to="/videos" className="yoga-button">Visit the video library →</Link>
          </div>
        </div>
      </section>

      <section className="yoga-section" aria-labelledby="experience-heading">
        <div className="container yoga-two-col">
          <div>
            <h2 id="experience-heading">From behind the wheel to the mat.</h2>
            <p>Years in transportation shaped how I approach movement. Long hours of sitting, changing schedules, physical demands and finding time for yourself are realities I understand firsthand.</p>
            <p>That experience is the foundation of Driven. It’s not just for drivers: this is for anyone navigating a busy life, especially those of us in midlife and beyond who want to move better without turning fitness into a performance.</p>
            <p>Movement over poses. Function over form. Respect your body, challenge yourself within your abilities, and celebrate the effort.</p>
          </div>
          <aside className="yoga-instructor">
            <p className="yoga-label">Your instructor</p>
            <h3>Eddy Brown</h3>
            <p>Professional driver and yoga teacher with completed 200-hour and 300-hour yoga teacher training.</p>
            <p>Driven’s initial focus is Hatha Flow, Vinyasa Flow and Chair Yoga. Eddy is continuing his education in Somatic Yoga and Life Coaching, with future offerings planned after training is completed, anticipated after April 2027.</p>
            <p>Live online classes may be introduced in the future. For now, the focus is on-demand content.</p>
            <Link className="yoga-text-link" to="/about">More about Eddy and Driven →</Link>
          </aside>
        </div>
      </section>

      <section className="yoga-section yoga-tint" aria-labelledby="heat-heading">
        <div className="container">
          <h2 id="heat-heading">Hot yoga or room-temperature yoga?</h2>
          <p className="yoga-intro">I enjoy hot yoga, but that doesn’t make it right for everyone. Our recorded practices are intended for a comfortable, unheated space. Heat is optional, not a measure of commitment.</p>
          <div className="yoga-grid">
            <article className="yoga-card yoga-temperature-card">
              <h3>Heated classes</h3>
              <ul>
                <li>Warmth can make movement feel easier for some people.</li>
                <li>Heat can add to the physical demands of a session.</li>
                <li>Dehydration, overheating and lightheadedness are real risks; it can also be easier to push stretches too far.</li>
              </ul>
            </article>
            <article className="yoga-card yoga-temperature-card">
              <h3>Unheated classes</h3>
              <ul>
                <li>Accessible to more people and easier to practice at home.</li>
                <li>Less added heat stress and easier to adjust the environment.</li>
                <li>Can support mobility, strength and balance without a heated studio.</li>
              </ul>
            </article>
          </div>
          <div className="yoga-evidence">
            <p>Research on hot yoga is promising, but evidence has not established that it delivers greater overall health benefits than unheated yoga. If heat makes you dizzy, lightheaded or unwell, stop and cool down. Seek medical advice before hot yoga if you have health concerns or heat intolerance.</p>
            <p className="yoga-sources">Further reading: <a href="https://link.springer.com/article/10.1186/s40798-025-00917-7" target="_blank" rel="noopener noreferrer">2025 systematic review of hot yoga</a> · <a href="https://sportsmedicine.mayoclinic.org/news/what-is-hot-yoga/" target="_blank" rel="noopener noreferrer">Mayo Clinic: What is hot yoga?</a></p>
          </div>
        </div>
      </section>

      <section className="yoga-section">
        <div className="container yoga-cta">
          <div>
            <h2>Start with one step.</h2>
            <p>Take the free assessment to explore a movement and wellness path that fits your life.</p>
          </div>
          <Link className="yoga-button" to="/assessment">Take the free assessment →</Link>
        </div>
        <div className="container">
          <p className="yoga-note">Educational wellness and movement resources only, not medical advice. Choose movements appropriate for your abilities, follow guidance from your healthcare team, and stop if you experience pain or feel unwell. Use a stable, non-rolling chair for supported practices. Never practice yoga while operating a vehicle.</p>
        </div>
      </section>
    </div>
  )
}

import { useEffect } from 'react'
import { Link } from 'react-router'
import LifeChoices from '../components/LifeChoices.jsx'
import tractorTrailer from '../assets/tractor-trailer.jpg'
import cityBus from '../assets/city-bus.jpg'
import './AboutPage.css'

const principles = [
  { title: 'Meet yourself where you are.', text: 'Every body, every age, and every starting point deserves respect. You don’t have to be flexible, athletic, or experienced to begin.' },
  { title: 'Make it work in real life.', text: 'A routine is only useful if it fits the life you actually live. Short practices, realistic choices, and adaptable movement can make space for wellness in a demanding day.' },
  { title: 'Progress, not perfection.', text: 'The goal is not to perform someone else’s version of health. It is to keep learning, build confidence, and find approaches you can sustain.' },
  { title: 'Carry it into the world.', text: 'Wellness includes how we prepare, how we care for ourselves and others, and how we connect with our communities and the environment.' },
]

const pathways = [
  { title: 'Movement and yoga', text: 'Approachable yoga, functional movement, and mindfulness for beginners, drivers, travelers, and people rediscovering what their bodies can do.', to: '/yoga', action: 'Explore yoga' },
  { title: 'Diving and discovery', text: 'Scuba education, ocean awareness, and the confidence to explore responsibly. Learning continues long after your first dive.', to: '/diving', action: 'Explore diving' },
  { title: 'Emergency readiness', text: 'Practical education for recognizing emergencies and being prepared to assist others, on land and in the water.', to: '/diving/dan', action: 'Explore readiness' },
]

export default function AboutPage() {
  useEffect(() => {
    const previousTitle = document.title
    document.title = 'About Eddy Brown & Our Mission | Driven 2 Be Better'
    return () => { document.title = previousTitle }
  }, [])

  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container about-hero-grid">
          <div className="about-hero-copy">
            <p className="about-kicker">Meet the founder</p>
            <h1>I'm Eddy Brown.<span>Wellness belongs in real life.</span></h1>
            <p className="about-lead">
              I'm a professional driver, yoga teacher, scuba instructor, and lifelong learner. I created Driven 2 Be Better for people who want to live better but don't always see themselves reflected in the wellness world.
            </p>
            <p className="about-hero-detail">From behind the wheel to the yoga mat, and from land to the ocean, my journey has taught me that living well is about much more than reaching a destination.</p>
            <Link className="about-light-button" to="/assessment">Find your starting point</Link>
            <Link className="about-life-link" to="/about#life-choices">Try the life choices assessment</Link>
          </div>
          <figure className="about-road-figure">
            <img className="about-road-main" src={tractorTrailer} alt="A tractor-trailer on the open road" />
            <img className="about-road-inset" src={cityBus} alt="A city transit bus" />
            <figcaption>Built from life on the road, for life wherever it takes you.</figcaption>
          </figure>
        </div>
      </section>

      <section id="my-story" className="about-section">
        <div className="container about-story-grid">
          <div>
            <p className="about-label">My story</p>
            <h2>The journey is about more than a destination.</h2>
            <p>Driving professionally taught me what it means to have long days, changing schedules, and limited opportunities to take care of yourself. When work, travel, and the responsibilities of life compete for your time, health can easily fall to the bottom of the list.</p>
            <p>I began to look at wellness differently. Instead of thinking of it as another task to fit into an already full schedule, I started exploring ways to make movement and mindful choices part of everyday life.</p>
            <p>Yoga opened another door. I found a practice that can be adapted to the person, rather than asking the person to fit a picture of what yoga should look like. I wanted to share that approach with people who might never have considered stepping onto a mat.</p>
            <p>My path has also taken me into scuba diving, emergency response education, and a continuing study of movement and coaching. I see these as connected: they help us build awareness, confidence, readiness, and a relationship with the world around us.</p>
          </div>
          <aside className="about-journey">
            <h3>My journey at a glance</h3>
            <dl>
              <div><dt>Professional driving</dt><dd>Commercial transportation and real-world experience with demanding schedules.</dd></div>
              <div><dt>Personal growth</dt><dd>A commitment to learning, adapting, and making room for sustainable habits.</dd></div>
              <div><dt>Yoga and diving</dt><dd>A growing interest in movement, exploration, and sharing what I learn with others.</dd></div>
              <div><dt>Today</dt><dd>Building Driven 2 Be Better while continuing to develop as a yoga teacher and wellness educator.</dd></div>
            </dl>
          </aside>
        </div>
      </section>

      <section id="our-mission" className="about-section about-mission">
        <div className="container about-mission-grid">
          <div>
            <p className="about-label">Our mission</p>
            <h2>Help real people build a healthier life that fits the life they have.</h2>
            <p>I want Driven 2 Be Better to open the door to wellness for people who don't think yoga, movement, or mindfulness are for them. That includes drivers, shift workers, busy adults, and people in their 40s, 50s, and beyond who are navigating change, starting again, or exploring new possibilities.</p>
            <p>Whether you're returning to movement, navigating a change in your life, or simply looking for a different way forward, you don't need a perfect schedule or a perfect starting point. You belong here.</p>
          </div>
          <div className="about-mission-statement">
            <p className="about-script">Healthy people<br />go further.</p>
            <p>Further in movement. Further in confidence. Further in the life you choose to live.</p>
          </div>
        </div>
      </section>

      <LifeChoices />

      <section className="about-section">
        <div className="container">
          <h2>What guides everything we do</h2>
          <div className="about-principles">
            {principles.map(principle => (
              <article key={principle.title}>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section about-credentials-section">
        <div className="container about-credentials-grid">
          <div>
            <p className="about-label">Experience and education</p>
            <h2>Always a student. Always learning.</h2>
            <p>My background spans transportation, safety, yoga, and scuba instruction. I'm bringing those experiences together into practical education, rather than treating wellness as something separate from everyday life.</p>
            <p>Learning doesn't stop with a certificate. The work is to keep asking questions, developing skills, and making what I learn useful to others.</p>
          </div>
          <div className="about-credentials">
            <div><h3>Yoga and wellness</h3><p>Yoga instruction and ongoing learning about movement, mindfulness, and approaches that can be adapted to real life.</p></div>
            <div><h3>Scuba and safety</h3><p>Scuba instruction, emergency readiness education, and a commitment to responsible exploration.</p></div>
            <div><h3>Real-world perspective</h3><p>Professional driving and an understanding of the everyday challenges faced by people with demanding schedules.</p></div>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="container">
          <h2>One mission. Many ways to explore.</h2>
          <p className="about-section-intro">Driven 2 Be Better brings movement, exploration, and preparedness together as parts of a life well lived.</p>
          <div className="about-pathways">
            {pathways.map(pathway => (
              <article key={pathway.title} className="about-pathway">
                <h3>{pathway.title}</h3>
                <p>{pathway.text}</p>
                <Link to={pathway.to}>{pathway.action}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section about-end">
        <div className="container about-end-inner">
          <div>
            <h2>Start with where you are.</h2>
            <p>You don't have to have it all figured out. Our free assessment is a place to reflect on your movement, wellness, and mindset and explore your next step at your own pace.</p>
          </div>
          <Link className="about-primary-button" to="/assessment">Take the free assessment</Link>
        </div>
      </section>
    </div>
  )
}

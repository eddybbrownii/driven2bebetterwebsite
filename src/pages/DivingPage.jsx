import { Link } from 'react-router'
import './DivingPage.css'

// Each training agency has its own route and content. Only publish
// confirmed course availability; credentials are not a booking calendar.
const pathways = {
  padi: {
    name: 'PADI',
    headline: 'Build your diving journey.',
    intro: 'Start with a strong foundation or return to the water with a purpose. Explore learning that builds confidence, comfort, and respect for the ocean.',
    status: 'Course availability, prerequisites, and scheduling are confirmed individually. Online enrollment is not yet open.',
    groups: [
      {
        title: 'Learn to dive',
        text: 'An introduction to the Open Water Diver pathway, with an emphasis on developing habits you can carry into every dive.',
        topics: ['Open Water Diver', 'Foundational dive skills', 'Continuing education'],
      },
      {
        title: 'Develop your skills',
        text: 'Build on your experience through focused specialty learning.',
        topics: ['Peak Performance Buoyancy', 'Enriched Air (Nitrox)', 'Digital Underwater Photography'],
      },
      {
        title: 'Give back to the ocean',
        text: 'Connect your time in the water with awareness and conservation.',
        topics: ['PADI AWARE', 'Dive Against Debris', 'Coral reef conservation', 'Shark and ray conservation'],
      },
    ],
    note: 'Eddy Brown is a PADI Open Water Scuba Instructor. Specialty availability and applicable requirements are confirmed before training is scheduled.',
  },
  ssi: {
    name: 'SSI',
    headline: 'Keep learning. Keep exploring.',
    intro: 'Explore a future pathway for skill development, dive science, and marine ecology. Earned instructor qualifications provide a foundation for this program.',
    status: 'Program in development. SSI course enrollment and certification are not currently offered through Driven 2 Be Better.',
    groups: [
      {
        title: 'Diving foundations',
        text: 'Learning pathways under consideration for new and returning divers.',
        topics: ['Open Water Diver', 'Snorkel Diver', 'Scuba Skills Update'],
      },
      {
        title: 'Skills and dive knowledge',
        text: 'Focused development for divers who want to understand their equipment, their environment, and their own capabilities.',
        topics: ['Perfect Buoyancy', 'Science of Diving', 'Computer Diving', 'Enriched Air Nitrox', 'Photo & Video', 'Stress & Rescue'],
      },
      {
        title: 'Explore the living ocean',
        text: 'Learn about marine life and why responsible diving matters.',
        topics: ['Marine Ecology', 'Coral Identification', 'Shark Ecology'],
      },
    ],
    note: 'Eddy Brown holds SSI Open Water Instructor and specialty instructor credentials. SSI teaching status and training-center affiliation must be resolved before enrolling or certifying students.',
  },
  dan: {
    name: 'DAN',
    headline: 'Be ready when it matters.',
    intro: 'Emergency readiness belongs in the water, on the shore, at work, and in everyday life. Learn about practical response education grounded in care for others.',
    status: 'Training inquiries and scheduling will be added as course arrangements are confirmed.',
    groups: [
      {
        title: 'Basic Life Support',
        text: 'CPR and first aid education for recognizing and responding to emergencies.',
        topics: ['Basic Life Support: CPR and First Aid'],
      },
      {
        title: 'Diving First Aid',
        text: 'First aid education with an emphasis on the diving environment.',
        topics: ['Diving First Aid'],
      },
      {
        title: 'Emergency Oxygen',
        text: 'Training in emergency oxygen for diving injuries, within the scope of the course.',
        topics: ['Emergency Oxygen for Diving Injuries'],
      },
    ],
    note: 'Eddy Brown holds DAN instructor credentials for the three courses listed above. These courses are distinct from scuba certification and do not replace professional medical care.',
  },
]

const interests = [
  {
    title: 'Begin with curiosity',
    text: 'New to the water? Explore what scuba training involves, what it takes to prepare, and whether diving is the right next step for you.',
  },
  {
    title: 'Build confidence and skill',
    text: 'Already certified? Return to the water, refine your buoyancy, explore photography, and keep developing your skills.',
  },
  {
    title: 'Connect with the ocean',
    text: 'Discover marine life, conservation, and responsible diving as part of a lifelong relationship with the ocean.',
  },
]

const trainingLinks = [
  { to: '/diving/padi', name: 'PADI training', description: 'PRIMARY SCUBA TRAINING PATHWAY', text: 'Our first choice for building diving confidence, foundational instruction, continuing education and selected specialties.', primary: true },
  { to: '/diving/ssi', name: 'SSI learning pathway', description: 'SECONDARY PATHWAY • IN DEVELOPMENT', text: 'An additional learning option under development for future skills, science and marine ecology education.' },
  { to: '/diving/dan', name: 'DAN emergency readiness', description: 'FIRST AID & RESPONSE', text: 'Practical education in life support, diving first aid and emergency oxygen.' },
]

function PathwayPage({ agency }) {
  const pathway = pathways[agency]
  return (
    <div className="dive-page">
      <section className="dive-hero dive-agency-hero">
        <div className="container">
          <Link className="dive-back" to="/diving">← Back to Diving</Link>
          <p className="dive-kicker">{pathway.name} • LEARNING PATHWAY</p>
          <h1>{pathway.headline}</h1>
          <p className="dive-lead">{pathway.intro}</p>
        </div>
      </section>

      <section className="dive-section">
        <div className="container">
          <p className="dive-status">{pathway.status}</p>
          <h2>Learning areas</h2>
          <div className="dive-grid">
            {pathway.groups.map(group => (
              <article className="dive-card" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.text}</p>
                <ul className="dive-topic-list">
                  {group.topics.map(topic => <li key={topic}>{topic}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <aside className="dive-note">
            <h2>Your instructor</h2>
            <p>{pathway.note}</p>
          </aside>
        </div>
      </section>
    </div>
  )
}

export default function DivingPage({ agency }) {
  if (agency && pathways[agency]) return <PathwayPage agency={agency} />

  return (
    <div className="dive-page">
      <section className="dive-hero">
        <div className="container dive-hero-inner">
          <p className="dive-kicker">DRIVEN 2 BE BETTER • DIVING</p>
          <h1>More than a certification.<span>A life connected to the ocean.</span></h1>
          <p className="dive-lead">
            Scuba is an opportunity to move, explore, develop confidence, and care
            for the world around us. From your first breath underwater to a lifetime
            of discovery, the goal is bigger than earning a card.
          </p>
          <Link className="dive-button" to="/diving#pathways">Explore learning pathways ↓</Link>
        </div>
      </section>

      <section className="dive-section">
        <div className="container">
          <h2>Make diving part of your life.</h2>
          <div className="dive-grid">
            {interests.map(interest => (
              <article className="dive-card" key={interest.title}>
                <h3>{interest.title}</h3>
                <p>{interest.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dive-section dive-tint" id="pathways">
        <div className="container">
          <h2>Choose your learning pathway</h2>
          <p className="dive-section-intro">
            PADI is the primary scuba training pathway at Driven. Additional learning
            options and emergency readiness education are available to explore separately.
            Course availability will be confirmed as each program develops on Oʻahu.
          </p>
          <div className="dive-pathways">
            {trainingLinks.map(pathway => (
              <article className={pathway.primary ? "dive-pathway dive-pathway-primary" : "dive-pathway"} key={pathway.to}>
                <div>
                  <p className="dive-label">{pathway.description}</p>
                  <h3>{pathway.name}</h3>
                  <p>{pathway.text}</p>
                </div>
                <Link className="dive-path-link" to={pathway.to} aria-label={`Explore ${pathway.name}`}>Explore <span aria-hidden="true">→</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dive-section">
        <div className="container dive-purpose">
          <div>
            <h2>Bring the experience ashore.</h2>
            <p>
              Mindful movement, confidence, preparation, and respect for the ocean
              do not end when a dive ends. Driven connects these ideas with the
              bigger journey of living well.
            </p>
          </div>
          <div className="dive-purpose-quote">
            <p>Healthy people go further.</p>
            <small>On land and in the water.</small>
          </div>
        </div>
      </section>
    </div>
  )
}

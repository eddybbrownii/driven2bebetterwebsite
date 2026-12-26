import { Link } from 'react-router'
import './DivingPage.css'

// Add only dated, source-verified Oʻahu projects. Keep each organizer
// identified accurately; never infer program affiliation from an event name.
// Entries automatically disappear after the listed local calendar date.
const events = [
  {
    id: 'sea-dreamers-2027-01-10',
    program: 'community',
    title: 'Sea Dreamers Ocean Swim and Beach Cleanup',
    organizer: 'Sea Dreamers',
    date: '2027-01-10',
    time: '9–11 a.m. HST',
    place: 'Waikīkī Wall, Honolulu',
    description: 'A community beach cleanup followed by an optional ocean swim.',
    status: 'Check listing for availability',
    url: 'https://www.eventbrite.com/e/sea-dreamers-ocean-swim-and-beach-cleanup-tickets-2005465325775',
    checked: '2026-12-25',
  },
  {
    id: 'sch-2027-01-14',
    program: 'community',
    title: 'Small Kine Cleanup and Catch Analysis',
    organizer: 'Sustainable Coastlines Hawaiʻi',
    date: '2027-01-14',
    time: '9 a.m.–noon cleanup; 12:30–2 p.m. analysis (HST)',
    place: 'Kahuku, Oʻahu',
    description: 'Remove marine debris and help sort and record the material collected.',
    status: 'Registration announced as opening soon',
    url: 'https://www.sustainablecoastlineshawaii.org/schedule',
    checked: '2026-12-25',
  },
  {
    id: 'sch-2027-01-30',
    program: 'community',
    title: 'Nation of Hawaiʻi ʻĀina Day',
    organizer: 'Sustainable Coastlines Hawaiʻi and Nation of Hawaiʻi',
    date: '2027-01-30',
    time: '10 a.m.–2 p.m. HST',
    place: 'Puʻuhonua o Waimānalo',
    description: 'A land stewardship workday involving invasive plant removal and native planting.',
    status: 'Registration announced as opening soon',
    url: 'https://www.sustainablecoastlineshawaii.org/schedule',
    checked: '2026-12-25',
  },
]

const programs = [
  {
    id: 'aware',
    title: 'PADI AWARE',
    text: 'Explore conservation projects, marine debris surveys, and other opportunities to contribute to ocean protection.',
    url: 'https://www.padi.com/conservation/activities/',
    link: 'PADI conservation activities',
  },
  {
    id: 'blue-oceans',
    title: 'SSI Blue Oceans',
    text: 'Explore environmental education and conservation events through the Blue Oceans community.',
    url: 'https://www.divessi.com/en/get-certified/environment/blue-oceans',
    link: 'SSI Blue Oceans community',
  },
]

function todayInHawaii() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Pacific/Honolulu', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(new Date())
  const date = Object.fromEntries(parts.map(({ type, value }) => [type, value]))
  return date.year + '-' + date.month + '-' + date.day
}

function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC', weekday: 'short', month: 'long', day: 'numeric', year: 'numeric',
  }).format(new Date(date + 'T00:00:00Z'))
}

function EventCard({ event }) {
  return (
    <article className="dive-card">
      <time dateTime={event.date} className="dive-event-date">{formatDate(event.date)}</time>
      <h3>{event.title}</h3>
      <p>{event.description}</p>
      <div className="dive-event-facts">
        <div><span>Organizer:</span> {event.organizer}</div>
        <div><span>Where:</span> {event.place}</div>
        <div><span>Time:</span> {event.time}</div>
      </div>
      <p className="dive-event-status">{event.status} • Checked {formatDate(event.checked)}</p>
      <a className="dive-inline-link" href={event.url} target="_blank" rel="noopener noreferrer">Check organizer details →</a>
    </article>
  )
}

export default function ConservationEventsPage() {
  const upcoming = events.filter(event => event.date >= todayInHawaii()).sort((a, b) => a.date.localeCompare(b.date))
  const community = upcoming.filter(event => event.program === 'community')

  return (
    <div className="dive-page">
      <section className="dive-hero dive-agency-hero">
        <div className="container">
          <Link className="dive-back" to="/diving">← Back to Diving</Link>
          <p className="dive-kicker">DRIVEN 2 BE BETTER • ENVIRONMENTAL AWARENESS</p>
          <h1>Give back. Get involved.</h1>
          <p className="dive-lead">
            Discover conservation events and service projects on Oʻahu, both above
            and below the water. You do not need to be a scuba diver to make a difference.
          </p>
        </div>
      </section>
      <section className="dive-section">
        <div className="container">
          <h2>Conservation programs</h2>
          <p className="dive-section-intro">Two distinct conservation initiatives, united here by a shared interest in protecting the environment. Each program and event is credited to its own organizer.</p>
          <div className="dive-pathways">
            {programs.map(program => {
              const listings = upcoming.filter(event => event.program === program.id)
              return (
                <div className="dive-card" key={program.id}>
                  <h3>{program.title}</h3>
                  <p>{program.text}</p>
                  <a className="dive-inline-link" href={program.url} target="_blank" rel="noopener noreferrer">{program.link} →</a>
                  <div className="dive-source-note">
                    {listings.length === 0 ? 'No verified upcoming Oʻahu projects listed here yet. Check the official directory for updates.' : (
                      <div className="dive-grid">{listings.map(event => <EventCard key={event.id} event={event} />)}</div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
      <section className="dive-section dive-tint">
        <div className="container">
          <h2>Upcoming community events on Oʻahu</h2>
          <p className="dive-section-intro">Local conservation and service opportunities independently listed by their organizers. No affiliation with either conservation program is implied.</p>
          {community.length ? (
            <div className="dive-grid">{community.map(event => <EventCard key={event.id} event={event} />)}</div>
          ) : <p className="dive-status">No upcoming local events are currently listed. Check the official sources above for new opportunities.</p>}
          <p className="dive-source-note">Events may change. Check the organizer’s latest schedule, registration requirements, accessibility, and conditions before attending. Driven 2 Be Better is not the organizer of these listings.</p>
        </div>
      </section>
    </div>
  )
}

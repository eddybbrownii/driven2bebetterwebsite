// Public question copy and opaque choice IDs only. Scoring is server-side.
export const lifeChoices = [
  {
    id: 'schedule',
    prompt: 'Your day gets busier than you planned. What happens to your time for yourself?',
    options: [
      { id: 'delay', label: 'I put it off until tomorrow.' },
      { id: 'adjust', label: 'I find a smaller version that fits into today.' },
      { id: 'protect', label: 'I keep a manageable break on my schedule.' },
      { id: 'wait', label: 'I wait until I have a completely free day.' },
    ],
  },
  {
    id: 'break',
    prompt: 'After a long stretch of work or sitting, you finally get a safe break. What are you most likely to do?',
    options: [
      { id: 'notice', label: 'Check in with myself and choose what feels useful: rest or comfortable movement.' },
      { id: 'catchup', label: 'Catch up on messages or unfinished tasks.' },
      { id: 'move', label: 'Make a little time to move if it feels comfortable.' },
      { id: 'carryon', label: 'Keep going without really noticing how I feel.' },
    ],
  },
  {
    id: 'evening',
    prompt: 'You arrive home after a demanding day. What helps you switch gears?',
    options: [
      { id: 'next', label: 'I jump straight into the next responsibility.' },
      { id: 'decompress', label: 'I give myself a quiet moment to unwind before moving on.' },
      { id: 'unplanned', label: 'I hope some time to unwind opens up later.' },
      { id: 'ritual', label: 'I use a small routine that helps me leave the workday behind.' },
    ],
  },
  {
    id: 'setback',
    prompt: 'You miss a goal you set for yourself. What do you do next?',
    options: [
      { id: 'restart', label: 'I wait until I can make a fresh start.' },
      { id: 'review', label: 'I notice what got in the way and make my next step more manageable.' },
      { id: 'continue', label: 'I pick up where I left off, when I can.' },
      { id: 'abandon', label: 'I feel discouraged and tend to put the goal aside.' },
    ],
  },
]

/*
  VIDEO LIBRARY
  This is the only file you need to edit to add or move videos.

  - To add a video: paste its share link into `url`.
    (YouTube "Share" links work, including unlisted videos.)
  - Leave `url` empty ('') to show a "Coming soon" slot.
    `title` and `description` can stay empty ('') until you have them.
  - To move a video to a different host later, change `source` and `url`.
    Supported sources are listed in src/lib/videoSources.js
    ('youtube', 'vimeo', or 'file' for a video file you host yourself).
  - `category` must match one of the category ids below.
*/

export const categories = [
  { id: 'immersive-journeys', title: 'Immersive Journeys' },
  { id: 'coach-series', title: 'Coach Series' },
  { id: 'seated', title: 'Seated Movement' },
  { id: 'road', title: 'On the Road' },
  { id: 'mindfulness', title: 'Mindfulness' },
]

export const videos = [
  {
    id: 'midnight-express',
    title: 'The Midnight Express',
    description: 'Wind down with the sounds of years gone by. Authentic Shay steam locomotive recordings, misty mountains, and a quiet invitation to let the train take control. Your mind chooses the destination.',
    category: 'immersive-journeys',
    source: 'file',
    url: '/videos/immersive-journeys/midnight-express.mp4',
    poster: '/videos/immersive-journeys/midnight-express.jpg',
    captions: '/videos/immersive-journeys/midnight-express.vtt',
    duration: '15 minutes',
    access: 'Free sample',
    preload: 'none',
    credits: true,
  },
  {
    id: 'youvani-mat-talks',
    title: "Coach Youvani’s Mat Talks",
    description: 'Reflections from the mat on yoga, mindfulness, and taking the practice into everyday life.',
    category: 'coach-series',
    source: 'file',
    url: '/videos/coach-intros/youvani.mp4',
    poster: '/videos/coach-intros/youvani.jpg',
    orientation: 'portrait',
  },
  {
    id: 'octavia-muscle-in-motion',
    title: "Coach Octavia’s Muscle in Motion",
    description: 'Explore muscle awareness, mobility, balance, and the mechanics of intentional movement.',
    category: 'coach-series',
    source: 'file',
    url: '/videos/coach-intros/octavia.mp4',
    poster: '/videos/coach-intros/octavia.jpg',
    orientation: 'portrait',
  },
  {
    id: 'bethany-ring-talk',
    title: "Coach Bethany’s Ring Talk",
    description: 'Conversations from the ring about discipline, resilience, confidence, and personal growth.',
    category: 'coach-series',
    source: 'file',
    url: '/videos/coach-intros/bethany.mp4',
    poster: '/videos/coach-intros/bethany.jpg',
    orientation: 'portrait',
  },
  {
    id: 'seated-shoulder-mobility',
    title: 'Seated Shoulder Mobility',
    description: 'A 20-minute seated class for your shoulders and upper back.',
    category: 'seated',
    source: 'youtube',
    url: '',
  },
  {
    id: 'road-1',
    title: '',
    description: '',
    category: 'road',
    source: 'youtube',
    url: '',
  },
  {
    id: 'mindfulness-1',
    title: '',
    description: '',
    category: 'mindfulness',
    source: 'youtube',
    url: '',
  },
]

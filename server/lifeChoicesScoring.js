import { lifeChoices } from '../src/data/lifeChoices.js'

// These are reflective, editorial weights, NOT a clinical or validated score.
// The keys are deliberately separate from the browser-side question copy.
const weights = {
  schedule: { delay: 1, adjust: 3, protect: 2, wait: 0 },
  break: { notice: 3, catchup: 1, move: 2, carryon: 0 },
  evening: { next: 0, decompress: 3, unplanned: 1, ritual: 2 },
  setback: { restart: 1, review: 3, continue: 2, abandon: 0 },
}

const themes = {
  schedule: {
    name: 'Making space on busy days',
    experiment: 'Choose one existing cue — arriving home, finishing a task, or the start of a break — and attach a brief, manageable moment for yourself to it.',
  },
  break: {
    name: 'Noticing what you need',
    experiment: 'At your next safe break, pause to notice what you need. You can choose rest, a comfortable change of position, or gentle movement that suits you. Never practice while operating a vehicle.',
  },
  evening: {
    name: 'Creating a transition',
    experiment: 'Before moving into your next responsibility, create a small transition: a quiet pause, a change of clothes, or another simple ritual that helps you leave work behind.',
  },
  setback: {
    name: 'Adjusting instead of starting over',
    experiment: 'The next time a plan changes, name one thing that got in the way and choose a smaller step. You can return without having to start from scratch.',
  },
}

export function evaluateLifeChoices(answers) {
  if (!answers || typeof answers !== 'object' || Array.isArray(answers)) return null
  const ids = lifeChoices.map(question => question.id)
  if (Object.keys(answers).length !== ids.length) return null
  if (!lifeChoices.every(question =>
    Object.hasOwn(answers, question.id) &&
    typeof answers[question.id] === 'string' &&
    question.options.some(option => option.id === answers[question.id]) &&
    Object.hasOwn(weights[question.id], answers[question.id])
  )) return null

  const scored = ids.map(id => ({ id, value: weights[id][answers[id]] }))
  const total = scored.reduce((sum, item) => sum + item.value, 0)
  const strongest = [...scored].sort((a,b) => b.value - a.value)[0]
  // Favor a different area when all values are identical.
  const focus = [...scored].reverse().sort((a,b) => a.value - b.value)[0]

  const profile = total >= 10
    ? { title: 'Adapting with intention', description: 'Your choices suggest that you often make room for yourself and adapt when life changes. Keep the things that feel useful, and let your routine evolve with your needs.' }
    : total >= 6
    ? { title: 'Finding your rhythm', description: 'Your choices suggest you already have some helpful habits, alongside moments when the demands of life take over. One manageable adjustment may be more useful than a complete overhaul.' }
    : { title: 'Making room for small changes', description: 'Your choices suggest that everyday demands often take priority. That is not a failure. Start with one small, realistic moment for yourself, wherever it fits in your life.' }

  return {
    ...profile,
    strength: strongest.value >= 2 ? themes[strongest.id].name : null,
    focus: themes[focus.id].name,
    experiment: themes[focus.id].experiment,
  }
}

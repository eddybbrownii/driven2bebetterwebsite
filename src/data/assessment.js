// Non-clinical self-reflection. No measurements, diagnoses, or medical history.
export const tracks = {
  movement: { title: 'Everyday movement', description: 'Build a more approachable movement practice that fits ordinary life.', actions: ['Choose a comfortable movement option you can repeat: seated, standing with support, or a beginner class.', 'Pick a regular moment in your day for a short movement break.', 'Explore beginner yoga and adapt the practice to your own range of motion.'], tag: 'D2BB Interest: Everyday Movement' },
  road: { title: 'Road-ready wellness', description: 'Make space for movement and recovery around long drives, shifts, or travel.', actions: ['Plan a brief movement break at a safe, parked location.', 'Choose a realistic before- or after-shift routine rather than relying on a perfect schedule.', 'Explore seated and standing options you can take with you.'], tag: 'D2BB Interest: Road-Ready Wellness' },
  reset: { title: 'Mindful reset', description: 'Build in pauses for awareness, rest, and a gentler transition between commitments.', actions: ['Set aside a quiet moment to notice how you feel without trying to change it.', 'Try a comfortable, unforced breathing or mindfulness practice.', 'Explore gentle and restorative yoga at a pace that feels right for you.'], tag: 'D2BB Interest: Mindful Reset' },
  routine: { title: 'Build your foundation', description: 'Start small and build confidence with a routine that can grow with you.', actions: ['Pick one manageable practice instead of changing everything at once.', 'Attach your practice to a cue you already have, such as arriving home or finishing coffee.', 'Notice what made it easier or harder, then adjust before adding more.'], tag: 'D2BB Interest: Build Your Foundation' }
}

export const questions = [
  { id: 'goal', prompt: 'What would you most like to make space for?', note: 'Choose the goal that feels most useful right now.', options: [
    { label: 'Move more comfortably in everyday life', track: 'movement' },
    { label: 'Feel more supported around work, driving, or travel', track: 'road' },
    { label: 'Make more time to slow down and reset', track: 'reset' },
    { label: 'Create a consistent routine I can actually keep', track: 'routine' }
  ], weight: 3 },
  { id: 'day', prompt: 'What does a typical day look like?', options: [
    { label: 'Long stretches sitting, driving, or at a desk', track: 'road' },
    { label: 'Lots of standing, lifting, or physical tasks', track: 'movement' },
    { label: 'A busy or unpredictable mix of responsibilities', track: 'routine' },
    { label: 'I have some flexibility, but little time to switch off', track: 'reset' }
  ] },
  { id: 'experience', prompt: 'Where are you with movement or yoga?', options: [
    { label: 'I am new to it, or returning after a break', track: 'routine' },
    { label: 'I move sometimes and would like more variety', track: 'movement' },
    { label: 'I practice when my shifts or travels allow', track: 'road' },
    { label: 'I practice already and want more space to unwind', track: 'reset' }
  ] },
  { id: 'barrier', prompt: 'What most often gets in the way?', options: [
    { label: 'My work schedule or time on the road', track: 'road' },
    { label: 'Finding movement that feels approachable', track: 'movement' },
    { label: 'Too many demands on my attention', track: 'reset' },
    { label: 'Knowing where to begin or staying consistent', track: 'routine' }
  ] },
  { id: 'time', prompt: 'How much time feels realistic to begin?', note: 'There is no perfect answer; start where you are.', options: [
    { label: 'A brief pause — around 2 minutes', time: '2 minutes' },
    { label: 'Around 5–10 minutes', time: '5–10 minutes' },
    { label: 'Around 15–20 minutes', time: '15–20 minutes' },
    { label: 'It varies — I need flexible options', time: 'a flexible amount of time' }
  ] },
  { id: 'format', prompt: 'What kind of guidance would you prefer?', options: [
    { label: 'Seated or supported movement', track: 'movement' },
    { label: 'Short practices for work breaks and travel', track: 'road' },
    { label: 'Gentle yoga and mindfulness', track: 'reset' },
    { label: 'A simple, step-by-step plan', track: 'routine' }
  ] }
]

export function getResult(answers) {
  const score = Object.fromEntries(Object.keys(tracks).map(key => [key, 0]))
  for (const question of questions) {
    const option = question.options[answers[question.id]]
    if (option?.track) score[option.track] += question.weight || 1
  }
  const preferred = questions[0].options[answers.goal]?.track || 'routine'
  const track = Object.keys(score).sort((a, b) => score[b] - score[a] || (a === preferred ? -1 : b === preferred ? 1 : 0))[0]
  const time = questions.find(q => q.id === 'time').options[answers.time]?.time || 'a flexible amount of time'
  return { track, time, ...tracks[track] }
}

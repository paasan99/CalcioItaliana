/**
 * ADAPTIV LÆRINGSMOTOR
 * ---------------------------------------------------------
 * Enkel spaced-repetition-variant inspirert av SM-2, tilpasset
 * for korte øvingssesjoner. Mål: spillere møter ord de er
 * svake på oftere, og avanserer til vanskeligere ord når de
 * mestrer de enklere.
 */

// Intervaller (i minutter) ordet "sover" før det dukker opp igjen,
// gitt en "ease"-verdi (jo høyere ease, jo lenger pause før repetisjon)
const BASE_INTERVALS_MIN = [1, 10, 60, 360, 1440, 4320, 10080] // 1min -> 1 uke

/**
 * Regner ut ny "ease" og neste repetisjons-tidspunkt for et ord,
 * basert på om spilleren svarte rett eller galt.
 */
export function updateMastery(mastery, wasCorrect, responseTimeMs) {
  const prevEase = mastery?.ease ?? 2.0
  const timesSeen = (mastery?.times_seen ?? 0) + 1
  const timesCorrect = (mastery?.times_correct ?? 0) + (wasCorrect ? 1 : 0)

  let ease = prevEase
  if (wasCorrect) {
    // Rask + riktig = øk ease mer enn sakte + riktig
    const speedBonus = responseTimeMs && responseTimeMs < 3000 ? 0.15 : 0.05
    ease = Math.min(prevEase + speedBonus, 3.0)
  } else {
    ease = Math.max(prevEase - 0.3, 0.5)
  }

  // Finn intervall-indeks basert på ease (høyere ease -> lenger ut i listen)
  const intervalIndex = Math.min(
    Math.floor((ease - 0.5) * 2.4),
    BASE_INTERVALS_MIN.length - 1
  )
  const minutesUntilReview = wasCorrect
    ? BASE_INTERVALS_MIN[Math.max(intervalIndex, 0)]
    : 1 // feil svar -> dukker opp igjen nesten umiddelbart i samme sesjon

  const nextReview = new Date(Date.now() + minutesUntilReview * 60 * 1000)

  return {
    ease,
    times_seen: timesSeen,
    times_correct: timesCorrect,
    next_review: nextReview.toISOString(),
    last_seen: new Date().toISOString(),
  }
}

/**
 * Justerer spillerens overordnede "skill_level" (0.5 - 3.0) etter en
 * fullført sesjon. Brukes til å velge vanskelighetsgrad på nye ord.
 */
export function updateSkillLevel(currentSkill, sessionAccuracy) {
  const skill = currentSkill ?? 1.0
  if (sessionAccuracy >= 0.85) return Math.min(skill + 0.15, 3.0)
  if (sessionAccuracy <= 0.5) return Math.max(skill - 0.15, 0.5)
  return skill // stabil ytelse -> behold nivå
}

/**
 * Velger hvilken vanskelighetsgrad (1, 2 eller 3) som skal vektlegges
 * i neste sesjon, basert på spillerens skill_level.
 */
export function difficultyWeightsForSkill(skill) {
  if (skill < 1.0) return { 1: 0.7, 2: 0.25, 3: 0.05 }
  if (skill < 1.8) return { 1: 0.4, 2: 0.45, 3: 0.15 }
  if (skill < 2.4) return { 1: 0.2, 2: 0.45, 3: 0.35 }
  return { 1: 0.1, 2: 0.3, 3: 0.6 }
}

/**
 * Bygger en øvingskø for en sesjon:
 * 1. Ord som er "forfalt" for repetisjon (next_review <= nå) prioriteres
 * 2. Resten fylles med nye/ukjente ord, vektet etter vanskelighetsgrad
 */
export function buildSessionQueue({ allPhrases, masteryMap, skillLevel, sessionLength = 12 }) {
  const now = Date.now()
  const due = []
  const fresh = []

  for (const phrase of allPhrases) {
    const mastery = masteryMap[phrase.id]
    if (mastery) {
      const dueTime = new Date(mastery.next_review).getTime()
      if (dueTime <= now) due.push(phrase)
    } else {
      fresh.push(phrase)
    }
  }

  // Prioriter forfalte ord (de spilleren har sett før og bør repetere)
  const queue = [...shuffle(due)]

  if (queue.length < sessionLength) {
    const weights = difficultyWeightsForSkill(skillLevel)
    const remaining = sessionLength - queue.length
    const weighted = weightedSample(fresh, weights, remaining)
    queue.push(...weighted)
  }

  return shuffle(queue).slice(0, sessionLength)
}

function weightedSample(phrases, weights, count) {
  const byDifficulty = { 1: [], 2: [], 3: [] }
  for (const p of phrases) {
    const d = p.difficulty in byDifficulty ? p.difficulty : 1
    byDifficulty[d].push(p)
  }
  for (const d of [1, 2, 3]) shuffle(byDifficulty[d])

  const result = []
  let remaining = count
  for (const d of [1, 2, 3]) {
    const take = Math.round(count * weights[d])
    result.push(...byDifficulty[d].slice(0, take))
  }
  remaining = count - result.length
  if (remaining > 0) {
    const leftover = [...byDifficulty[1], ...byDifficulty[2], ...byDifficulty[3]].filter(
      (p) => !result.includes(p)
    )
    result.push(...leftover.slice(0, remaining))
  }
  return result.slice(0, count)
}

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * Genererer 4 svaralternativer for et flervalgs-spørsmål:
 * det riktige ordet + 3 plausible feil fra samme kategori.
 */
export function generateChoices(correctPhrase, allPhrases, direction = 'it-no') {
  const pool = allPhrases.filter(
    (p) => p.id !== correctPhrase.id && p.category_id === correctPhrase.category_id
  )
  const fallbackPool = allPhrases.filter((p) => p.id !== correctPhrase.id)
  const distractorSource = pool.length >= 3 ? pool : fallbackPool

  const distractors = shuffle(distractorSource).slice(0, 3)
  const correctText = direction === 'it-no' ? correctPhrase.norwegian : correctPhrase.italian
  const choices = [
    correctText,
    ...distractors.map((d) => (direction === 'it-no' ? d.norwegian : d.italian)),
  ]
  return shuffle(choices)
}

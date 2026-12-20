import { HIGH_SCORE, ORDINARY_SCORE, PERFECT_SCORE, topicFor, type Topic } from '../data/library'
import type { Anime } from '../data/media'
import { clamp, normal, randomSequence, spiral, TAU } from './math'

export const MAX_MARKERS = 6

export interface Star {
  anime: Anime
  topic: Topic
  x: number
  y: number
  z: number
  size: number
  light: number
  phase: number
  feature: number
}

// Deliberately separate the few guide stars seen in the opening view.
const guides = [
  [154587, 0.255, 0.484, 0.045],
  [21355, -0.361, -0.292, 0.056],
  [5081, -0.345, 0.507, 0.042],
  [116267, 0.60, -0.270, 0.031],
  [150672, 0.139, -0.636, 0.035],
  [10620, -0.697, 0.113, 0.055],
]

export function luminosity(score: number | null) {
  if (score === null) {
    return 0.15
  }
  if (score < HIGH_SCORE) {
    const relative = score / ORDINARY_SCORE
    return 0.205 + 0.12 * relative + 0.12 * relative ** 18
  }
  return 0.68 + 0.32 * (score - HIGH_SCORE) / (PERFECT_SCORE - HIGH_SCORE)
}

export function episodeScale(episodes: number | null) {
  return 0.83 + clamp(Math.log2(1 + (episodes ?? 12)) / 7) * 0.39
}

export function makeStar(anime: Anime): Star {
  const random = randomSequence(Math.imul(anime.id, 2654435761))
  const feature = guides.findIndex(guide => guide[0] === anime.id)
  const radius = 0.096 + random() ** 0.65 * 0.96
  const branch = random()
  const angle = spiral(radius) + Math.PI * Math.floor(random() * 2) +
    (branch < 0.59 ? 0 : branch < 0.83 ? Math.PI / 2 : random() * TAU) +
    normal(random) * (0.48 + 0.09 / radius)
  const height = normal(random) * (0.065 + 0.04 * radius)
  const guide = anime.id === 100049 ? [anime.id, 0, 0, 0] : guides[feature]
  return {
    anime, topic: topicFor(anime),
    x: guide ? guide[1] : Math.cos(angle) * radius,
    y: guide ? guide[2] : Math.sin(angle) * radius,
    z: guide ? guide[3] : height,
    size: episodeScale(anime.episodes),
    light: luminosity(anime.score),
    phase: random() * TAU,
    feature,
  }
}

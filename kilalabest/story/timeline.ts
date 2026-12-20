import { closingStart, turns } from '../drawing/src/timeline'
import { chapters, crossings, entry, waterStart } from '../gardenGoddess/src/story'
import { games } from '../game-hollowWurthering/src/games'
import { END as gameEnd, FACE, LAST_STOP, MAP_START } from '../game-hollowWurthering/src/story'
import { END as fallEnd, track } from '../kilala-fall/src/timeline'
import { liftStart } from '../showreel/src/lake/stones'
import { clamp, mix, smooth } from '../lakeGoddess/src/motion'

// One unit is a viewport of travel. Overlaps are deliberate, including the
// pause on the profile and the extra time to read Rem's dedication.
const eye = 36.8
const map = 41
const book = 49
const contact = 60
export const stops = {
  home: 0, profile: 1.1, bloom: 2.8, landing: 9, garden: 10.8, lake: 21.3, rem: 24.1,
  dive: 25.55, works: 27, floor: 32.8, stars: 35.45, eye, face: mix(eye, map, FACE / MAP_START), games: map,
  waves: 45.3, book, drawings: 51.75, closing: mix(book, contact, closingStart), contact,
}
export const scenes = ['fall', 'garden', 'works', 'stars', 'games', 'book'] as const
export const layers = [...scenes, 'keystone'] as const
export type Scene = typeof layers[number]

export const spans: Record<Scene, [number, number]> = {
  fall: [.68, stops.garden],
  garden: [10.52, 26.7],
  works: [25.66, 35],
  keystone: [stops.rem + .16, 34.12],
  stars: [34.38, stops.eye],
  games: [36.43, stops.book],
  book: [stops.book, stops.contact],
}

const wash = stops.floor + .26
const lift = 33.92
export const lock = { wash, seat: mix(wash, lift, .5), lift }

export function releaseProgress(x: number) {
  // Make room for the gem to enter the socket and light the concentric
  // carvings before the central block can leave the floor.
  return x <= lock.lift
    ? liftStart * between(x, lock.wash, lock.lift)
    : mix(liftStart, 1, between(x, lock.lift, spans.works[1]))
}

// Fit even keyboard steps between the poses where a visitor might pause.
// In particular, land on each cover and on the flat part of each spread.
const openSpreads = turns.map(([, end], i) => {
  const next = turns[i + 1]?.[0] ?? closingStart
  return mix(stops.book, stops.contact, (end + next) / 2)
})
const anchors = [
  stops.home, stops.profile, stops.bloom, stops.landing, stops.garden, stops.lake, stops.rem, stops.dive,
  stops.works, stops.floor, lock.seat, stops.stars, stops.eye, stops.face, stops.games,
  ...games.map((_, i) => mix(stops.games, stops.waves, (i + 1) / games.length)),
  stops.book, stops.drawings, ...openSpreads, stops.closing, stops.contact,
]
const keyStops = anchors.flatMap((to, i) => {
  const from = anchors[i - 1] ?? to
  const steps = openSpreads.includes(to) ? 1 : Math.max(1, Math.round((to - from) / .91))
  return Array.from({ length: steps }, (_, index) => mix(from, to, (index + 1) / steps))
})

export function scrollPosition(offset: number, viewport: number) {
  const x = clamp(offset / viewport, 0, stops.contact)
  return anchors.find(stop => Math.abs(x - stop) * viewport <= .5) ?? x
}

export function keyboardStop(x: number, direction: number) {
  // Native scrolling rounds fractional offsets to the nearest CSS pixel.
  const tolerance = .003
  if (direction > 0) {
    return keyStops.find(stop => stop > x + tolerance) ?? stops.contact
  }
  for (let i = keyStops.length - 1; i >= 0; i--) {
    if (keyStops[i] < x - tolerance) {
      return keyStops[i]
    }
  }
  return stops.home
}

export function between(value: number, a: number, b: number) {
  return clamp((value - a) / (b - a))
}

// Slow down at the catch and again over the shoulder, reserving the last
// part of the approach for the camera to travel past the performer.
export const descent = track(
  [stops.bloom, 0], [6.65, 16.15], [7.4, 19.2], [8.55, 23], [9.5, 26.38], [stops.garden, fallEnd],
)

// Leave a full approach to the rose arch before the first encounter.
const promenade = track(
  [stops.garden, 0], [12.22, entry.crossing], [13.35, chapters[0].at], [14.76, crossings[0]],
  [16.51, .405], [19.14, .618], [stops.lake, waterStart],
)

export function immersionAt(x: number) {
  return smooth(stops.dive - .25, 26.58, x)
}

export function waterCamera(horizon: number, eye: number, dive: number) {
  return { horizon: horizon - .64 * dive, eye: eye * (1 - .93 * dive), travel: 1.85 * dive }
}

export function sample(x: number) {
  const s = stops
  const game = x < s.games
    ? MAP_START * between(x, s.eye, s.games)
    : x < s.waves
      ? mix(MAP_START, LAST_STOP, between(x, s.games, s.waves))
      : mix(LAST_STOP, gameEnd, between(x, s.waves, s.book))
  const garden = x < s.lake
    ? promenade(x)
    : mix(waterStart, 1, between(x, s.lake, s.rem - .46))
  return {
    x, game, garden,
    expand: smooth(1.42, s.bloom, x),
    fall: descent(x),
    follow: between(x, 9.39, 10.55),
    vanish: smooth(s.rem + .12, s.dive - .22, x),
    dive: immersionAt(x),
    impact: between(x, s.dive, s.dive + .81),
    book: between(x, s.book, s.contact),
    ui: smooth(34.82, 35.25, x) * (1 - smooth(s.eye - .78, s.eye - .36, x)),
  }
}
export type Sample = ReturnType<typeof sample>

export function opacity(name: Scene, x: number) {
  const [from, to] = spans[name]
  if (x < from || x > to) {
    return 0
  }
  switch (name) {
    case 'fall': return smooth(from, .86, x)
    case 'garden': return smooth(from, stops.garden, x)
    case 'works': return smooth(from, from + .12, x)
    case 'keystone': return smooth(from, from + .23, x) * (1 - smooth(lock.lift, to, x))
    case 'stars': return smooth(from, spans.works[1], x)
    case 'games': return smooth(from, stops.eye, x)
    case 'book': return 1
  }
}

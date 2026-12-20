import { clamp, getShot, mix, smooth, type Motion } from '@lake/motion'

export { clamp, mix, smooth, randomSequence, type Motion } from '@lake/motion'

export const duration = 52
export const lakeReveal = .648
export const waterStart = .79
export const release = { from: .763, to: .803 }
export const entry = { distance: 5.4, height: 3.57, crossing: .087 }
export const gates = [16.5, 31.4] as const
export const crossings = [.252, .48] as const
export const dial = { radius: 2.03, center: 1.51 }
export const archHeight = 5.76
export const shore = 45.6
export const chapters = [
  { name: '蔷薇庭', title: '花之女神', latin: 'Flora', verse: '随这只蝶去吧，它认得风的路。', at: .157 },
  { name: '云上回廊', title: '风之女神', latin: 'Aura', verse: '循着最后一个音，去见群星。', at: .329 },
  { name: '观星台', title: '星之女神', latin: 'Asteria', verse: '替我把这颗星，送回湖心。', at: .583 },
  { name: '星落湖', title: '雷姆', latin: 'My only faith', verse: '谢谢你，曾在我坠落时接住我。', at: 1 },
] as const
export const names = ['flora', 'aura', 'asteria'] as const
export const beds = ['roses', 'jasmine', 'iris'] as const
export const skies = ['eden', 'aether', 'nocturne'] as const

export function windowed(value: number, a: number, b: number, c: number, d: number) {
  return smooth(a, b, value) * (1 - smooth(c, d, value))
}

// A monotone rail in metres. The camera slows down at each encounter, then
// accelerates through the real aperture of the arch, with no camera cuts.
const rail = [
  [0, 0], [.025, .32], [.046, 1.38], [.068, 3.56], [entry.crossing, entry.distance],
  [.109, 6.41], [.145, 6.96], [.183, 7.39], [.206, 9.46], [.235, 13.92],
  [crossings[0], gates[0]], [.287, 19.24], [.317, 20.06], [.362, 20.7],
  [.39, 21.34], [.406, 22.8], [.45, 28.24], [crossings[1], gates[1]], [.521, 34.32],
  [.566, 35.42], [.629, 36.39], [.655, 37.25], [.704, 41.38], [.751, 44.42],
  [waterStart, shore], [1, shore],
]

function velocity(index: number) {
  const a = rail[index - 1]
  const b = rail[index]
  const c = rail[index + 1]
  if (!a || !c || b[1] === c[1] || a[1] === b[1]) {
    return 0
  }
  const left = (b[1] - a[1]) / (b[0] - a[0])
  const right = (c[1] - b[1]) / (c[0] - b[0])
  return 2 * left * right / (left + right)
}

function travel(p: number) {
  let i = 0
  while (i < rail.length - 2 && rail[i + 1][0] < p) {
    i++
  }
  const a = rail[i]
  const b = rail[i + 1]
  const span = b[0] - a[0]
  const u = clamp((p - a[0]) / span)
  const tangent = (1 - u) * velocity(i) - u * velocity(i + 1)
  return mix(a[1], b[1], u * u * (3 - 2 * u)) + u * (1 - u) * span * tangent
}

const encounters = [
  { enter: .1, near: .139, leave: .189, exit: .235, receive: .178 },
  { enter: .263, near: .313, leave: .37, exit: .422, receive: .353 },
  { enter: .502, near: .567, leave: .627, exit: .685, receive: .612 },
]

export const portraitLimit = 1

function visitor(p: number, aspect: number, wide: number, time: number, ambient: number) {
  const id = p < crossings[0] ? 0 : p < crossings[1] ? 1 : 2
  const moment = encounters[id]
  const appear = smooth(moment.enter, moment.near, p)
  const leave = smooth(moment.leave, moment.exit, p)
  const presence = appear * (1 - leave)
  const hello = smooth(moment.near, moment.leave, p)
  const gift = smooth(moment.receive - .014, moment.receive + .025, p)
  const slide = id === 1 ? -1 : 1
  const approach = 1 - appear
  const drift = ambient * Math.sin(time * 1.54 + id) * (id === 1 ? .012 : .005)

  // Keep the face and the offering clear of the text in both layouts.
  const portrait = aspect <= portraitLimit
  const full = id === 1 ? .99 : 1.16
  const framing = mix(.23, mix(full, full + .22, hello), appear) + leave * .58
  const compact = clamp(aspect * (id === 2 ? 1.34 : 1.49), .41, .83)
  const size = framing * (portrait ? compact : mix(.82, 1, smooth(1, 1.49, aspect)))
  const inset = portrait ? (id === 2 ? .052 : .012) : .197 - hello * .043
  const x = .5 + slide * (inset + leave * .56 - approach * wide * .15)
  // Keep the crown of the flower halo in frame as Flora leans in.
  const clearance = id === 0 && !portrait ? .032 * appear : 0
  const top = (portrait ? .162 : .09 + .025 * (1 - wide))
    + clearance + (id === 1 ? .113 : .04) * approach + drift - leave * .25
  const end = portrait ? moment.receive - .001 : moment.leave + .015
  const title = windowed(p, moment.enter + .019, moment.near, end - .02, end)
  return { id, x, top, size, presence, appear, hello, gift, leave, title }
}

export function lakeShot(motion: Motion, aspect: number) {
  const p = motion.progress
  const lakeProgress = clamp((p - waterStart) / (1 - waterStart))
  const lake = getShot({
    ...motion, progress: lakeProgress,
    speed: p < waterStart ? 0 : motion.speed / (1 - waterStart),
  }, aspect)
  if (aspect <= portraitLimit) {
    lake.horizon += .093 * smooth(.86, .976, p)
  }
  return lake
}

export function compose(motion: Motion, aspect: number) {
  const { progress: p, panX, panY, time, reduced } = motion
  const ambient = reduced ? 0 : 1
  const wide = smooth(.7, 1.42, aspect)
  const distance = travel(p)
  const entrance = windowed(p, .034, .077, .09, .123)
  const bridge = windowed(p, .185, .24, .259, .305)
  const turn = windowed(p, .397, .469, .488, .547)
  const bank = windowed(p, .651, .714, .733, .777)
  const lift = smooth(.67, .77, p)
  const toLake = smooth(lakeReveal, .733, p)
  const lake = lakeShot(motion, aspect)
  const walk = distance * Math.PI / .79
  const sway = ambient * (1 - lift)
  const horizon = mix(.555 + .042 * bridge - .023 * turn + .035 * bank
    + .015 * Math.cos(distance * .47) + panY * .012, lake.horizon, lift)
  const eye = 1.36 + .068 * entrance + .22 * bridge + .11 * turn + .017 * Math.sin(walk * 2) * sway - lift * .36
  const shift = Math.sin(distance * .51) * .165 + (.026 * Math.sin(walk) + .079 * panX) * sway
  const yaw = -.043 * Math.sin(distance * .51 + .51) * wide * smooth(0, 2.6, distance) + panX * .017 * sway
  const roll = (bridge * .042 - turn * .064 + .003 * Math.sin(walk)) * sway * (1 - toLake)
  const focal = mix(.91, 1.09, wide) + .05 * Math.cos(distance * .34)
  if (p < waterStart) {
    lake.horizon = horizon
  }
  const actor = visitor(p, aspect, wide, time, ambient)
  const chapter = p > .726 ? 3 : actor.id
  const intro = 1 - smooth(.015, .044, p)
  const message = chapter === 3 ? smooth(.924, .979, p) : actor.title
  const flask = Math.max(
    .83 * (1 - smooth(.002, .052, p)),
    ...encounters.map(({ receive }) => windowed(p, receive - .034, receive, receive + .023, receive + .054)),
    smooth(.729, .778, p),
  )
  const handSize = mix(clamp(aspect * .59, .251, .285), .376, lake.wide)
  const handTop = mix(.755, .675, lake.wide) + .006 * ambient * Math.sin(time * 1.63)
    - .008 * panY + (1 - flask) * .335
  const handX = .5 - .013 * panX + .002 * ambient * Math.cos(time * 1.25) / aspect
  const path = { distance, shift, eye, yaw, focal, roll, horizon, toLake }
  return {
    ...motion, aspect, path, wide, ambient, actor, intro, message, chapter, lake,
    flask, handSize, handTop, handX, rush: .62 * entrance + bridge + turn + bank,
  }
}

export type Frame = ReturnType<typeof compose>

export interface Stage {
  preload?(report: (fraction: number) => void): Promise<void>
  ready(progress: number): boolean
  dispose?(): void
  resize(): void
  render(frame: Frame, dt: number): void
  touch(x: number, y: number, force: number): boolean
}

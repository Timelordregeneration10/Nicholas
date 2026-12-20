import { games } from './games'
import { clamp, curve, ease, mix, range } from './math'

export const FACE = 3.02
export const MAP_START = 5.9
export const STOP_SPAN = 0.78
export const LAST_STOP = MAP_START + games.length * STOP_SPAN
export const IGNITION = LAST_STOP + 1.25
export const SOURCE_END = 46
export const WHITE_FRAME = 58
export const FRAME_SPAN = 0.089
export const END = IGNITION + WHITE_FRAME * FRAME_SPAN

export const chapters = [
  { name: '星海', at: 0 },
  { name: '遗忘十字路', at: 3.85 },
  { name: '游戏图鉴', at: MAP_START },
  { name: '鸣潮', at: LAST_STOP },
]

const stops = [
  0, 1.25, 1.92, 2.6, 3.18, 3.85, 4.37, 4.89,
  ...Array.from({ length: games.length + 1 }, (_, i) => MAP_START + i * STOP_SPAN),
  LAST_STOP + 0.58,
  ...Array.from({ length: WHITE_FRAME + 1 }, (_, i) => IGNITION + i * FRAME_SPAN),
]

// scrollTo is rounded to a device pixel. Restore exact poses at that resolution
// without snapping intermediate scroll positions or changing the user's velocity.
export function timeAt(offset: number, length: number) {
  if (length <= 0) {
    return 0
  }
  const time = clamp(offset / length) * END
  const tolerance = END / length
  return stops.find(stop => Math.abs(stop - time) <= tolerance) ?? time
}

export function stepFrom(time: number, direction: -1 | 1) {
  if (direction > 0) {
    return stops.find(stop => stop > time) ?? END
  }
  for (let i = stops.length - 1; i >= 0; i--) {
    if (stops[i] < time) {
      return stops[i]
    }
  }
  return 0
}

export function storyAt(time: number) {
  const t = clamp(time, 0, END)
  const index = clamp((t - MAP_START) / STOP_SPAN, 0, games.length)
  const offset = index % 1
  const slide = t >= LAST_STOP ? games.length : Math.floor(index) + mix(offset, ease(0, 1, offset), 0.43)
  const opening = ease(4.92, MAP_START, t)
  const zoom = ease(LAST_STOP, IGNITION, t)
  const raw = (t - IGNITION) / FRAME_SPAN
  const nearest = Math.round(raw)
  const frame = t >= IGNITION
    ? clamp(Math.abs(raw - nearest) < 1e-8 ? nearest : raw, 0, WHITE_FRAME)
    : mix(-18, -12, range(LAST_STOP - STOP_SPAN * 2.5, LAST_STOP, t)) +
      12 * range(LAST_STOP, IGNITION, t)
  return { t, slide, opening, zoom, frame }
}

export type Story = ReturnType<typeof storyAt>

// Units match a 300 x 340 tracing of the supplied side-on pose. Y increases down.
export const FLOOR = 322
export const NECK = { x: 164, y: 220 }

export function poseAt(t: number) {
  const turn = ease(FACE, 3.85, t)
  const nod = curve(t, [[3.95, 0], [4.16, 0.18], [4.36, 1], [4.57, 0.95], [4.78, 1]])
  const reach = ease(4.04, 4.41, t)
  const unfurl = ease(4.38, 4.75, t)
  const lift = ease(4.53, 4.86, t)
  const angle = 0.205 * nod
  const x = NECK.x - nod * 7 - 3 * Math.sin(nod * Math.PI)
  const y = NECK.y + nod * 8
  const eyeX = mix(27, -10.5, turn) + nod * 3.5
  const eyeY = mix(36, 32, turn) - nod * 6
  return { turn, nod, reach, unfurl, lift, angle, x, y, eyeX, eyeY }
}

export type Pose = ReturnType<typeof poseAt>

export function framing(t: number, aspect: number) {
  const initial = Math.min(16 / aspect, 21)
  const height = Math.exp(curve(t, [
    [0, Math.log(initial)],
    [0.54, Math.log(initial * 1.26)],
    [1.15, Math.log(initial * 2.23)],
    [1.58, Math.log(Math.max(37, 49 / aspect))],
    [2.05, Math.log(Math.max(70, 95 / aspect))],
    [2.52, Math.log(Math.max(130, 131 / aspect))],
    [3.1, Math.log(Math.max(268, 155 / aspect))],
    [3.87, Math.log(Math.max(478, 181 / aspect))],
    [4.91, Math.log(Math.max(540, 204 / aspect))],
    [5.94, Math.log(Math.max(658, 230 / aspect))],
  ]))
  const x = 191 - 27 * ease(1.26, 2.27, t) + 12 * ease(3.18, 4.8, t)
  const y = curve(t, [[0, 184], [1.5, 184], [2.4, 175], [3, 154], [3.87, 183], [5, 179], [6, 150]])
  return { height, x, y, initial }
}

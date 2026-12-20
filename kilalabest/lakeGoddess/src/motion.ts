export const clamp = (x: number, min = 0, max = 1) => Math.max(min, Math.min(max, x))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t

export function smooth(from: number, to: number, x: number) {
  const t = clamp((x - from) / (to - from))
  return t * t * (3 - 2 * t)
}

// Normalized measurements from the 79-frame reference. Keeping the waterline
// separate from the horizon lets the camera tilt up while the subject rises.
// Frame, horizon, contact with water, full height, height above water, wing pitch.
const keys = [
  [0, 0.267, 0.344, 0.168, -0.17, -1],
  [5, 0.324, 0.393, 0.172, -0.05, -1],
  [9, 0.371, 0.437, 0.181, 0.195, -1],
  [12, 0.4, 0.463, 0.191, 0.29, -1],
  [16, 0.432, 0.493, 0.207, 0.43, -1],
  [20, 0.456, 0.52, 0.224, 0.54, -0.99],
  [23, 0.47, 0.539, 0.24, 0.625, -0.92],
  [26, 0.48, 0.55, 0.256, 0.68, -0.68],
  [29, 0.488, 0.56, 0.273, 0.71, -0.06],
  [33, 0.502, 0.577, 0.292, 0.77, 0.47],
  [38, 0.517, 0.6, 0.317, 0.83, 0.85],
  [43, 0.533, 0.621, 0.34, 0.875, 1],
  [46, 0.542, 0.632, 0.358, 0.89, 0.89],
  [49, 0.552, 0.649, 0.38, 0.92, 0.46],
  [53, 0.563, 0.672, 0.414, 0.982, -0.52],
  [56, 0.57, 0.69, 0.449, 1, -0.96],
  [58, 0.575, 0.7, 0.468, 1, -1],
  [62, 0.58, 0.715, 0.5, 1, -0.6],
  [66, 0.588, 0.736, 0.536, 1, 0.145],
  [70, 0.596, 0.756, 0.573, 1, 0.66],
  [74, 0.6, 0.776, 0.608, 1.004, 0.94],
  [78, 0.603, 0.797, 0.638, 1.018, 1],
]

export const lastFrame = keys[keys.length - 1][0]
export const focalLength = 1.28

// Shape-preserving Hermite interpolation. Never dip a planted foot below
// the surface between equal keys, even when the scroll direction reverses.
function slope(index: number, axis: number) {
  const here = keys[index]
  const left = keys[index - 1]
  const right = keys[index + 1]
  const before = left && (here[axis] - left[axis]) / (here[0] - left[0])
  const after = right && (right[axis] - here[axis]) / (right[0] - here[0])
  if (!left) return after
  if (!right) return before
  return before * after <= 0 ? 0 : (2 * before * after) / (before + after)
}

function interpolate(frame: number) {
  let i = 0
  while (i < keys.length - 2 && frame > keys[i + 1][0]) {
    i++
  }
  const a = keys[i]
  const b = keys[i + 1]
  const span = b[0] - a[0]
  const t = clamp((frame - a[0]) / span)
  const basis = t * (1 - t) * span
  return (axis: number) => {
    const tangent = (1 - t) * slope(i, axis) - t * slope(i + 1, axis)
    return mix(a[axis], b[axis], t * t * (3 - 2 * t)) + basis * tangent
  }
}

export interface Motion {
  progress: number
  time: number
  speed: number
  panX: number
  panY: number
  reduced: boolean
}

export function getShot(motion: Motion, aspect: number) {
  const { progress, time, panX, panY, reduced } = motion
  const frame = progress * lastFrame
  const key = interpolate(frame)
  const wide = smooth(0.58, 1.63, aspect)
  const tilt = wide * (1 - smooth(0, 35, frame))
  const ambient = reduced ? 0 : 1
  const horizon = key(1) + tilt * 0.108 + panY * 0.006
  const gap = key(2) - key(1) + tilt * 0.019
  const size = key(3) * (1 + wide * (0.235 - smooth(38, 78, frame) * 0.241))
  const eye = gap / size
  const distance = focalLength / size
  const sway = Math.sin(time * 1.88 + frame * 0.075) * ambient
  const rise = key(4) + smooth(74, 78, frame) * sway * 0.008
  const open = smooth(17, 31, frame)
  const lift = key(5) + open * sway * 0.067
  const stride = smooth(42, 58, frame) * 0.8 + smooth(63, 77, frame) * 0.2
  const train = smooth(57, 73, frame)
  const splash = smooth(4, 12, frame) * (1 - smooth(24, 41, frame))
  const wingSpan = 1.72 - 0.34 * smooth(0.1, 1, lift) - 0.17 * smooth(0.1, 1, -lift)
  const reach = Math.min(1.04, aspect / (size * wingSpan))

  return {
    ...motion, vanish: 0, impact: 0, aspect, frame, wide, ambient, horizon, eye, gap, distance, size,
    rise, open, lift, stride, train, splash, reach,
    x: panX * 0.021,
    travel: 0.52 * progress + 0.95 * progress * progress,
  }
}

export type Shot = ReturnType<typeof getShot>

export function randomSequence(seed: number) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

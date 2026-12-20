export const TAU = 2 * Math.PI
export const DISK_WIDTH = 2.8

export function clamp(value: number, low = 0, high = 1) {
  return Math.max(low, Math.min(high, value))
}

export function smooth(low: number, high: number, value: number) {
  const t = clamp((value - low) / (high - low))
  return t * t * (3 - 2 * t)
}

export function mix(a: number, b: number, fraction: number) {
  return a + (b - a) * fraction
}

export function randomSequence(seed: number) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0
    return state / 4294967296
  }
}

export function normal(random: () => number) {
  return random() + random() + random() + random() - 2
}

// A softened logarithmic spiral shared by the dust, filaments and stars.
export function spiral(r: number) {
  return 0.24 + 3.55 * Math.log((r + 0.115) / 1.115)
}

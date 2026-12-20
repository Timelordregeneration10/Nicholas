export function clamp(value: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, value))
}

export function mix(a: number, b: number, t: number) {
  return a + (b - a) * t
}

export function ramp(value: number, from: number, to: number) {
  const x = clamp((value - from) / (to - from))
  return x * x * (3 - 2 * x)
}

export function random(seed: number) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) | 0
    return (seed >>> 0) / 4294967296
  }
}

export function damp(value: number, goal: number, rate: number, dt: number) {
  return mix(value, goal, 1 - Math.exp(-dt * rate))
}

export interface Point {
  x: number
  y: number
}

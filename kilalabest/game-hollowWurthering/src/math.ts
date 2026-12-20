export function clamp(value: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, value))
}

export function mix(start: number, end: number, ratio: number) {
  return start + (end - start) * ratio
}

export function range(start: number, end: number, value: number) {
  return clamp((value - start) / (end - start))
}

export function ease(start: number, end: number, value: number) {
  const ratio = range(start, end, value)
  return ratio * ratio * (3 - 2 * ratio)
}

/** Hermite interpolation with a monotone tangent, so stops cannot overshoot. */
export function curve(time: number, keys: readonly (readonly [number, number])[]) {
  if (time <= keys[0][0]) {
    return keys[0][1]
  }
  function slope(i: number) {
    return (keys[i + 1][1] - keys[i][1]) / (keys[i + 1][0] - keys[i][0])
  }
  function tangent(i: number) {
    if (i === 0 || i === keys.length - 1) {
      return 0
    }
    const a = slope(i - 1)
    const b = slope(i)
    return a * b > 0 ? (2 * a * b) / (a + b) : 0
  }

  for (let i = 0; i < keys.length - 1; i++) {
    const [x, y] = keys[i]
    const [next, end] = keys[i + 1]
    if (time <= next) {
      const span = next - x
      const t = (time - x) / span
      const d = mix(tangent(i), -tangent(i + 1), t)
      return mix(y, end, t * t * (3 - 2 * t)) + span * d * t * (1 - t)
    }
  }
  return keys[keys.length - 1][1]
}

export function seeded(seed: number) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0
    return state / 4294967296
  }
}

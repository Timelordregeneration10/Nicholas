import { clamp, mix, smooth } from '@lake/motion'

export { clamp, mix, randomSequence, smooth } from '@lake/motion'

export const CLOUDS = 4.4
export const ORRERY = 8.2
export const CORRIDOR = 16.8
export const THRESHOLD = 20.55
export const LAND = 23
export const END = 28
export const portraitLimit = 29 / 25

export function titles(t: number) {
  return { intro: 1 - smooth(.14, 1.13, t), end: smooth(25.43, 26.97, t) }
}

export const chapters = [
  { name: '星空', time: 0 },
  { name: '云海', time: CLOUDS + 1.2 },
  { name: '星轨', time: ORRERY + 2.6 },
  { name: '花门', time: CORRIDOR + 2.5 },
  { name: '蔷薇庭', time: END },
] as const

export function windowed(t: number, from: number, on: number, off: number, to: number) {
  return smooth(from, on, t) * (1 - smooth(off, to, t))
}

type Key = [number, number]

// Shape-preserving cubic Hermite interpolation. Zero the tangent at a reversal
// and weight it by the unequal shot lengths on either side of the key.
export function track(...keys: Key[]) {
  const spans = keys.slice(1).map(([t], i) => t - keys[i][0])
  const slopes = spans.map((dt, i) => (keys[i + 1][1] - keys[i][1]) / dt)
  const tangent = keys.map((_, i) => {
    const left = slopes[i - 1]
    const right = slopes[i]
    if (!(left * right > 0)) {
      return 0
    }
    const a = 2 * spans[i] + spans[i - 1]
    const b = 2 * spans[i - 1] + spans[i]
    return (a + b) / (a / left + b / right)
  })
  return (t: number) => {
    let i = 0
    while (i < spans.length - 1 && t > keys[i + 1][0]) {
      i++
    }
    const [start, a] = keys[i]
    const u = clamp((t - start) / spans[i])
    const slope = (1 - u) * tangent[i] - u * tangent[i + 1]
    return mix(a, keys[i + 1][1], u * u * (3 - 2 * u)) + spans[i] * u * (1 - u) * slope
  }
}

export class Playhead {
  private at = 0
  private travel = 0
  private boost = 0
  private heading = 1

  get time() { return this.at }
  get direction() { return this.travel }
  get playing() { return this.travel !== 0 }

  seek(time: number) {
    this.at = clamp(time, 0, END)
    this.travel = 0
    this.boost = 0
  }

  play(direction = 1, boost = 0) {
    const sign = Math.sign(direction)
    if (!sign || (sign < 0 && this.at === 0) || (sign > 0 && this.at === END)) {
      this.seek(this.at)
      return
    }
    if (sign !== this.travel) {
      this.boost = 0
    }
    this.heading = this.travel = sign
    this.boost = clamp(this.boost + boost, 0, 3.8)
  }

  toggle() {
    if (this.playing) {
      this.seek(this.at)
    } else {
      if (this.at === END) {
        this.seek(0)
      }
      this.play(this.at === 0 ? 1 : this.heading)
    }
  }

  advance(dt: number) {
    if (!this.playing || dt <= 0) {
      return
    }
    const friction = 3.1
    const loss = Math.exp(-friction * dt)
    this.at += this.travel * (dt + this.boost * (1 - loss) / friction)
    this.boost *= loss
    if (this.at <= 0 || this.at >= END) {
      this.seek(this.at)
    }
  }
}

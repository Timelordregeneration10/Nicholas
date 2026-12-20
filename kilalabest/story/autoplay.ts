import { clamp } from '../lakeGoddess/src/motion'
import { lock, stops } from './timeline'

// The landing includes the bend of both knees and their recovery. At the
// book stop the camera has pulled back but no leaf has started to turn.
export const fallSequence = { start: stops.bloom, end: stops.landing, seconds: 16.5 } as const
export const sequences = [
  fallSequence,
  { start: lock.seat, end: stops.stars, seconds: 2.65 },
  { start: stops.stars, end: stops.face, seconds: 3.6 },
  { start: stops.waves, end: stops.drawings, seconds: 7.4 },
  { start: stops.closing, end: stops.contact, seconds: 5.8 },
] as const
const backwards = [...sequences].reverse()

type Sequence = typeof sequences[number]
type Playback = {
  sequence: Sequence
  direction: number
  input: number
  elapsed: number
  firstGesture: boolean
}

const leadIn = .18
const response = 11
const maxInput = 1.6

export class Autoplay {
  private run?: Playback
  private held?: { position: number; direction: number }

  get playing() {
    return !!this.run
  }

  cancel() {
    this.run = undefined
    this.held = undefined
  }

  // The two shots either side of the galaxy share a frame. Only a new
  // gesture can leave it, and the gesture chooses which shot to play.
  arrive(position: number, direction: number) {
    if (direction !== 0 && position !== stops.stars && sequences.some(({ start, end }) =>
      position === (direction > 0 ? start : end))) {
      this.input(position, direction, true)
    }
  }

  // Deltas are in viewport heights. Arm playback on the crossing itself.
  // Return the near edge so the camera can finish its approach first.
  input(position: number, delta: number, fresh: boolean) {
    const direction = Math.sign(delta)
    if (direction === 0) {
      return
    }
    if (!fresh && this.held?.position === position && this.held.direction === direction) {
      return position
    }
    this.held = undefined
    if (!this.run) {
      const route = direction > 0 ? sequences : backwards
      const target = position + delta
      const sequence = route.find(({ start, end }) => direction > 0
        ? position < end && target >= start
        : position > start && target <= end)
      if (!sequence) {
        return
      }
      const entry = clamp(position, sequence.start, sequence.end)
      this.run = { sequence, direction, input: 0, elapsed: 0, firstGesture: true }
      return entry
    }
    const run = this.run
    if (run.firstGesture && run.elapsed < leadIn && !fresh && direction === run.direction) {
      return position
    }
    run.firstGesture = false
    if (direction !== run.direction) {
      // Release the old impulse instantly, even during a fast trackpad fling.
      run.input = 0
      run.direction = direction
      run.elapsed = 0
    }
    run.input = Math.min(maxInput, run.input + Math.abs(delta))
    return position
  }

  advance(position: number, dt: number) {
    if (!this.run) {
      return position
    }
    const run = this.run
    const { sequence, direction } = run
    const edge = direction > 0 ? sequence.end : sequence.start
    const distance = Math.abs(edge - position)
    const speed = (sequence.end - sequence.start) / sequence.seconds
    run.elapsed += dt
    const start = clamp(run.elapsed / leadIn)
    const brake = Math.min(1, Math.sqrt(distance / (.24 * speed)))
    const manual = Math.min(4.5 * dt, run.input * (1 - Math.exp(-response * dt)))
    run.input -= manual
    const step = manual + dt * speed * start * brake
    if (step >= distance) {
      this.run = undefined
      this.held = { position: edge, direction }
      return edge
    }
    return position + direction * step
  }
}

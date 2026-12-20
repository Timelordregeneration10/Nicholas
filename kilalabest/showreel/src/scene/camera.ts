import { clamp, mix, ramp } from '../math'
import type { Journey } from '../motion'

export const fieldOfView = 47.5
export const eyeDistance = 0.5 / Math.tan(fieldOfView * Math.PI / 360)
export const span = 4.7
export const centreZ = 6.5
export const pitchPerWork = 2
const columnDistance = 10
const lastHeight = 9.45

// Shared by the framing calculation, the model and the keyboard stop.
export const mooring = {
  sink: .468,
  offset: -.106,
  rotation: [.034, -.29, -.071, 'YXZ'],
} as const

export function anchorZoom(aspect: number, presence: number) {
  return mix(1, clamp(aspect / .711, .42, 1), presence)
}

// Ease onto a bounded angular velocity, so the second half of the dive
// can cover a steeper turn without snapping the horizon out of frame.
function pitchToBed(sink: number) {
  const t = clamp((sink - .486) / (.952 - .486))
  const ease = .18
  const speed = 1 / (1 - ease)
  if (t < ease) {
    return speed * t * t / (2 * ease)
  }
  if (t > 1 - ease) {
    return 1 - speed * (1 - t) ** 2 / (2 * ease)
  }
  return speed * (t - ease / 2)
}

// The world is Y-up. The buried relief lies in the XZ plane, in front of
// the anchor. Look along -Z through the gallery and straight down at rest.
export function diveCamera(journey: Journey) {
  const { last, position, sink } = journey
  const floorY = -lastHeight - last * pitchPerWork
  const columnY = -Math.min(position, last) * pitchPerWork
  // Follow the chain down to its shackle, linger on the full silhouette,
  // then pitch past the crown to the buried relief in front of it.
  const anchor = ramp(sink, .07, .394) * (1 - ramp(sink, .56, .88))
  const approach = .38 * ramp(sink, 0, .62) + .62 * ramp(sink, .48, .952)
  const tilt = .302 * ramp(sink, .025, .481) + .698 * pitchToBed(sink)
  const arc = Math.sin(approach * Math.PI)
  const height = mix(columnY - floorY, span * eyeDistance, approach)
  return {
    x: arc * 0.59,
    y: floorY + height,
    z: mix(columnDistance, centreZ, approach),
    pitch: -tilt * Math.PI / 2,
    yaw: arc * 0.057,
    roll: -0.019 * arc,
    floorY,
    columnY,
    height,
    anchor,
  }
}

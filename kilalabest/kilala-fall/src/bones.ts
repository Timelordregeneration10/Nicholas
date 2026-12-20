import type { gesture } from './choreography'
import type { Shot } from './shot'
import { mix, smooth } from './timeline'

export const waist = .92
const hemCount = 12

type Gesture = ReturnType<typeof gesture>
type Rotate = (name: string, x: number, y: number, z: number) => void

// Angles are relative to the rest pose, in world-aligned axes. Both the
// Blender bake and the interactive rig go through these same channels.
export function upperBody(s: Shot, g: Gesture, rotate: Rotate, tracing = false) {
  rotate('Spine', g.chest * .59, g.yaw * .6, g.roll)
  rotate('Chest', g.chest * .41, g.yaw * .4, 0)
  for (const [i, suffix] of ['R', 'L'].entries()) {
    const side = i ? 1 : -1
    const palmUp = i ? 0 : g.catchLight
    const relax = i ? g.relax : 0
    const reach = i ? 0 : s.reach
    const [pitch, yaw, spread] = g.arms[i]
    // The clavicle lifts the shoulder as the arm rises. Subtract its
    // contribution from the arm to keep the intended direction of reach.
    const raise = spread + g.wave * side * 1.52
    const lift = side * 28 * smooth(25, 147, Math.abs(raise))
    const swing = raise - lift
    rotate('Clavicle' + suffix, 0, 0, lift)
    rotate('Deltoid' + suffix, (pitch + g.wave) * .5, yaw * .5, swing * .5)
    rotate('Arm' + suffix, pitch + g.wave, yaw, swing)
    // Supinate the forearm before opening the hand for the butterfly.
    rotate('Elbow' + suffix, g.elbows[i], -59 * palmUp + side * 9 * s.updraft, side * 4 - 6 * palmUp)
    const twist = side * (44 - 21 * s.updraft) + 29 * palmUp - 20 * reach - 8 * relax
    const trail = side * (15 * s.updraft - 9) - 22 * palmUp - 18 * reach
    rotate('Hand' + suffix, mix(9 + 6 * g.wave, 1.5 * g.wave, palmUp), twist, trail)
    rotate('Thumb' + suffix, -6 + 7 * palmUp, -10 * palmUp, -side * 4)
    // The light trails resample the middle fingertip many times per frame.
    // Only its two finger joints are needed for those historical poses.
    for (let k = 0; k < 4; k++) {
      if (tracing && k !== 1) {
        continue
      }
      const curl = 3 + k * 3.5 + 23 * g.flex + 3 * Math.sin(s.clock * 2 + k * .56)
      const open = (k - 1.5) * (2.8 - .75 * palmUp - 2.2 * relax - 1.2 * s.updraft)
      const tip = 2 + 2 * k + 24 * g.flex + (5 + 2 * k) * relax
      rotate(`Finger${k}${suffix}`, open, 0, -side * mix(curl, .6 + 1.5 * k, palmUp))
      rotate(`Tip${k}${suffix}`, 0, 0, -side * mix(tip, 2 + 2.8 * k, palmUp))
    }
  }
}

export function followThrough(s: Shot, g: Gesture, rotate: Rotate) {
  const { clock, rush } = s
  const { wave, wind } = g
  rotate('Neck', g.head[0] * .34, g.head[1] * .27, 0)
  rotate('Head', g.head[0] * .66, g.head[1] * .73, g.head[2])
  rotate('Crown', -13 * wind, 0, wind * Math.sin(clock * 6.74) * 22)
  rotate('Fringe', -wind * (2 + 3 * Math.sin(clock * 5.19)), wave * 2, 3 * wave * wind)
  rotate('Nape', wind * (7 + 5 * Math.sin(clock * 5.7)), 3 * wave, wave * 3)

  for (const [i, suffix] of ['R', 'L'].entries()) {
    const side = i ? 1 : -1
    const ripple = Math.sin(clock * 5.78 + i * 1.63)
    const leg = g.legs[i]
    rotate('Lock' + suffix, 4 * wind * ripple, side * wind * (4 + 3 * ripple), side * wind * (5 + 4 * ripple))
    rotate('Tuft' + suffix, 0, 3 * wave, side * wind * (4 * ripple - 3))
    const phase = smooth(.11 + i * .28, .51 + i * .28, s.follow)
    const step = Math.sin(Math.PI * phase)
    rotate('Thigh' + suffix, leg.hip - 20 * step, -side * 12 * step, leg.spread)
    rotate('Knee' + suffix, leg.knee + 36 * step, 0, 0)
    rotate('Foot' + suffix, leg.ankle - 8 * step, 0, 0)
  }

  // Adjacent panels share a weighted edge. Carry the front folds forward
  // with the bent thigh while the remaining panels billow independently.
  for (let i = 0; i < hemCount; i++) {
    const a = i * Math.PI * 2 / hemCount
    const side = Math.sin(a)
    const front = Math.cos(a)
    const leg = mix(g.legs[0].hip, g.legs[1].hip, smooth(-.32, .32, side))
    const flutter = wind * (7.5 + 4 * Math.sin(3 * a + clock * 6.3) + 3 * Math.cos(2 * a - clock * 3.1))
    const push = leg * smooth(-.27, .64, front * (leg < 0 ? 1 : -1))
    rotate('Hem' + i, push - front * flutter, 1.8 * wave, side * (flutter + rush * 4))
  }
}

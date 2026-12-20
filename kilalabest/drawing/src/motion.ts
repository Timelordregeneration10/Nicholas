import { Vector3, type Group } from 'three'
import { smooth, type Shot } from './timeline'

const blinkTimes = [2.6, 7.4, 11.2, 11.56, 16.8]

export function ambience(seconds: number) {
  const phase = seconds % 19
  let blink = 0
  for (const start of blinkTimes) {
    const age = phase - start
    if (age >= 0 && age < .22) {
      blink = smooth(0, .075, age) * (1 - smooth(.093, .22, age))
      break
    }
  }
  const breath = Math.sin(1.52 * seconds + .16 * Math.sin(.8 * seconds))
  const breeze = .65 * Math.sin(2.3 * seconds) + .35 * Math.sin(3.91 * seconds)
  const sway = Math.sin(.93 * seconds)
  const glance = smooth(4, 4.57, phase) * (1 - smooth(5.5, 6.12, phase))
  const pulse = Math.sin(2.72 * seconds)
  return { seconds, breath, breeze, sway, glance, blink, pulse }
}

export type Ambience = ReturnType<typeof ambience>

export function positionBook(book: Group, shot: Shot, motion: Ambience) {
  book.position.set(shot.spineX, shot.spineY, .287 - .062 * shot.reveal)
  book.rotation.set(shot.pitch, shot.yaw, shot.roll, 'YXZ')
  // Sample the framing point before breathing. The wrist follows the book,
  // but the camera and the angle of every leaf stay locked to the scroll.
  const center = book.localToWorld(new Vector3(shot.targetX, shot.targetY, .006))
  book.position.y += .004 * shot.actor * motion.breath
  book.rotation.z += .009 * shot.actor * motion.sway
  return center
}

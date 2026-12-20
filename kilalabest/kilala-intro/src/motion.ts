// Times are seconds from the first frame of the black pattern.
export const TITLE_AT = 5.9
export const PRINT_END = 6.1
export const OPENING_END = 10
export const STORY_LENGTH = 1.2
export const CARD_START = 0.7
export const PROJECT_AT = 1.1
export const SPRITE_LAST = 130
const SPRITE_FPS = 30
const PATTERN_LEAD = 0.05
const MAX_TILT = Math.PI / 6
const PORTRAIT_SPAN = .614
const PORTRAIT_CENTER_Y = -.052
const TURN = Math.PI / 2
const POSTER_TURN = 8 * Math.PI / 9
const BLINK_PERIOD = 13
const BLINKS = [2.6, 6.52, 6.92, 11.48]

// Matches the portrait media query in styles/responsive.css.
export function isStacked(width: number, height: number) {
  return height >= width
}

export function clamp(t: number) {
  return Math.min(1, Math.max(0, t))
}

export function range(value: number, start: number, duration: number) {
  return clamp((value - start) / duration)
}

export function mix(from: number, to: number, weight: number) {
  return from + (to - from) * weight
}

export function damp(from: number, to: number, rate: number, dt: number) {
  const next = mix(from, to, 1 - Math.exp(-rate * dt))
  return Math.abs(next - to) < 0.00001 ? to : next
}

function cosine(t: number) {
  return (1 - Math.cos(Math.PI * clamp(t))) * 0.5
}

function quartic(t: number) {
  return t < 0.5 ? 8 * t ** 4 : 1 - 8 * (1 - t) ** 4
}

export function projectReveal(progress: number, start: number, duration = 0.4) {
  return 1 - (1 - range(progress, start, duration)) ** 3
}

export function opening(time: number) {
  // The first cells start under the fading loading screen, just before the logo clock.
  const frame = Math.floor(Math.max(0, time + PATTERN_LEAD) * SPRITE_FPS)
  const print = range(time, 0.4, 2.5)
  return {
    sprite: Math.min(SPRITE_LAST, frame),
    ink: mix(-0.01, 1, print),
    erase: mix(-0.01, 0, print) + range(time, PRINT_END - 1, 1),
    turn: quartic(range(time, 2.9, 3)),
    drop: quartic(range(time, 3.4, 2)),
    light: (1 - range(time, 3.9, 2)) ** 2,
  }
}

export type Opening = ReturnType<typeof opening>

// A fast close followed by a longer opening, on the 3 by 3 eyelid sheet.
export function blinkFrame(seconds: number) {
  for (const start of BLINKS) {
    const age = seconds % BLINK_PERIOD - start
    if (age >= 0 && age < .21) {
      const blink = age < .08 ? age / .08 : (.21 - age) / .13
      return Math.min(8, Math.round(blink * 9.5))
    }
  }
  return 0
}

export function transition(progress: number) {
  const pull = cosine(progress)
  const dock = cosine(2 * progress - 1)
  const engage = cosine(progress * 2)
  const turn = engage - dock
  return {
    pull,
    dock,
    engage,
    angle: -MAX_TILT * turn,
    glow: 1 - Math.abs(2 * pull - 1),
    heroText: (1 - range(progress, 0.214, 0.14)) ** 2,
    frameInk: 1 - (1 - range(progress, 0.2, 0.1)) ** 2,
    // The poster turns from back to front while the portrait passes in front of it.
    posterAngle: POSTER_TURN * (1 - pull),
    posterDepth: 2 + 0.75 * turn,
  }
}

export type Transition = ReturnType<typeof transition>

export interface Pointer {
  x: number
  y: number
}

export function portraitPose(intro: Opening, scene: Transition, pointer: Pointer) {
  const pitch = pointer.y * Math.PI / 18
  const yaw = pointer.x * Math.PI / 18
  return {
    pitch,
    yaw,
    modelScale: mix(0.3, 1, intro.turn),
    modelAngle: 1 - intro.turn,
    maskAngle: TURN * (1 - intro.turn) + scene.angle,
    maskYaw: pointer.x * scene.engage * 0.25,
    maskPitch: pointer.y * scene.engage * 0.25,
    glow: Math.max(intro.light, scene.glow),
  }
}

// World units are metres. The face is roughly 9 cm in front of the pivot.
// Size the final shot to the measured card, irrespective of the page aspect.
export function framing(width: number, height: number, aperture: number, card: number,
  pull: number, pointer: Pointer) {
  const compact = isStacked(width, height)
  const aspect = width / height
  const close = compact ? Math.max(.36, .208 / aspect) : Math.max(.234, .301 / aspect)
  const margin = (pointer.x ** 2 + pointer.y ** 2) * .015
  const middle = 4 * pull * (1 - pull)
  const viewHeight = mix(close + margin, PORTRAIT_SPAN * height / card, pull - .086 * middle)
  const span = Math.min(viewHeight, .82 * height / Math.min(height, aperture))
  // Keep her eyes clear of the first line of type on tablets and wide displays.
  const wide = range(aspect, 1.76, .6)
  const tablet = range(aspect, .46, .34)
  // The camera orbits the head pivot, behind the face. Follow part of the
  // resulting displacement so the headline clears the eyes at full tilt.
  const landscapeX = .013 + .021 * range(aspect, 1.13, .63) + .056 * wide + .017 * pointer.x
  const landscapeY = -.044 - .02 * range(aspect, 1.76, .24) - .016 * pointer.y
  const closeY = compact ? -.008 - .041 * tablet : landscapeY
  // Clear the crown as we pull back, then follow the wrist into the card.
  const arc = .104 * middle * (1 - 2 * pull)
  return {
    span,
    x: mix(compact ? -.032 : landscapeX, -.009, pull),
    y: mix(closeY, PORTRAIT_CENTER_Y, pull) + arc,
  }
}

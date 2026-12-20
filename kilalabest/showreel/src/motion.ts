import { clamp, damp, mix, ramp, type Point } from './math'

// Travel is measured in the distance between consecutive cards. Sand is a
// physical stop. Extra wheel delta must not accumulate behind it.
const descent = 1.92
const launch = 2.25
const enterSeconds = 1.15
const exitSeconds = 0.94
const travelRate = 4.3
const diveRate = 1.08
const launchRate = 1.52
export const turn = 1.105

export class Journey {
  readonly last: number
  readonly floor: number
  readonly end: number
  immersion = 1
  position = 0
  target = 0
  phase = 0
  selected = -1
  closing = false
  exposed = false
  origin: Point = { x: 0.5, y: 0.5 }

  constructor(length: number) {
    this.last = length - 1
    this.floor = this.last + descent
    this.end = this.floor + launch
  }

  get limit() {
    return this.exposed ? this.end : this.floor
  }

  get inProject() {
    return this.selected >= 0
  }

  get dive() {
    return ramp(this.phase, 0, 1)
  }

  get sink() {
    return clamp((this.position - this.last) / (this.floor - this.last))
  }

  get flight() {
    return clamp((this.position - this.floor) / (this.end - this.floor))
  }

  get nearBed() {
    return this.sink >= .87 && this.flight === 0
  }

  get atFloor() {
    // Reverse scrolling and native scroll offsets can stop just shy of
    // the exact anchor. Accept that range once the bed fills the frame.
    return Math.abs(this.position - this.floor) < 0.065
      && Math.abs(this.target - this.floor) < 0.065
  }

  seek(value: number, instant = false) {
    if (this.inProject) {
      return
    }
    this.target = clamp(value, 0, this.limit)
    if (instant) {
      this.position = this.target
    }
  }

  step(direction: number) {
    if (this.target <= this.last + 0.01) {
      const index = Math.round(this.target) + direction
      this.seek(index > this.last ? this.floor : index)
    } else if (this.target < this.floor - 0.01) {
      this.seek(direction < 0 ? this.last : this.floor)
    } else if (this.target <= this.floor + 0.01 && direction < 0) {
      this.seek(this.last)
    } else {
      this.seek(Math.max(this.floor, this.target + direction * launch / 4))
    }
  }

  open(index: number, point: Point, instant = false) {
    // Freeze the visible pose, even if the scroll target was several cards ahead.
    this.target = this.position
    this.selected = index
    this.origin = point
    this.closing = false
    if (instant) {
      this.phase = 1
    }
  }

  close() {
    if (this.inProject) {
      this.closing = true
    }
  }

  update(dt: number, reduced: boolean) {
    if (this.inProject) {
      const rate = this.closing ? -1 / exitSeconds : 1 / enterSeconds
      this.phase = clamp(this.phase + (reduced ? Math.sign(rate) : rate * dt))
      if (this.closing && this.phase === 0) {
        this.selected = -1
        this.closing = false
      }
      return
    }

    // A speed limit keeps a long scroll from cutting out the last card or
    // the first row of stones. The short ease is independent of refresh rate.
    const remaining = this.target - this.position
    const step = damp(0, remaining, 8.7, dt)
    if (reduced || Math.abs(remaining) < 0.0001) {
      this.position = this.target
    } else {
      const pitch = ramp(this.position, this.last - 0.25, this.last + 0.24) * (1 - ramp(this.sink, 0.8, 1))
      const rate = mix(travelRate, diveRate, pitch)
      const limit = this.position >= this.floor ? launchRate : rate
      this.position += clamp(step, -dt * rate, dt * limit)
    }
  }
}

export interface Pose extends Point {
  width: number
  height: number
  pitch: number
  yaw: number
  roll: number
  focal: number
}

export interface Frame {
  width: number
  height: number
  time: number
  dt: number
  reduced: boolean
  pointer: Point
  journey: Journey
}

export interface Hover extends Point {
  strength: number
}

export interface Plate {
  pose: Pose
  alpha: number
  lettering: number
  pass: number
  reveal: number
  bend: number
  distance: number
  hover: Hover
}

export function cardOpacity(distance: number) {
  return clamp(1.09 - 0.57 * distance)
}

export function cardPose(frame: Frame, index: number, hover: Hover): Plate {
  const { width, height, pointer, time, journey } = frame
  const { selected, sink, dive } = journey
  const delta = index - Math.min(journey.position, journey.last)
  const distance = Math.abs(delta)
  const portrait = width / height < 0.81
  const unit = Math.min(height, width * (portrait ? 1.015 : 0.96))
  const angle = delta * turn + pointer.x * 0.03
  const drop = ramp(sink, 0.023, 0.526)
  const scale = (0.78 + 0.22 * Math.cos(angle)) * (1 - 0.048 * distance)
    * (1 + 0.027 * hover.strength)
  const offset = 0.74 * Math.sin(angle) + 0.009 * Math.sin(time * 0.42 + index)
  const lift = 0.21 * delta + 0.008 * Math.sin(time * 0.61 + index * 1.24)
  const surface = 1 - ramp(journey.immersion, .58, 1)
  const other = journey.inProject && selected !== index
  const aside = other ? ramp(dive, 0, 0.33 + 0.04 * distance) : 0
  const sign = Math.sign(index - selected)

  const pose = {
    x: unit * (offset + aside * (sign * 0.59 + offset * 0.48)),
    y: unit * (lift - 0.012 * pointer.y + aside * 0.23 * sign)
      + height * ((portrait ? -0.02 : 0.02) - drop * 1.1 - surface * .63),
    width: unit * 0.89 * scale * (1 + aside * 0.45),
    height: unit * 0.565 * scale * (1 + aside * 0.45),
    roll: 2.6 * Math.cos(index * 2.3) + 0.65 * Math.sin(time * 0.36) + 12 * drop + aside * sign * 12,
    pitch: -3 + pointer.y * 2 + hover.y * 4 - 10 * drop,
    yaw: angle * 180 / Math.PI - 3 - hover.x * 4 + aside * sign * 24,
    focal: unit * 2.25,
  }
  const alpha = cardOpacity(distance)
    * (1 - aside) * (1 - surface) * (1 - ramp(sink, 0.28, 0.74))
  const card = { pose, alpha, lettering: alpha, pass: 0, reveal: 0, bend: 0, distance, hover }
  return index === selected ? flyIn(frame, card) : card
}

// Start at the exact same CSS/WebGL rectangle. The glass travels through
// the near plane before pulling back to the detail view on the other side.
function flyIn(frame: Frame, card: Plate): Plate {
  const { width, height, pointer, journey } = frame
  const { phase, origin } = journey
  const start = card.pose
  const cover = Math.max(width / start.width, height / start.height)
  const aim = ramp(phase, 0.018, 0.39)
  const charge = 0.13 * ramp(phase, 0, 0.28) + 0.87 * ramp(phase, 0.132, 0.45) ** 1.8
  const scale = 1 + (Math.max(2.34, cover * 1.25) - 1) * charge
  const settle = 1 - (1 - ramp(phase, 0.45, 1)) ** 2
  const steer = Math.sin(aim * Math.PI)
  const wide = width > height * 1.2
  const targetWidth = Math.min(width * (wide ? 0.69 : 0.91), height * 1.02)
  const tx = pointer.x * width * 0.006
  const ty = -height * (wide ? 0.045 : 0.075) - pointer.y * height * 0.005
  return {
    ...card,
    pose: {
      x: start.x * (1 - aim) + tx * settle - (origin.x - 0.5) * start.width * 0.23 * steer,
      y: start.y * (1 - aim) + ty * settle - (origin.y - 0.5) * start.height * 0.23 * steer,
      width: mix(start.width * scale, targetWidth, settle),
      height: mix(start.height * scale, targetWidth / 1.6, settle),
      pitch: start.pitch * (1 - aim) + (origin.y - 0.5) * 12 * steer + 1.9 * pointer.y * settle,
      yaw: start.yaw * (1 - aim) - (origin.x - 0.5) * 18 * steer - 2.6 * pointer.x * settle,
      roll: start.roll * (1 - aim),
      focal: mix(start.focal, 1700, settle),
    },
    alpha: mix(card.alpha, 1, ramp(phase, 0, 0.16)),
    lettering: mix(card.alpha, 1, ramp(phase, 0, 0.16)) * (1 - ramp(phase, 0.39, 0.55)),
    bend: ramp(phase, 0.055, 0.48) * (1 - ramp(phase, 0.49, 0.91)),
    reveal: ramp(phase, 0.286, 0.79),
    pass: ramp(phase, 0.36, 0.6),
  }
}

import { clamp, random, ramp, type Point } from '../math'

// Heights are material per cell. Displaced sediment either moves sideways
// immediately or spends time in suspension before joining the bed again.
export const suspensionCapacity = 4400
export const revealFraction = 0.082
const shortSide = 144
const repose = 0.37
const fixedStep = 1 / 60
const brushSize = 0.135
const packedHeight = 4
const exposedHeight = 0.26

interface Grain extends Point {
  z: number
  vx: number
  vy: number
  vz: number
  mass: number
  size: number
}

export class SandBed {
  readonly columns: number
  readonly rows: number
  readonly heights: Float32Array
  readonly field: Uint8Array
  readonly grains: Grain[]
  count = 0
  version = 0
  cleared = 0
  private random = random(42806)
  private rest = 0
  private accumulator = 0
  private previous?: Point
  private scaleX = 1
  private scaleY = 1

  constructor(aspect: number) {
    this.columns = Math.round(shortSide * clamp(aspect, 1, 2))
    this.rows = Math.round(shortSide * clamp(1 / aspect, 1, 2))
    this.heights = new Float32Array(this.columns * this.rows)
    this.field = new Uint8Array(this.heights.length)
    this.grains = Array.from({ length: suspensionCapacity }, () => ({
      x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, mass: 0, size: 0,
    }))
    this.resize(aspect)
    this.reset()
  }

  resize(aspect: number) {
    // The data remains in normalized lake coordinates on device rotation.
    // Correct the brush metric so its footprint still looks round.
    this.scaleX = Math.max(aspect, 1)
    this.scaleY = Math.max(1 / aspect, 1)
    this.release()
  }

  reset() {
    this.heights.fill(1)
    this.count = this.rest = this.accumulator = 0
    this.random = random(42806)
    this.release()
    this.pack()
  }

  release() {
    this.previous = undefined
  }

  private pack() {
    let uncovered = 0
    for (let i = 0; i < this.heights.length; i++) {
      const height = this.heights[i]
      this.field[i] = Math.round(255 * clamp(height / packedHeight))
      if (height <= exposedHeight) {
        uncovered++
      }
    }
    this.cleared = uncovered / this.heights.length
    this.version++
  }

  private deposit(x: number, y: number, mass: number) {
    // Bilinear splatting avoids a single bright row at the edge of a stroke.
    const u = clamp(x * this.columns - 0.5, 0, this.columns - 1)
    const v = clamp(y * this.rows - 0.5, 0, this.rows - 1)
    const col = Math.min(Math.floor(u), this.columns - 2)
    const row = Math.min(Math.floor(v), this.rows - 2)
    const i = col + row * this.columns
    const a = u - col
    const b = v - row
    this.heights[i] += mass * (1 - a) * (1 - b)
    this.heights[i + 1] += mass * a * (1 - b)
    this.heights[i + this.columns] += mass * (1 - a) * b
    this.heights[i + this.columns + 1] += mass * a * b
  }

  private displace(x: number, y: number, dx: number, dy: number, radius: number, pressure: number) {
    const { columns, rows, scaleX, scaleY, heights } = this
    const minX = Math.max(0, Math.floor((x - radius / scaleX) * columns))
    const minY = Math.max(0, Math.floor((y - radius / scaleY) * rows))
    const maxX = Math.min(columns - 1, Math.floor((x + radius / scaleX) * columns))
    const maxY = Math.min(rows - 1, Math.floor((y + radius / scaleY) * rows))
    const step = Math.hypot(dx, dy)
    const tx = step > 0 ? dx / step : 1
    const ty = step > 0 ? dy / step : 0
    for (let row = minY; row <= maxY; row++) {
      for (let col = minX; col <= maxX; col++) {
        const index = col + row * columns
        const px = (col + 0.5) / columns
        const py = (row + 0.5) / rows
        const rx = (px - x) * scaleX / radius
        const ry = (py - y) * scaleY / radius
        const r2 = rx * rx + ry * ry
        if (r2 >= 1 || heights[index] < 0.003) {
          continue
        }
        const weight = (1 - ramp(r2, 0.13, 1)) * pressure
        const mass = heights[index] * clamp(weight * (0.86 + 0.28 * this.random()))
        heights[index] -= mass

        // The leading edge pushes forward. Behind the finger, material
        // splits across the normal and settles into two uneven levees.
        const side = rx * ty - ry * tx
        const ahead = rx * tx + ry * ty
        const lateral = side + Math.sign(side) * 0.29 + (this.random() - 0.5) * 0.27
        const forward = ahead * 0.57 + 0.31 + this.random() * 0.14
        const projection = radius * (1 + this.random() * 0.42) / Math.max(0.05, Math.hypot(lateral, forward))
        const u = x + (tx * forward + ty * lateral) * projection / scaleX
        const v = y + (ty * forward - tx * lateral) * projection / scaleY
        if (this.count < suspensionCapacity && mass > 0.04 && this.random() < 0.075) {
          const grain = this.grains[this.count++]
          grain.x = px
          grain.y = py
          grain.z = 0
          grain.vx = (u - px) * (3.8 + this.random() * 2.4)
          grain.vy = (v - py) * (3.8 + this.random() * 2.4)
          grain.vz = 0.33 + this.random() * 1.34
          grain.size = 0.33 + this.random() ** 3
          grain.mass = mass
        } else {
          this.deposit(u, v, mass)
        }
      }
    }
    this.rest = 26
  }

  // Each input segment is swept in short steps. The total amount lifted
  // depends on distance, not on the mouse's polling rate.
  stroke(point: Point, tap = false) {
    const start = this.previous ?? point
    this.previous = point
    const dx = (point.x - start.x) * this.scaleX
    const dy = (point.y - start.y) * this.scaleY
    const distance = Math.hypot(dx, dy)
    if (!tap && distance < 0.00001) {
      return
    }
    const radius = brushSize * (0.92 + 0.18 * clamp(distance * 15))
    const steps = Math.max(1, Math.ceil(distance / (radius * 0.21)))
    const pressure = tap ? 1.15 : 1 - Math.exp(-5.5 * distance / (steps * radius))
    for (let i = 1; i <= steps; i++) {
      const t = i / steps
      this.displace(
        start.x + (point.x - start.x) * t,
        start.y + (point.y - start.y) * t,
        dx, dy, radius, pressure,
      )
    }
  }

  private slide(a: number, b: number) {
    const diff = this.heights[a] - this.heights[b]
    if (Math.abs(diff) > repose) {
      const flow = (diff - Math.sign(diff) * repose) * 0.31
      this.heights[a] -= flow
      this.heights[b] += flow
    }
  }

  private step() {
    const drag = Math.exp(-4.9 * fixedStep)
    for (let i = this.count - 1; i >= 0; i--) {
      const grain = this.grains[i]
      grain.vx *= drag
      grain.vy *= drag
      grain.vz -= 3.4 * fixedStep
      grain.x += grain.vx * fixedStep
      grain.y += grain.vy * fixedStep
      grain.z += grain.vz * fixedStep
      if (grain.z <= 0) {
        this.deposit(grain.x, grain.y, grain.mass)
        this.grains[i] = this.grains[--this.count]
        this.grains[this.count] = grain
        this.rest = Math.max(4, this.rest)
      }
    }

    // Only unstable slopes slide. A purely diffusive blur would eventually
    // erase the trench and cover the illuminated stones again.
    if (this.rest > 0) {
      for (let row = 0; row < this.rows; row++) {
        for (let col = 0; col < this.columns; col++) {
          const i = row * this.columns + col
          if (col + 1 < this.columns) {
            this.slide(i, i + 1)
          }
          if (row + 1 < this.rows) {
            this.slide(i, i + this.columns)
          }
        }
      }
      this.rest--
    }
  }

  update(dt: number) {
    if (!this.rest && !this.count) {
      return
    }
    this.accumulator += dt
    while (this.accumulator >= fixedStep) {
      this.step()
      this.accumulator -= fixedStep
    }
    this.pack()
  }
}

export { packedHeight }

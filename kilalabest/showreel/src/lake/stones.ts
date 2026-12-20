import { clamp, mix, ramp, random, type Point } from '../math'
import { eyeDistance } from '../scene/camera'

export const washEnd = 0.168
export const liftStart = 0.223
export const socketAt = liftStart / 2
const circle = 2 * Math.PI
const clearance = 0.045

export interface Cell extends Point {
  inner: number
  outer: number
  from: number
  to: number
  seed: number
  start: number
  span: number
}

// The carving extends over all of the first four courses. The individual
// blocks are cut along the bands in the carving, with staggered radial joints.
export function masonry(aspect: number) {
  const rand = random(17829)
  const diameter = clamp(aspect * 0.98, 0.66, 1.04)
  const corner = Math.hypot(aspect / 2 + clearance, 0.5 + clearance)
  const cells: Cell[] = []
  const widths = [0.122, 0.296, 0.403, 0.493]
  const divisions = [1, 7, 12, 17]
  let inner = 0
  let course = 0
  while (inner < corner) {
    const outer = course < widths.length ? widths[course] * diameter : inner + 0.162 + rand() * 0.068
    const radius = inner ? (inner + outer) / 2 : 0
    const count = divisions[course] ?? Math.round(radius * circle / 0.273)
    const angle = circle / count
    const origin = rand() * circle
    let from = origin
    for (let i = 0; i < count; i++) {
      const offset = i === count - 1 ? 0 : (rand() - 0.5) * 0.36
      const to = origin + (i + 1 + offset) * angle
      const azimuth = (from + to) / 2
      const x = radius * Math.cos(azimuth)
      const y = radius * Math.sin(azimuth)
      const extent = Math.abs((outer - inner) / 2) + radius * (to - from) / 2
      const distance = clamp(radius / corner)
      const jitter = rand() * Math.min(1, distance * 4.5)
      const start = liftStart + distance * 0.43 + jitter * 0.154
      const span = Math.min(1 - start, 0.313 + rand() * 0.104)
      const seed = rand()
      if (Math.abs(x) < aspect / 2 + extent + clearance && Math.abs(y) < 0.5 + extent + clearance) {
        cells.push({ x, y, seed, start, span, from, to, inner, outer })
      }
      from = to
    }
    inner = outer
    course++
  }
  return { cells, diameter }
}

// Evaluate the same deformation on both sides of a joint. Each stone then
// loses a little more material along its own chipped edge.
export function outline(cell: Cell) {
  const { inner, outer, from, to } = cell
  const path: Point[] = []
  const across = inner ? 12 : 64
  const along = 8
  function add(r: number, a: number) {
    const wave = Math.sin(13 * a + 8 * r) * 0.0014 + Math.sin(37 * a - 12 * r) * 0.0008
    const angle = a + 0.006 * Math.sin(42 * r + 5 * a)
    path.push({ x: (r + wave) * Math.cos(angle), y: (r + wave) * Math.sin(angle) })
  }
  for (let i = 0; i < across; i++) {
    add(outer, mix(from, to, i / across))
  }
  if (inner) {
    for (let i = 0; i < along; i++) {
      add(mix(outer, inner, i / along), to)
    }
    for (let i = 0; i < across; i++) {
      add(inner, mix(to, from, i / across))
    }
    for (let i = 0; i < along; i++) {
      add(mix(inner, outer, i / along), from)
    }
  }
  return path
}

export function stonePose(cell: Cell, flight: number, reduced: boolean) {
  const phase = clamp((flight - cell.start) / cell.span)
  const out = phase ** 1.25
  const angle = Math.atan2(cell.y, cell.x) + (cell.seed - 0.5) * 0.96
  const sweep = reduced ? 0 : out * out * (0.45 + cell.seed * 0.39)
  const spin = reduced ? 0 : ramp(phase, 0.1, 1) * (0.87 + cell.seed * 2.9)
  // A gentle shrink in front of the near plane keeps the centre visible.
  const scale = reduced ? 1 - ramp(phase, 0, 1) : 1 - 0.87 * ramp(out, 0.46, 0.95)
  return {
    x: cell.x + Math.cos(angle) * sweep,
    y: cell.y + Math.sin(angle) * sweep,
    z: reduced ? 0 : out * eyeDistance * 1.23,
    rx: -spin * Math.sin(angle),
    ry: spin * Math.cos(angle),
    rz: spin * (cell.seed - 0.45),
    scale: phase === 1 ? 0 : scale,
    phase,
  }
}

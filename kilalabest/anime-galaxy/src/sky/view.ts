import { Matrix4, PerspectiveCamera, Vector3 } from 'three'
import { clamp, mix } from './math'
import { MAX_MARKERS, type Star } from './stars'

export const MIN_ZOOM = 0.55
export const MAX_ZOOM = 7
const DISTANCE = 5.2
const ORIGIN_Y = 0.48
const ORBIT_SPEED = 0.028
const START_TILT = 1.045
const START_MOBILE_TILT = 0.78
const START_ROLL = 0.29
const START_MOBILE_ROLL = 0.63

interface Pose {
  spin: number
  tilt: number
  zoom: number
  x: number
  y: number
}

const initial: Pose = { spin: 0, tilt: 0, zoom: 1, x: 0, y: 0 }

function shiftWithin(low: number, high: number) {
  return low <= high ? clamp(0, low, high) : (low + high) / 2
}

export interface Point {
  x: number
  y: number
  scale: number
}

export class View {
  readonly camera = new PerspectiveCamera(35, 1, 0.1, 40)
  readonly rotation = new Matrix4()
  readonly pose = { ...initial }
  readonly target = { ...initial }
  readonly points: Point[]
  private readonly turn = new Matrix4()
  private readonly transform = new Matrix4()
  private readonly relative = new Vector3()
  private overview: number[] = []
  private focus: number | null = null
  private zoomBeforeFocus = 1
  private linked: number[] = []
  private shiftX = 0
  private shiftY = 0

  width = 1
  height = 1
  radius = 1
  dpr = 1
  roll = START_ROLL
  tilt = START_TILT
  originX = 0
  originY = 0
  reduced = false
  mobile = false

  constructor(readonly stars: Star[]) {
    this.points = stars.map(() => ({ x: 0, y: 0, scale: 1 }))
    this.camera.position.z = DISTANCE
    this.camera.updateMatrixWorld()
  }

  resize(width: number, height: number, dpr: number) {
    this.width = width
    this.height = height
    this.dpr = Math.min(dpr, 2, Math.sqrt(3600000 / (width * height)))
    this.mobile = width < 700 && height > width
    const ratio = width / height
    const portrait = clamp((1.3 - ratio) / 0.7)
    this.roll = mix(START_ROLL, START_MOBILE_ROLL, portrait)
    this.radius = Math.min(width * mix(0.445, 0.775, portrait), height * 0.74)
    this.camera.aspect = ratio
    this.camera.fov = 2 * Math.atan(height / (2 * DISTANCE * this.radius)) * 180 / Math.PI
  }

  reset(visible?: ReadonlySet<number>, preserveOrientation = false) {
    this.focus = null
    this.overview = visible && visible.size <= MAX_MARKERS ? [...visible] : []
    if (!preserveOrientation) {
      this.target.spin = this.pose.spin - Math.atan2(Math.sin(this.pose.spin), Math.cos(this.pose.spin))
      this.target.tilt = 0
    }
    this.target.x = this.target.y = 0
    this.target.zoom = 1
  }

  // Keep small result sets on screen, even when the rotating disc is wider
  // than a phone. Move only as far as necessary and yield to manual pan/zoom.
  private frameOverview() {
    const { width, height, relative, target } = this
    let left = Infinity
    let right = -Infinity
    let top = Infinity
    let bottom = -Infinity
    for (const index of this.overview) {
      const { x, y, z } = this.stars[index]
      relative.set(x, y, z).applyMatrix4(this.rotation)
      const scale = this.radius * DISTANCE / (DISTANCE - relative.z)
      left = Math.min(left, relative.x * scale)
      right = Math.max(right, relative.x * scale)
      top = Math.min(top, -relative.y * scale)
      bottom = Math.max(bottom, -relative.y * scale)
    }
    const short = height <= 580 && height < width
    const xMin = 24 - width / 2
    const xMax = width / 2 - (this.mobile ? 70 : 24)
    const yMin = (short ? 164 : this.mobile ? 174 : 218) - height * ORIGIN_Y
    const yMax = height * (1 - ORIGIN_Y) - (short ? 82 : this.mobile ? 143 : 117)
    const fitX = (xMax - xMin) / Math.max(1, right - left)
    const fitY = (yMax - yMin) / Math.max(1, bottom - top)
    target.zoom = clamp(Math.min(fitX, fitY), MIN_ZOOM, 1)
    target.x = shiftWithin(xMin - left * target.zoom, xMax - right * target.zoom) / width
    target.y = shiftWithin(yMin - top * target.zoom, yMax - bottom * target.zoom) / height
  }

  select(index: number | null, linked: number[] = []) {
    if (index === null && this.focus !== null) {
      this.target.zoom = this.zoomBeforeFocus
    } else if (index !== null && this.focus === null) {
      this.zoomBeforeFocus = this.target.zoom
    }
    this.focus = index
    this.linked = linked
    if (index !== null) {
      const area = this.focusArea()
      const bounds = this.linkedBounds(this.points[index])
      const maximum = Math.max(1.85, this.zoomBeforeFocus)
      const fitX = area.width / Math.max(1, bounds.right - bounds.left)
      const fitY = area.height / Math.max(1, bounds.bottom - bounds.top)
      this.target.zoom = clamp(Math.min(fitX, fitY) * this.pose.zoom, 0.95, maximum)
    }
  }

  private focusArea() {
    const { mobile, width, height } = this
    const panel = height <= 580 ? Math.min(340, width * 0.47) : clamp(width * 0.29, 354, 432)
    const right = mobile ? width : width - panel - clamp(width * 0.03, 24, 60)
    const bottom = mobile ? height * 0.43 : height
    return {
      x: right / 2,
      y: mobile ? bottom / 2 + 29 : height / 2 + 10,
      width: Math.max(right - 106, 120),
      height: Math.max(bottom - (mobile ? 155 : 214), 64),
    }
  }

  private linkedBounds(center: Point) {
    let left = 0
    let right = 0
    let top = 0
    let bottom = 0
    for (const index of this.linked) {
      const other = this.points[index]
      left = Math.min(left, other.x - center.x)
      right = Math.max(right, other.x - center.x)
      top = Math.min(top, other.y - center.y)
      bottom = Math.max(bottom, other.y - center.y)
    }
    return { left, right, top, bottom }
  }

  zoom(factor: number, x = this.width / 2, y = this.height / 2) {
    const next = clamp(this.target.zoom * factor, MIN_ZOOM, MAX_ZOOM)
    const scale = next / this.target.zoom
    if (this.focus === null) {
      this.overview = []
      this.target.x = (this.target.x + 0.5 - x / this.width) * scale + x / this.width - 0.5
      this.target.y = (this.target.y + ORIGIN_Y - y / this.height) * scale + y / this.height - ORIGIN_Y
      this.limitPan(next)
    }
    this.target.zoom = next
  }

  drag(dx: number, dy: number, pan: boolean) {
    if (pan && this.focus === null) {
      this.overview = []
      this.target.x += dx / this.width
      this.target.y += dy / this.height
      this.limitPan(this.target.zoom)
    } else {
      this.target.spin += dx * 3.3 / this.width
      this.target.tilt = clamp(this.target.tilt + dy * 2.5 / this.height, -1.36, 0.52)
    }
  }

  private limitPan(zoom: number) {
    const limit = this.radius * zoom
    this.target.x = clamp(this.target.x, -limit / this.width, limit / this.width)
    this.target.y = clamp(this.target.y, -limit / this.height, limit / this.height)
  }

  update(delta: number, rotate: boolean) {
    const { camera, pose, target, width, height, mobile } = this
    if (rotate && !this.reduced) {
      const speed = ORBIT_SPEED / Math.max(1, pose.zoom ** 0.75)
      target.spin += delta * speed * (this.focus === null ? 1 : 0.65)
    }
    const ease = this.reduced ? 1 : 1 - Math.exp(-delta * 8.5)
    pose.spin = mix(pose.spin, target.spin, ease)
    pose.tilt = mix(pose.tilt, target.tilt, ease)
    this.tilt = clamp((mobile ? START_MOBILE_TILT : START_TILT) + pose.tilt, -0.5, 1.48)
    this.rotation.makeRotationZ(this.roll)
      .multiply(this.turn.makeRotationX(-this.tilt))
      .multiply(this.turn.makeRotationZ(pose.spin))

    if (this.overview.length && this.focus === null) {
      this.frameOverview()
    }
    pose.zoom = mix(pose.zoom, target.zoom, ease)
    pose.x = mix(pose.x, target.x, ease)
    pose.y = mix(pose.y, target.y, ease)
    camera.zoom = pose.zoom
    camera.updateProjectionMatrix()
    this.transform.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
      .multiply(this.rotation)
    const m = this.transform.elements
    for (let i = 0; i < this.stars.length; i++) {
      const { x, y, z } = this.stars[i]
      const point = this.points[i]
      const w = m[3] * x + m[7] * y + m[11] * z + m[15]
      point.x = (m[0] * x + m[4] * y + m[8] * z + m[12]) * width * 0.5 / w
      point.y = -(m[1] * x + m[5] * y + m[9] * z + m[13]) * height * 0.5 / w
      point.scale = DISTANCE / w
    }
    let dx = 0
    let dy = 0
    if (this.focus !== null) {
      const point = this.points[this.focus]
      const area = this.focusArea()
      const bounds = this.linkedBounds(point)
      const offsetX = clamp((bounds.left + bounds.right) / 2, -area.width / 2, area.width / 2)
      const offsetY = clamp((bounds.top + bounds.bottom) / 2, -area.height / 2, area.height / 2)
      dx = area.x - offsetX - point.x - (0.5 + pose.x) * width
      dy = area.y - offsetY - point.y - (ORIGIN_Y + pose.y) * height
    }
    const travel = this.reduced ? 1 : 1 - Math.exp(-delta * 7)
    this.shiftX = mix(this.shiftX, dx, travel)
    this.shiftY = mix(this.shiftY, dy, travel)
    this.originX = width * (0.5 + pose.x) + this.shiftX
    this.originY = height * (ORIGIN_Y + pose.y) + this.shiftY
    camera.projectionMatrix.elements[8] = 1 - 2 * this.originX / width
    camera.projectionMatrix.elements[9] = 2 * this.originY / height - 1
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    for (const point of this.points) {
      point.x += this.originX
      point.y += this.originY
    }
  }

  nearest(x: number, y: number, visible: Set<number>, radius: number) {
    let best = radius ** 2
    let result: number | null = null
    for (const i of visible) {
      const point = this.points[i]
      const distance = (point.x - x) ** 2 + (point.y - y) ** 2
      if (distance < best) {
        result = i
        best = distance
      }
    }
    return result
  }
}

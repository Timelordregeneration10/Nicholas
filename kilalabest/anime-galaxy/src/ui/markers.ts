import { root } from '../page'
import { byScore, displayScore } from '../data/library'
import { MAX_MARKERS, type Star } from '../sky/stars'
import type { Point, View } from '../sky/view'
import { element, get, icon, poster } from './dom'

interface Bounds {
  x: number
  y: number
  width: number
  height: number
}

interface Placement {
  side: number
  vertical: number
}

interface Marker extends Placement {
  pin: HTMLSpanElement
}

const compactWidth = 740

function overlaps(a: Bounds, b: Bounds, gap = 13) {
  return a.x < b.x + b.width + gap && a.x + a.width + gap > b.x &&
    a.y < b.y + b.height + gap && a.y + a.height + gap > b.y
}

function makePin(star: Star, index: number, choose: (i: number) => void) {
  const { anime, topic } = star
  const pin = element('span', 'callout')
  pin.dataset.index = String(index)
  pin.style.setProperty('--tone', topic.color)
  pin.style.setProperty('--shine', String(star.light))
  const button = element('button', 'nameplate')
  button.setAttribute('aria-label', anime.title + '，' + displayScore(anime.score))
  if (!anime.adult) {
    button.append(poster(anime.cover, ''))
  }
  const info = element('span', 'callout-text')
  const score = element('span', 'callout-rating')
  if (anime.score !== null) {
    score.append(icon('Star'))
  } else {
    score.classList.add('empty')
  }
  score.append(displayScore(anime.score))
  info.append(element('span', 'callout-title', anime.title), score)
  button.append(info)
  pin.append(element('span', 'leader'), button)
  button.addEventListener('click', () => choose(index))
  return pin
}

function position(point: Point) {
  return `translate3d(${point.x.toFixed(2)}px, ${point.y.toFixed(2)}px, 0)`
}

export class Markers {
  private readonly container = get('markers')
  private readonly target = get('target')
  private readonly active = new Map<number, Marker>()
  private readonly measure = element('canvas').getContext('2d')!
  private readonly sizes = new Map<number, { width: number, height: number }>()
  private readonly order: number[]
  private candidates: number[] = []
  private previousZoom = 0
  private previousSpin = 0
  private previousTilt = 0
  private previousX = 0
  private previousY = 0
  private previousHover: number | null = null
  private extraLabel = false
  private needsLayout = true
  private readonly view: View
  private readonly choose: (i: number) => void
  show = true

  constructor(view: View, choose: (i: number) => void) {
    this.view = view
    this.choose = choose
    const priority = (star: Star) => star.feature < 0 ? 100 : star.feature
    this.order = view.stars.map((_, i) => i).filter(i => !view.stars[i].anime.adult).sort((a, b) => {
      const left = view.stars[a]
      const right = view.stars[b]
      return priority(left) - priority(right) || byScore(left.anime, right.anime)
    })
    this.candidates = this.order
  }

  filter(visible: Set<number>) {
    this.candidates = this.order.filter(index => visible.has(index))
    this.needsLayout = true
  }

  invalidate() {
    this.needsLayout = true
    this.sizes.clear()
  }

  // Reject collisions before creating a DOM node or requesting a cover.
  private size(index: number) {
    const measured = this.sizes.get(index)
    if (measured) {
      return measured
    }
    const compact = this.view.width <= compactWidth
    const title = this.view.stars[index].anime.title
    const textWidth = Math.ceil(this.measure.measureText(title).width + title.length * 0.15)
    const limit = compact ? Math.min(108, Math.floor(this.view.width / 2) - 88) : 175
    const size = {
      width: (compact ? 54 : 71) + Math.min(limit, Math.max(45, textWidth)),
      height: compact ? (textWidth > limit ? 60 : 52) : 64,
    }
    this.sizes.set(index, size)
    return size
  }

  private place(index: number, point: Point, reserved: Bounds[], hot: boolean): Placement | undefined {
    const { width, height } = this.view
    const compact = width <= compactWidth
    const { width: w, height: h } = this.size(index)
    const dx = compact ? 23 : 48
    const dy = compact ? 34 : 51
    const left = point.x < width * 0.5 ? -1 : 1
    const above = point.y < height * 0.48 ? -1 : 1
    const options = [[left, above], [-left, above], [left, -above], [-left, -above]]
    const current = this.active.get(index)
    if (current && !this.needsLayout) {
      options.unshift([current.side, current.vertical])
    }
    const edge = compact ? 10 : 21
    for (const [side, vertical] of options) {
      const x = point.x + (side === 1 ? dx : -dx - w)
      const y = point.y + dy * vertical - h / 2
      const rect = { x, y, width: w, height: h }
      if (x < edge || y < edge || x + w > width - edge || y + h > height - edge) {
        continue
      }
      const gap = compact && this.candidates.length <= MAX_MARKERS ? 7 : 13
      if (!hot && reserved.some(other => overlaps(rect, other, gap))) {
        continue
      }
      reserved.push(rect, { x: point.x - 9, y: point.y - 9, width: 18, height: 18 })
      return { side, vertical }
    }
  }

  private layout(hover: number | null) {
    const { view, active } = this
    const { width, height, points, pose } = view
    const compact = width <= compactWidth
    const limit = !this.show ? 0 : height < 460 ? 2 : compact ? 3 : width < 1150 || height < 710 ? 4 : MAX_MARKERS
    const keep = new Set<number>()
    this.measure.font = `570 ${compact ? 12 : 14}px ${getComputedStyle(this.container).fontFamily}`
    const hud = root.querySelectorAll('#overview, #legend, .dock, .view-tools, .identity, .tools')
    const reserved: Bounds[] = Array.from(hud, el => el.getBoundingClientRect()).filter(rect => rect.width)
    const few = this.candidates.length <= MAX_MARKERS
    if (hover !== this.previousHover) {
      this.extraLabel = hover !== null && !active.has(hover)
    }
    if (few) {
      for (const index of this.candidates) {
        const { x, y } = points[index]
        reserved.push({ x: x - 6, y: y - 6, width: 12, height: 12 })
      }
    } else {
      reserved.push({ x: view.originX - 45, y: view.originY - 32, width: 90, height: 64 })
    }
    const visible = hover === null ? this.candidates : [hover, ...this.candidates]
    for (const index of visible) {
      const hot = hover === index
      if (keep.size >= limit + Number(this.extraLabel) && !hot) {
        break
      }
      if (keep.has(index)) {
        continue
      }
      const point = points[index]
      if (point.x < 7 || point.x > width - 7 || point.y < 8 || point.y > height - 8) {
        continue
      }
      if (!hot && !few && reserved.some(box => overlaps(box, { x: point.x - 6, y: point.y - 6, width: 12, height: 12 }))) {
        continue
      }
      const placement = this.place(index, point, reserved, hot)
      if (!placement) {
        continue
      }
      let pin = active.get(index)?.pin
      if (!pin) {
        pin = makePin(view.stars[index], index, this.choose)
        this.container.append(pin)
      }
      pin.classList.toggle('left', placement.side < 0)
      pin.classList.toggle('up', placement.vertical < 0)
      pin.classList.toggle('hot', hot)
      active.set(index, { ...placement, pin })
      keep.add(index)
    }
    for (const [i, marker] of active) {
      if (!keep.has(i)) {
        marker.pin.remove()
        active.delete(i)
      }
    }
    this.previousZoom = pose.zoom
    this.previousSpin = pose.spin
    this.previousTilt = pose.tilt
    this.previousX = view.originX
    this.previousY = view.originY
    this.previousHover = hover
    this.needsLayout = false
  }

  update(hover: number | null, selected: number | null) {
    const { view } = this
    this.target.hidden = selected === null
    if (selected !== null) {
      this.target.style.transform = position(view.points[selected])
      this.target.style.setProperty('--tone', view.stars[selected].topic.color)
      this.needsLayout = true
      return
    }
    const { pose } = view
    if (this.needsLayout || this.previousHover !== hover ||
        Math.abs(this.previousSpin - pose.spin) > 0.026 / pose.zoom ||
        Math.abs(this.previousTilt - pose.tilt) > 0.029 / pose.zoom ||
        Math.abs(this.previousZoom - pose.zoom) > 0.035 ||
        Math.abs(this.previousX - view.originX) + Math.abs(this.previousY - view.originY) > 19) {
      this.layout(hover)
    }
    for (const [index, marker] of this.active) {
      marker.pin.style.transform = position(view.points[index])
    }
  }
}

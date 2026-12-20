import { body } from '../page'
import { capture } from '../../../story/sky'
import { library } from '../data/library'
import type { Relation } from '../data/series'
import { Connections } from '../ui/connections'
import type { Anime } from '../data/media'
import { get, iconButton, pressed } from '../ui/dom'
import { Markers } from '../ui/markers'
import { PICK_RADIUS, track, type Pointer } from './controls'
import { makeStar } from './stars'
import { View, MAX_ZOOM, MIN_ZOOM } from './view'
import { skyRenderer } from './renderer'

export class Galaxy {
  readonly canvas = get<HTMLCanvasElement>('sky')
  readonly view = new View(library.map(makeStar))
  private readonly renderer = skyRenderer(this.canvas, this.view)
  private readonly markers: Markers
  private readonly connections = new Connections()
  private readonly open: (i: number | null) => void
  private readonly motion = matchMedia('(prefers-reduced-motion: reduce)')
  private readonly index = new Map(library.map((item, i) => [item, i]))
  private visible = new Set(this.index.values())
  private animate = !this.motion.matches
  private pointer: Pointer | null = null
  private hovering: number | null = null
  private selected: number | null = null
  private previousTime = 0
  private time = 0
  private lastScale = 0
  private started = false
  private frameId = 0
  private suspended = false
  private resized = true

  constructor(choose: (anime: Anime | null) => void) {
    this.open = i => choose(i === null ? null : library[i])
    this.view.reduced = this.motion.matches
    this.markers = new Markers(this.view, this.open)
    track(this.canvas, this.view, {
      locate: (x, y, radius) => {
        if (radius === PICK_RADIUS && this.nearHover(x, y)) {
          return this.hovering
        }
        return this.view.nearest(x, y, this.visible, radius)
      },
      choose: this.open,
      hover: pointer => this.hover(pointer),
      move: () => this.moved(),
    })
    this.canvas.dataset.renderer = this.renderer.mode
    window.addEventListener('resize', () => {
      this.resized = true
      if (this.started && !this.suspended) {
        this.syncSize()
      }
    })
    document.addEventListener('visibilitychange', () => this.invalidate())
    this.motion.addEventListener('change', () => {
      this.view.reduced = this.motion.matches
      this.animate = !this.motion.matches
      this.updateMotion()
      this.invalidate()
    })
    this.bindButtons()
  }

  async start() {
    await Promise.all([this.renderer.ready, document.fonts.ready])
    this.syncSize()
    this.started = true
    body.classList.add('ready')
  }

  // Defer hidden resizes until a shot needs the star texture. Mobile
  // browser controls can change the viewport many times during a scroll.
  syncSize() {
    if (!this.resized) {
      return
    }
    const { clientWidth, clientHeight } = this.canvas
    if (clientWidth && clientHeight) {
      this.resized = false
      this.view.resize(clientWidth, clientHeight, window.devicePixelRatio)
      this.renderer.resize()
      if (this.started && this.suspended) {
        this.capture()
      }
      this.markers.invalidate()
      this.invalidate()
    }
  }

  private nearHover(x: number, y: number) {
    if (this.hovering === null) {
      return false
    }
    const point = this.view.points[this.hovering]
    return Math.hypot(point.x - x, point.y - y) <= PICK_RADIUS + 4
  }

  private hover(pointer: Pointer | null) {
    this.pointer = pointer
    const i = pointer ? this.view.nearest(pointer.x, pointer.y, this.visible, PICK_RADIUS) : null
    if (this.hovering !== i) {
      this.hovering = i
      this.canvas.classList.toggle('hover', i !== null)
      this.invalidate()
    }
  }

  private moved() {
    this.hover(null)
    this.invalidate()
  }

  private bindButtons() {
    const on = (id: string, listener: () => void) => {
      get(id).addEventListener('click', listener)
    }
    on('out', () => this.zoom(1 / 1.32))
    on('in', () => this.zoom(1.32))
    on('scale', () => this.zoom(1 / this.view.target.zoom))
    on('reset', () => this.reset())
    on('rotation', () => {
      this.animate = !this.animate
      this.view.reduced = !this.animate && this.motion.matches
      this.updateMotion()
      this.invalidate()
    })
    on('labels', () => {
      const show = !this.markers.show
      this.markers.show = show
      iconButton('labels', show ? 'Tags' : 'EyeOff', show ? '隐藏标注' : '显示标注')
      pressed(get('labels'), show)
      this.markers.invalidate()
      this.invalidate()
    })
    this.updateMotion()
  }

  private updateMotion() {
    iconButton('rotation', this.animate ? 'Pause' : 'Play', this.animate ? '暂停旋转' : '自动旋转')
  }

  private invalidate() {
    if (!this.frameId && this.started && !document.hidden && !this.suspended) {
      this.frameId = requestAnimationFrame(this.draw)
    }
  }

  private draw = (now: number) => {
    this.frameId = 0
    if (this.suspended || document.hidden) {
      return
    }
    const elapsed = (now - this.previousTime) / 1000
    if (!this.view.reduced && elapsed < (this.renderer.mode === 'canvas' ? 0.031 : 0.015)) {
      this.invalidate()
      return
    }
    const delta = Math.min(elapsed, 0.08)
    this.previousTime = now
    if (!this.view.reduced) {
      this.time += delta
    }
    this.view.update(delta, this.animate)
    if (this.pointer && this.hovering !== null && !this.nearHover(this.pointer.x, this.pointer.y)) {
      this.hover(null)
    }
    this.renderer.draw(this.time, this.hovering, this.selected)
    this.markers.update(this.hovering, this.selected)
    if (this.selected !== null) {
      this.connections.draw(this.view, this.selected)
    }
    const scale = Math.round(this.view.pose.zoom * 100)
    if (this.lastScale !== scale) {
      get('scale').textContent = scale + '%'
      get<HTMLButtonElement>('out').disabled = scale <= Math.round(MIN_ZOOM * 100)
      get<HTMLButtonElement>('in').disabled = scale >= MAX_ZOOM * 100
      this.lastScale = scale
    }
    if (!this.view.reduced) {
      this.invalidate()
    }
  }

  capture() {
    this.view.update(0, false)
    this.renderer.draw(this.time, null, null)
    capture(this.canvas)
  }

  suspend(on: boolean) {
    this.suspended = on
    this.markers.invalidate()
    this.invalidate()
  }

  filter(items: Anime[]) {
    this.visible = new Set(items.map(item => this.index.get(item)!))
    this.renderer.filter(this.visible)
    this.markers.filter(this.visible)
    this.view.reset(this.visible, true)
    this.moved()
  }

  select(item: Anime | null, related: Relation[] = []) {
    this.selected = item ? this.index.get(item) ?? null : null
    const links = related.map(link => ({ ...link, index: this.index.get(link.item)! }))
    this.view.select(this.selected, links.map(link => link.index))
    this.connections.set(links, this.open)
    this.moved()
  }

  zoom(factor: number) {
    this.view.zoom(factor)
    this.moved()
  }

  reset() {
    this.view.reset(this.visible)
    this.moved()
  }
}

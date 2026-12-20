import type { View } from './view'

export interface Pointer {
  x: number
  y: number
}

export const PICK_RADIUS = 13
const TOUCH_RADIUS = 23

export interface Controls {
  locate(x: number, y: number, radius: number): number | null
  hover(pointer: Pointer | null): void
  choose(index: number | null): void
  move(): void
}

export function track(canvas: HTMLCanvasElement, view: View, controls: Controls) {
  const touches = new Map<number, Pointer>()
  let start: Pointer | null = null
  let pressed: number | null = null
  let dragged = false
  const position = (event: PointerEvent) => ({ x: event.clientX, y: event.clientY })
  const span = (a: Pointer, b: Pointer) => Math.hypot(a.x - b.x, a.y - b.y)

  canvas.addEventListener('contextmenu', event => event.preventDefault())
  canvas.addEventListener('pointerdown', event => {
    if (touches.size === 0) {
      start = position(event)
      dragged = false
      // The disc keeps moving while a click or a tap is held.
      const radius = event.pointerType === 'touch' ? TOUCH_RADIUS : PICK_RADIUS
      pressed = controls.locate(start.x, start.y, radius)
    } else {
      dragged = true
    }
    touches.set(event.pointerId, position(event))
    canvas.setPointerCapture(event.pointerId)
  })

  canvas.addEventListener('pointermove', event => {
    const point = position(event)
    const last = touches.get(event.pointerId)
    if (!last || !start) {
      if (event.pointerType !== 'touch') {
        controls.hover(point)
      }
      return
    }
    touches.set(event.pointerId, point)
    if (!dragged && span(start, point) < 4) {
      return
    }
    dragged = true
    controls.move()
    const dx = point.x - last.x
    const dy = point.y - last.y
    const second = [...touches.values()].find(other => other !== point)
    if (second) {
      const factor = span(point, second) / Math.max(1, span(last, second))
      view.zoom(factor, (point.x + second.x) / 2, (point.y + second.y) / 2)
      view.drag(dx / 2, dy / 2, true)
    } else {
      view.drag(dx, dy, event.shiftKey || event.buttons === 2)
    }
  })

  function release(event: PointerEvent) {
    touches.delete(event.pointerId)
    if (!touches.size) {
      start = null
      pressed = null
    }
  }

  canvas.addEventListener('pointerup', event => {
    const point = position(event)
    if (start && !dragged && span(start, point) < 5 && event.button === 0) {
      controls.choose(pressed)
    }
    release(event)
  })
  canvas.addEventListener('pointercancel', release)
  canvas.addEventListener('lostpointercapture', release)
  canvas.addEventListener('pointerleave', () => controls.hover(null))
  canvas.addEventListener('wheel', event => {
    if (!event.ctrlKey && !event.shiftKey) {
      return
    }
    event.preventDefault()
    const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 18 : 1
    const rate = event.ctrlKey ? 0.009 : 0.0016
    view.zoom(Math.exp(-(event.deltaY || event.deltaX) * unit * rate), event.clientX, event.clientY)
    controls.move()
  }, { passive: false })
}

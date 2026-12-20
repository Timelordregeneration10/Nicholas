import { element } from './ui'
import type { createStage } from './scene/stage'
import still from './art/portrait.webp'

type DrawStudy = ReturnType<typeof createStage>['study']

const MAX_TURN = 26
const KEY_STEP = 4
const IDLE_FRAME = 1000 / 30

// Only the design page has a second view. The other pages keep their normal
// swipe gestures, and we return the canvas before resuming the story clock.
export function initStudy(canvas: HTMLCanvasElement, getDraw: () => DrawStudy | undefined,
  reduced: MediaQueryList, restoreLayout: () => void) {
  const tabs = element('#portrait-tabs')
  const sheet = element('#portrait-tabs button:first-child')
  const model = element('#portrait-tabs button:last-child')
  const frame = element('#portrait-view')
  const image = element('#artbook img')
  const caption = element('#artbook figcaption')
  const anchor = document.createComment('portrait')
  let draw: DrawStudy | undefined
  let drag: PointerEvent | undefined
  let startAngle = 0
  let angle = 0
  let frameId = 0
  let last = 0
  let elapsed = 0
  let dirty = true
  let title = ''

  function schedule() {
    if (!frameId && draw) {
      frameId = requestAnimationFrame(render)
    }
  }

  function render(now: number) {
    frameId = 0
    if (!draw || frame.clientWidth === 0 || frame.clientHeight === 0) {
      return
    }
    if (dirty || now - last >= IDLE_FRAME - 1) {
      const delta = Math.max(0, Math.min(now - last, 100))
      elapsed += reduced.matches ? 0 : delta / 1000
      last = now
      dirty = false
      draw(frame.clientWidth, frame.clientHeight, angle, elapsed)
    }
    if (!reduced.matches) {
      schedule()
    }
  }

  function rotate(value: number) {
    angle = Math.max(-MAX_TURN, Math.min(MAX_TURN, value))
    frame.setAttribute('aria-valuenow', String(Math.round(angle)))
    dirty = true
    schedule()
  }

  function select(active: boolean) {
    const showing = !frame.hidden
    if (active === showing) {
      return
    }
    sheet.setAttribute('aria-pressed', String(!active))
    model.setAttribute('aria-pressed', String(active))
    image.hidden = active
    frame.hidden = !active
    if (active) {
      title = caption.textContent ?? ''
      draw = getDraw()
      if (draw) {
        canvas.replaceWith(anchor)
        frame.append(canvas)
        caption.textContent = '绮罗罗·伯恩斯坦　/　左右拖动旋转'
        frame.focus({ preventScroll: true })
        elapsed = 0
        last = performance.now()
        rotate(0)
      } else {
        const portrait = new Image()
        portrait.src = still
        portrait.alt = '绮罗罗手握烤肉的半身像'
        frame.append(portrait)
        caption.textContent = '绮罗罗·伯恩斯坦　/　半身立绘'
      }
      return
    }
    cancelAnimationFrame(frameId)
    frameId = 0
    drag = undefined
    caption.textContent = title
    if (draw) {
      draw = undefined
      anchor.replaceWith(canvas)
      restoreLayout()
    } else {
      frame.replaceChildren()
    }
  }

  sheet.addEventListener('click', () => select(false))
  model.addEventListener('click', () => select(true))
  frame.addEventListener('pointerdown', event => {
    if (draw && event.isPrimary && event.button === 0) {
      event.stopPropagation()
      frame.setPointerCapture(event.pointerId)
      drag = event
      startAngle = angle
    }
  })
  frame.addEventListener('pointermove', event => {
    if (drag?.pointerId === event.pointerId) {
      rotate(startAngle + (event.clientX - drag.clientX) / frame.clientWidth * MAX_TURN * 2)
    }
  })
  frame.addEventListener('lostpointercapture', () => {
    drag = undefined
  })
  frame.addEventListener('keydown', event => {
    const { key } = event
    if (key === 'ArrowLeft' || key === 'ArrowRight' || key === 'Home') {
      event.preventDefault()
      event.stopPropagation()
      rotate(key === 'Home' ? 0 : angle + (key === 'ArrowLeft' ? -KEY_STEP : KEY_STEP))
    }
  })
  frame.addEventListener('dblclick', () => rotate(0))

  const resize = () => {
    dirty = true
    schedule()
  }
  new ResizeObserver(resize).observe(frame)
  canvas.addEventListener('webglcontextrestored', resize)
  reduced.addEventListener('change', resize)

  function reset(available: boolean) {
    select(false)
    tabs.hidden = !available
    if (available && getDraw()) {
      frame.tabIndex = 0
      frame.setAttribute('role', 'slider')
      frame.setAttribute('aria-label', '旋转绮罗罗的半身像')
      frame.setAttribute('aria-valuemin', String(-MAX_TURN))
      frame.setAttribute('aria-valuemax', String(MAX_TURN))
    }
  }
  return { reset, show: () => select(true) }
}

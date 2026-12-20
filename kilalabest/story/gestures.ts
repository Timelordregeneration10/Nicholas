type Controls = {
  position(): number
  onMap(): boolean
  inGalaxy(): boolean
  steer(delta: number, fresh: boolean): boolean
  scroll(x: number): void
}

type Finger = { x: number; y: number; axis?: 'x' | 'y' }
const gestureGap = 130

export function gestures(controls: Controls) {
  let finger: Finger | undefined
  let lastWheel = -Infinity
  let lastDelta = 0
  let decelerating = false
  let nativeStart = false

  // After native panning takes over, scroll events can keep arriving long
  // after touchend. Only a physical input can mark a new gesture.
  function takeNativeStart() {
    const start = nativeStart
    nativeStart = false
    return start
  }

  function apply(delta: number, sideways: boolean, start: boolean) {
    if (document.querySelector('dialog[open]') || document.documentElement.classList.contains('reading')) {
      return false
    }
    const span = sideways ? Math.min(innerHeight, innerWidth * .72) : innerHeight
    const amount = delta / Math.max(1, span)
    if (controls.steer(amount, start)) {
      return true
    }
    // The map uses the same route as vertical travel. A horizontal drag
    // should reach the exact same cover on both sides of a resize.
    if (sideways) {
      controls.scroll(controls.position() + amount)
    }
    return sideways
  }

  window.addEventListener('wheel', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey) {
      return
    }
    const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY)
    if (horizontal && controls.inGalaxy()) {
      if (event.cancelable) {
        event.preventDefault()
      }
      return
    }
    const sideways = controls.onMap() && horizontal
    const units = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1
    const delta = (sideways ? event.deltaX : event.deltaY) * units
    const renewed = decelerating && Math.abs(delta) > Math.abs(lastDelta) * 1.6 + 8
    const start = event.timeStamp - lastWheel > gestureGap || renewed
    decelerating = !start && Math.abs(delta) < Math.abs(lastDelta)
    lastWheel = event.timeStamp
    lastDelta = delta
    // A non-cancelable wheel normally produces a scroll event. During
    // touch playback the page is locked, so the delta is our only input.
    const native = !event.cancelable && !sideways && !document.documentElement.classList.contains('touch-playback')
    nativeStart = start && native
    if (native) {
      return
    }
    const handled = apply(delta, sideways, start)
    if (handled && event.cancelable) {
      event.preventDefault()
    }
  }, { passive: false })

  window.addEventListener('touchstart', event => {
    nativeStart = event.touches.length === 1
    const touch = event.touches[0]
    finger = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : undefined
  }, { passive: true })
  window.addEventListener('touchmove', event => {
    if (!finger || event.touches.length !== 1 || event.defaultPrevented) {
      return
    }
    const { clientX: x, clientY: y } = event.touches[0]
    const dx = finger.x - x
    const dy = finger.y - y
    const rotating = !finger.axis && controls.inGalaxy()
    if (Math.max(Math.abs(dx), Math.abs(dy)) < (rotating ? 6 : 1)) {
      return
    }
    if (rotating && Math.abs(dx) > Math.abs(dy)) {
      finger = undefined
      nativeStart = false
      return
    }
    const axis = finger.axis ?? (controls.onMap() && Math.abs(dx) > Math.abs(dy) ? 'x' : 'y')
    const sideways = axis === 'x'
    if (event.cancelable && apply(sideways ? dx : dy, sideways, !finger.axis)) {
      nativeStart = false
      event.preventDefault()
    }
    finger = { x, y, axis }
  }, { passive: false })

  function release() {
    finger = undefined
  }
  window.addEventListener('touchend', release, { passive: true })
  window.addEventListener('touchcancel', release, { passive: true })
  return { takeNativeStart }
}

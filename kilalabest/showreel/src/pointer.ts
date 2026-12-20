import { clamp, damp, type Point } from './math'

export interface Sample extends Point {
  time: number
  begin: boolean
  tap: boolean
}

export class Pointer {
  readonly tip = { x: 0, y: 0 }
  readonly camera = { x: 0, y: 0 }
  private active = false
  private samples: Sample[] = []
  presence = 0
  speed = 0

  track(event: PointerEvent) {
    if (!event.isPrimary) {
      return
    }
    const coalesced = event.getCoalescedEvents?.()
    for (const sample of coalesced?.length ? coalesced : [event]) {
      const x = 2 * sample.clientX / innerWidth - 1
      const y = 1 - 2 * sample.clientY / innerHeight
      const distance = Math.hypot((x - this.tip.x) * innerWidth, (y - this.tip.y) * innerHeight)
      if (this.active) {
        this.speed = Math.max(this.speed, clamp(distance / 60))
      }
      this.tip.x = x
      this.tip.y = y
      this.samples.push({
        x,
        y,
        begin: !this.active,
        tap: event.type === 'pointerdown',
        time: sample.timeStamp,
      })
      this.active = true
    }
  }

  release() {
    this.active = false
  }

  update(now: number, time: number, dt: number, reduced: boolean) {
    const weight = this.active && !reduced ? 1 : 0
    this.camera.x = reduced ? 0 : damp(this.camera.x, this.tip.x * weight, 5.4, dt)
    this.camera.y = reduced ? 0 : damp(this.camera.y, this.tip.y * weight, 5.4, dt)
    this.presence = reduced ? 0 : damp(this.presence, weight, 17, dt)
    this.speed *= Math.exp(-dt * 6.8)
    const samples = this.samples
    this.samples = []
    for (const point of samples) {
      point.time = time - clamp((now - point.time) / 1000, 0, dt)
    }
    return samples
  }
}

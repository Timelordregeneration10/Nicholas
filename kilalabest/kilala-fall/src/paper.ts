import { stills } from '../../story/stills'
import { sample, stops } from '../../story/timeline'
import type { Shot } from './shot'
import { randomSequence, smooth } from './timeline'

const frames = [
  [0, stops.bloom], [1, 4.2], [2, 6], [3, 7.35], [4, 8.14], [5, 8.7],
  ['landing', stops.landing], [6, 9.43], [7, 9.83], [8, 10.08], [9, 10.46],
] as const

export async function paper(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d')!
  const { current, ready: decoded } = await stills(frames.map(([id]) => id), true)
  let displayed: HTMLImageElement[] = []
  const cues = frames.map(([, x]) => sample(x).fall)
  const random = randomSequence(39)
  const pollen = Array.from({ length: 54 }, () => ({
    x: random(), y: random(), depth: .4 + .6 * random(), phase: Math.PI * 2 * random(),
  }))
  let last = -1
  function frameAt(t: number) {
    const index = cues.filter(cue => t >= cue).length - 1
    const next = cues[index + 1]
    const blend = next === undefined ? 0 : smooth(Math.max(cues[index], next - 1.1), next, t)
    return { index, blend }
  }
  function ready(t: number) {
    const { index, blend } = frameAt(t)
    return decoded(index) && (blend === 0 || decoded(index + 1))
  }
  function resize() {
    canvas.width = innerWidth
    canvas.height = innerHeight
    last = -1
  }
  function render({ t, clock, ground, rush }: Shot, dt: number) {
    const air = dt > 0 ? Math.max(ground, rush) : 0
    const images = current()
    if (t === last && !air && displayed === images) {
      return
    }
    displayed = images
    last = t
    const { index, blend } = frameAt(t)
    const { width, height } = canvas
    const scale = Math.max(width / images[0].width, height / images[0].height)
    const w = images[0].width * scale
    const h = images[0].height * scale
    const left = (width - w) / 2
    const top = (height - h) / 2
    context.globalAlpha = 1
    context.drawImage(images[index], left, top, w, h)
    if (blend > 0) {
      context.globalAlpha = blend
      context.drawImage(images[index + 1], left, top, w, h)
    }
    if (air) {
      context.fillStyle = '#fff6c1'
      for (const mote of pollen) {
        const drift = clock * mote.depth
        const x = mote.x + .034 * Math.sin(mote.phase + drift)
        const y = mote.y - drift * (.036 + rush * .18)
        const pulse = .5 + .5 * Math.cos(mote.phase + 2.4 * drift)
        context.globalAlpha = air * (.12 + .77 * pulse)
        context.beginPath()
        context.arc(width * x, height * (y - Math.floor(y)), mote.depth * (1 + 1.6 * pulse), 0, 2 * Math.PI)
        context.fill()
      }
    }
  }
  return { resize, render, ready, warmup: resize, dispose: () => { canvas.width = 0 } }
}

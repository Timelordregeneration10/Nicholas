import { webgl } from './webgl'
import { flat } from './flat'
import type { View } from './view'

export interface SkyRenderer {
  mode: 'webgl' | 'canvas'
  ready: Promise<void>
  resize(): void
  filter(visible: Set<number>): void
  draw(time: number, hover: number | null, selected: number | null): void
  dispose(): void
}

export function skyRenderer(canvas: HTMLCanvasElement, view: View) {
  const context = canvas.getContext('webgl2', {
    alpha: false, antialias: false, powerPreference: 'high-performance',
  })
  return context ? webgl(canvas, context, view) : flat(canvas, view)
}

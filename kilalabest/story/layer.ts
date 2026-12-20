import { toggleSound, type Track } from './sound'
import type { Sample, Scene } from './timeline'

export const siteTitle = document.title

export type Frame = Sample & {
  dt: number
  destination: number
  time: number
  reduced: boolean
  resized: boolean
  dx: number
  pointer: { x: number, y: number }
}

export interface Player {
  sound?: Track
  preload?(report: (fraction: number) => void): Promise<void>
  ready?(x: number): boolean
  draw(frame: Frame): void
  sleep?(): void
  dispose?(): void
  step?(direction: number): void
}

export function seek(x: number) {
  window.dispatchEvent(new CustomEvent('journey-seek', { detail: x }))
}

// Shadow roots keep the original controls, CSS and SVG identifiers local.
// The host, scroll position and animation clock all belong to the portfolio.
export function mount(name: Scene, markup: string, css: string) {
  const host = document.getElementById(name)!
  const root = host.shadowRoot ?? host.attachShadow({ mode: 'open' })
  const style = document.createElement('style')
  style.textContent = css
  const body = document.createElement('div')
  body.className = 'page'
  body.innerHTML = markup
  root.replaceChildren(style, body)
  root.querySelector('#sound')?.addEventListener('click', toggleSound)
  return { root, body, host }
}

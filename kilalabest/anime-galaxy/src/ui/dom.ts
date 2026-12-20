import { root } from '../page'
import {
  ArrowDownWideNarrow, ArrowRight, ArrowUpRight, AudioLines, ChevronDown, ChevronLeft,
  ChevronRight, CircleHelp, createElement, Eye, EyeOff, LayoutGrid, Maximize, Minimize, Minus,
  Orbit, Pause, Play, Plus, Scan, Search, Shuffle, SlidersHorizontal, Star,
  Tags, Telescope, X,
} from 'lucide'
import { avatarBase, coverBase } from '../data/media'

const glyphs = {
  ArrowDownWideNarrow, ArrowRight, ArrowUpRight, AudioLines, ChevronDown, ChevronLeft,
  ChevronRight, CircleHelp, Eye, EyeOff, LayoutGrid, Maximize, Minimize, Minus, Orbit, Pause, Play,
  Plus, Scan, Search, Shuffle, SlidersHorizontal, Star, Tags, Telescope, X,
}
export type Glyph = keyof typeof glyphs

export function get<T extends HTMLElement = HTMLElement>(id: string) {
  const node = root.getElementById(id)
  if (!node) {
    throw new Error(`Missing #${id}`)
  }
  return node as T
}

export function element<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className = '',
  text = '',
) {
  const el = document.createElement(tag)
  if (className) {
    el.className = className
  }
  if (text) {
    el.textContent = text
  }
  return el
}

export function icon(name: Glyph) {
  const svg = createElement(glyphs[name])
  svg.setAttribute('aria-hidden', 'true')
  return svg
}

export function hydrateIcons() {
  for (const placeholder of root.querySelectorAll<HTMLElement>('[data-icon]')) {
    placeholder.replaceWith(icon(placeholder.dataset.icon as Glyph))
  }
}

export function iconButton(id: string, glyph: Glyph, title: string) {
  const button = get(id)
  button.setAttribute('aria-label', title)
  button.title = title
  button.replaceChildren(icon(glyph))
}

export function pressed(el: HTMLElement, on: boolean) {
  el.setAttribute('aria-pressed', String(on))
}

export const countLabel = (n: number) => n.toLocaleString('en-US')

export function poster(file: string, title: string, avatar = false) {
  const img = element('img')
  img.alt = title
  img.draggable = false
  img.decoding = 'async'
  img.referrerPolicy = 'no-referrer'
  img.onerror = () => {
    img.hidden = true
  }
  img.src = (avatar ? avatarBase : coverBase) + file
  return img
}

let noticeTimer = 0
export function notify(text: string) {
  const notice = get('notice')
  clearTimeout(noticeTimer)
  notice.textContent = text
  notice.hidden = false
  noticeTimer = window.setTimeout(() => {
    notice.hidden = true
  }, 2600)
}

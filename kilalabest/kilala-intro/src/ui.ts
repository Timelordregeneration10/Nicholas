import { CARD_START, TITLE_AT, clamp, projectReveal, range, type Transition } from './motion'

export function element<T extends HTMLElement = HTMLElement>(selector: string): T {
  const node = document.querySelector<T>(selector)
  if (!node) {
    throw new Error('Cannot find ' + selector)
  }
  return node
}

const loader = element('#loader')
const meter = element('.meter')
const fill = element('.fill')
const percent = element('#percent')
const file = element('#file')
const prompt = element('#enable-audio')
const frame = element('#frame')
const progress = element('.progress')
const replay = element('#replay')
const landing = element('#landing')
const scroll = element('#scroll')
const words = document.querySelectorAll<HTMLElement>('.word')
const project = element('#project')
const lines = document.querySelectorAll<HTMLElement>('#project-title > span')
const sequence = element('.sequence')
const media = element('.clubroom')
const captions = document.querySelectorAll<HTMLElement>('#trailer .caption, #character .caption')
const skip = element('#skip')
const thumb = element('.scroll-thumb')
const article = element('#club-copy')
const root = document.documentElement

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
const TYPING_RATE = 76
const GLYPH_INTERVAL = 0.04
const SCAN_LABELS = [
  'KIRARA BERNSTEIN / PORTRAIT',
  'AFTER SCHOOL / CLUBROOM',
  'KIRARA BERNSTEIN / EXPRESSIONS',
  'FALL INTO BLOOM / POSTER',
]

function makeDecoder(node: HTMLElement, scramble = true) {
  const copy = node.textContent?.trim().replace(/\s+/g, ' ') ?? ''
  node.setAttribute('aria-label', copy)
  let previous = -1
  return (seconds: number) => {
    const count = Math.floor(Math.max(0, seconds) * TYPING_RATE)
    const visible = Math.min(copy.length, count)
    if (visible === previous) {
      return
    }
    previous = visible
    const changing = scramble ? Math.min(visible, Math.floor(seconds / GLYPH_INTERVAL) % 3) : 0
    if (visible === copy.length || visible === 0 || changing <= 0) {
      node.textContent = copy.slice(0, visible)
      return
    }
    const text = copy.slice(0, visible - changing)
    let tail = ''
    for (let i = 0; i < changing; i++) {
      tail += GLYPHS[(count * 5 + i * 17) % GLYPHS.length]
    }
    node.textContent = text + tail
  }
}

const brand = element('#brand-copy')
const brandText = makeDecoder(brand)
const clubText = makeDecoder(article)
const captionText = Array.from(captions, node => makeDecoder(node, false))
let projectEntered = -1
let unlocked = false

function alpha(node: HTMLElement, value: number) {
  node.style.opacity = value.toFixed(4)
}

export function updateLoader(amount: number, elapsed: number, fade: number, phase?: string) {
  const value = Math.floor(amount * 100)
  if (percent.textContent !== String(value)) {
    percent.textContent = String(value)
    meter.setAttribute('aria-valuenow', String(value))
  }
  fill.style.transform = 'scaleX(' + amount + ')'
  const index = Math.max(0, Math.floor((elapsed - 0.85) / 0.34) + 1)
  const label = '雷绮罗姆 / ' + (phase ?? SCAN_LABELS[index % SCAN_LABELS.length])
  if (file.textContent !== label) {
    file.textContent = label
  }
  alpha(loader, 1 - fade)
  loader.hidden = fade >= 1
}

export function resetIntro() {
  unlocked = false
  root.classList.add('loading')
  frame.inert = true
  skip.hidden = false
  updateLoader(0, 0, 0)
}

export function fail(message: string, error: unknown) {
  console.error(message, error)
  element('#story').inert = true
  root.classList.add('loading')
  loader.hidden = false
  loader.style.opacity = '1'
  meter.hidden = true
  prompt.hidden = true
  skip.hidden = true
  const notice = element('.failure')
  notice.hidden = false
  element('.failure p').textContent = message
  element('.failure button').onclick = () => location.reload()
}

function setRise(node: HTMLElement, amount: number) {
  alpha(node, amount)
  node.style.transform = 'translateY(' + (10 * (1 - amount)) + 'vh)'
}

function showProject(p: number, clock: number, reduced: boolean) {
  project.style.visibility = p >= CARD_START ? 'visible' : 'hidden'
  project.style.setProperty('--rules', String(1 - (1 - range(p, 0.8, 0.2)) ** 2))
  project.inert = p < 0.93
  if (p < CARD_START) {
    projectEntered = -1
  } else if (projectEntered < 0) {
    projectEntered = clock
  }
  const age = projectEntered < 0 ? 0 : clock - projectEntered
  const first = projectReveal(p, CARD_START)
  setRise(sequence, first)
  setRise(lines[0], first)
  setRise(lines[1], projectReveal(p, 0.75))
  setRise(media, projectReveal(p, 0.8))
  alpha(article, projectReveal(p, CARD_START, 0.2))
  clubText(reduced ? 10 : (age - 0.25) * 1.2)
  captions.forEach((node, index) => {
    const delay = index === 0 ? 0.3 : 0.55
    alpha(node, range(p, 0.94, 0.04) * (reduced ? 1 : range(age, delay, 0.06)))
    captionText[index](reduced ? 10 : (age - delay) * 2)
  })
}

export function display(time: number, p: number, scene: Transition, clock: number, reduced: boolean) {
  const ready = time >= TITLE_AT
  if (ready && !unlocked) {
    unlocked = true
    root.classList.remove('loading')
    skip.hidden = true
    frame.inert = false
  }
  landing.inert = !ready || p > 0.36
  alpha(landing, scene.heroText)
  const age = time - TITLE_AT
  words.forEach((word, index) => {
    const elapsed = age - index * 0.1
    const offset = elapsed < 2 ? -20 * 2 ** (-Math.max(0, elapsed) * 5) : 0
    alpha(word, range(elapsed, 0, 0.06))
    word.style.transform = 'translateX(' + offset + 'rem)'
  })
  brandText(age)
  alpha(brand, 1 - range(p, 0.12, 0.12))
  alpha(scroll, range(age, 0.45, 0.8))
  alpha(frame, range(time, 3.8, 0.65))
  frame.style.setProperty('--paper', (scene.frameInk * 100) + '%')
  frame.classList.toggle('paper', scene.frameInk > 0.5)
  frame.classList.toggle('started', p > 0.01)
  progress.style.width = (5.728 * p) + '%'
  alpha(replay, Math.max(range(time, 9.2, 0.16), range(p, 0, 0.1)))
  replay.style.visibility = time > 9.2 || p > 0 ? 'visible' : 'hidden'
  thumb.style.transform = 'translateY(' + (100 * clamp(p) + 30 * p) + '%)'
  showProject(p, clock, reduced)
}

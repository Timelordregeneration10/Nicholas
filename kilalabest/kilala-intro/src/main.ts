import { WebGLRenderer } from 'three'
import { initControls } from './controls'
import {
  CARD_START, OPENING_END, PRINT_END, STORY_LENGTH, TITLE_AT, damp, isStacked, opening, range, transition,
} from './motion'
import { loadArtwork } from './scene/assets'
import type { createPaperStage } from './scene/paper'
import { createPrinting } from './scene/printing'
import { createStage, sizeRenderer } from './scene/stage'
import { effect, initSound, suspendAudio, updateSound } from './sound'
import { initStudy } from './study'
import { display, element, fail, resetIntro, updateLoader } from './ui'

const canvas = element<HTMLCanvasElement>('#scene')
const card = element('#character')
const story = element('#story')
const thumb = element('.scroll-thumb')
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')
const REPLAY_LEAD = 1.36
const PRINT_LEAD = 2.4
const POINTER_RESPONSE = 3
const SCROLL_RESPONSE = 9

let start = performance.now() / 1000
const pointer = { x: 0, y: 0 }
const target = { x: 0, y: 0 }
let stage: ReturnType<typeof createStage> | Awaited<ReturnType<typeof createPaperStage>> | undefined
let drawPrint: ((time: number) => void) | undefined
let measured = 0
let begins = Infinity
let lastTime = start
let time = -1
let readingUntil = 0
let progress = 0
let destination = 0
let skipRequested = reduceMotion.matches
let dirty = true
let stopped = false
let pausedAt: number | undefined
let suspendedSeconds = 0
let lastDraw = 0
let frame = 0
let thumbTimer = 0
let height = innerHeight
let active = true

export function setActive(value: boolean) {
  if (active !== value) {
    active = value
    suspendAudio(!active || document.hidden)
    if (active) {
      progress = destination
      dirty = true
      requestFrame()
    }
  }
}

history.scrollRestoration = 'manual'
window.scrollTo(0, 0)

function requestFrame() {
  if (active && !frame && !stopped && pausedAt === undefined) {
    frame = requestAnimationFrame(render)
  }
}

function layout() {
  const box = story.getBoundingClientRect()
  height = box.height
  if (isStacked(box.width, height)) {
    pointer.x = pointer.y = target.x = target.y = 0
  }
  stage?.resize(box.width, height, card.getBoundingClientRect())
  dirty = true
  requestFrame()
}

function jump(to: number) {
  destination = to
  window.scrollTo(0, Math.round(to * height))
  requestFrame()
}

// Use the same clock for loading, the opening, facial animation and text.
// Hidden tabs and the open artbook must not advance any of those cues.
function clock() {
  return (pausedAt ?? performance.now() / 1000) - suspendedSeconds
}

function pause(value: boolean) {
  if (value && pausedAt === undefined) {
    pausedAt = performance.now() / 1000
  } else if (!value && pausedAt !== undefined) {
    suspendedSeconds += performance.now() / 1000 - pausedAt
    pausedAt = undefined
    dirty = true
    requestFrame()
  }
}

function replay() {
  resetIntro()
  start = clock()
  begins = start + REPLAY_LEAD
  skipRequested = false
  time = -1
  readingUntil = 0
  progress = 0
  pointer.x = pointer.y = target.x = target.y = 0
  dirty = true
  updateSound(time, false)
  jump(0)
}

function skip() {
  skipRequested = true
  dirty = true
  requestFrame()
}

function onScroll() {
  if (time < TITLE_AT && scrollY === 0) {
    return
  }
  destination = Math.min(STORY_LENGTH, Math.max(0, scrollY / height))
  thumb.classList.add('scrolling')
  clearTimeout(thumbTimer)
  thumbTimer = window.setTimeout(() => thumb.classList.remove('scrolling'), 650)
  requestFrame()
}

function aim(x: number, y: number) {
  if (reduceMotion.matches || time < TITLE_AT || isStacked(innerWidth, height)) {
    return
  }
  target.x = x
  target.y = y
  requestFrame()
}

function render(timestamp: number) {
  frame = 0
  if (pausedAt !== undefined) {
    return
  }
  const now = timestamp / 1000 - suspendedSeconds
  const reading = lastTime < readingUntil
  const dt = Math.min(.1, Math.max(0, now - lastTime))
  lastTime = now
  const previous = time
  if (!stage && drawPrint && !skipRequested && begins === Infinity) {
    // Only borrow the opening when the remaining transfer is likely to
    // fit before the portrait turns. On slower links keep showing progress.
    const elapsed = now - start
    if (measured * (elapsed + PRINT_LEAD) >= elapsed) {
      begins = now
    }
  }
  if (stage && (skipRequested || (scrollY > 0 && time < TITLE_AT))) {
    begins = now - OPENING_END
    skipRequested = false
    destination = Math.min(STORY_LENGTH, scrollY / height)
  }
  time = now - begins
  const reduced = reduceMotion.matches

  if (previous < 0.5) {
    const elapsed = now - start
    const count = 0.55 * range(elapsed, 0.58, 0.07) + 0.45 * range(elapsed, 0.68, 0.47)
    const shown = time >= 0 ? 1 : Math.min(count, measured)
    updateLoader(shown, elapsed, range(time, 0.1, 0.27))
  }
  if (!stage || time < 0) {
    if (time >= 0) {
      drawPrint?.(time)
      updateSound(time, false)
    }
    requestFrame()
    return
  }

  const old = progress
  progress = reduced ? destination : damp(progress, destination, SCROLL_RESPONSE, dt)
  if (old < CARD_START && progress >= CARD_START) {
    readingUntil = reduced ? now : now + 3.2
    effect('sheen')
  }
  const moving = pointer.x !== target.x || pointer.y !== target.y
  pointer.x = reduced ? 0 : damp(pointer.x, target.x, POINTER_RESPONSE, dt)
  pointer.y = reduced ? 0 : damp(pointer.y, target.y, POINTER_RESPONSE, dt)

  const shot = transition(progress)
  // Always paint the first frame *after* the wipe, including a long or skipped frame.
  const live = stage.animated && !reduced
  const animate = live && now - lastDraw >= 1 / 30 - .001
  if (dirty || moving || old !== progress || previous < PRINT_END || animate) {
    const life = reduced ? 0 : Math.max(0, now - begins - TITLE_AT)
    stage.draw(opening(time), shot, pointer, life)
    lastDraw = now
  }
  if (dirty || previous < OPENING_END || old !== progress || reading) {
    display(time, progress, shot, now, reduced)
  }
  const typing = (time > TITLE_AT && time < TITLE_AT + 3.25 && progress < 0.4) ||
    (progress >= CARD_START && now > readingUntil - 2.65 && now < readingUntil - 0.65)
  updateSound(time, !reduced && typing)
  dirty = false

  if (live || time < OPENING_END || progress !== destination ||
    pointer.x !== target.x || pointer.y !== target.y || now < readingUntil) {
    requestFrame()
  }
}

async function startStory() {
  initSound()
  const study = initStudy(canvas, () => stage && 'study' in stage ? stage.study : undefined,
    reduceMotion, layout)
  const openArt = initControls(jump, skip, replay, pause, study.reset)
  requestFrame()
  const context = canvas.getContext('webgl2', {
    alpha: true,
    stencil: true,
    antialias: true,
    powerPreference: 'high-performance',
  })
  function report(value: number) {
    measured = value
  }
  if (context) {
    const { plates, artwork } = loadArtwork(report)
    const renderer = new WebGLRenderer({ canvas, context, alpha: true })
    renderer.autoClear = false
    renderer.setClearColor(0, 0)
    const printing = plates.then(([pattern, logo]) => {
      const paper = createPrinting(pattern, logo)
      drawPrint = seconds => {
        if (paper.viewport.x !== innerWidth || paper.viewport.y !== innerHeight) {
          sizeRenderer(renderer, innerWidth, innerHeight)
          paper.viewport.set(innerWidth, innerHeight)
        }
        renderer.clear()
        paper.background(renderer, opening(Math.min(seconds, PRINT_LEAD)))
      }
      return paper
    })
    const [art, print] = await Promise.all([artwork, printing])
    const portrait = createStage(renderer, art, print)
    if (!skipRequested) {
      await portrait.compile()
    }
    stage = portrait
    drawPrint = undefined
  } else {
    const { createPaperStage } = await import('./scene/paper')
    stage = await createPaperStage(canvas, report)
  }
  layout()
  // Warm the portrait without replacing a partially printed frame.
  if (!skipRequested) {
    stage.draw(opening(4.8), transition(0.85), pointer)
    stage.draw(opening(Math.max(0, Math.min(time, PRINT_LEAD))), transition(0), pointer)
  }
  measured = 1
  begins = begins === Infinity ? clock() : Math.max(begins, clock() - PRINT_LEAD)
  initInteraction()
  requestFrame()
  if (location.hash === '#portrait') {
    // Lay out the landing page first so closing the study returns to it.
    skipRequested = true
    requestAnimationFrame(() => {
      openArt('design')
      study.show()
    })
  }
}

function initInteraction() {
  window.addEventListener('resize', layout)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse' && !document.querySelector('dialog[open]')) {
      aim(event.clientX / innerWidth * 2 - 1, event.clientY / height * 2 - 1)
    }
  }, { passive: true })
  document.documentElement.addEventListener('pointerleave', () => aim(0, 0))
  reduceMotion.addEventListener('change', () => {
    skipRequested = reduceMotion.matches && time < OPENING_END
    target.x = target.y = 0
    dirty = true
    requestFrame()
  })
  canvas.addEventListener('webglcontextrestored', layout)
  window.addEventListener('pagehide', event => {
    if (!event.persisted) {
      stopped = true
      cancelAnimationFrame(frame)
      stage?.dispose()
    }
  })
}

export const introReady = startStory().catch(error => {
  stopped = true
  cancelAnimationFrame(frame)
  suspendAudio(true)
  stage?.dispose()
  fail('场景加载失败，请检查本地资源是否完整，或重新加载。', error)
})

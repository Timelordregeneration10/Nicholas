import { introSound } from '../kilala-intro/src/sound'
import { setActive, startIntro } from '../kilala-intro/src/main'
import { element } from '../kilala-intro/src/ui'
import { clamp } from '../lakeGoddess/src/motion'
import { Autoplay } from './autoplay'
import { gestures } from './gestures'
import { compactAssets, connection, measureConnection } from './network'
import { type Frame, type Player } from './layer'
import { keyboardStop, layers, lock, opacity, sample, scrollPosition, spans, stops, type Scene } from './timeline'
import { selectTrack, toggleSound } from './sound'
import './fonts.css'
import './style.css'

const loaders = {
  fall: () => import('../kilala-fall/src/main'),
  garden: () => import('../gardenGoddess/src/main'),
  works: () => import('../showreel/src/main'),
  keystone: () => import('./keystone'),
  stars: () => import('../anime-galaxy/src/main'),
  games: () => import('../game-hollowWurthering/src/main'),
  book: () => import('../drawing/src/main'),
}
// Prepare the next heavy shot during the preceding animation or reading stop.
const preloadAt: Record<Scene, number> = {
  fall: stops.home,
  garden: 5.2,
  works: stops.lake - 1,
  keystone: stops.garden,
  stars: stops.works + 2,
  games: stops.lake,
  book: stops.stars,
}
// Give the landing first use of the connection. Start the heavier chapters
// while the visitor is still reading the previous scene.
const compactPreload: Record<Scene, number> = {
  ...preloadAt,
  garden: 6.65,
  works: 15,
  stars: stops.works + 1,
  book: stops.floor,
}
const directory = element<HTMLDialogElement>('#directory')
const nav = element<HTMLButtonElement>('.journey-menu')
const waiting = element('#waiting')
const intro = element('#story')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const coarse = matchMedia('(pointer: coarse)')
const runway = element('.runway')
const autoplay = new Autoplay()
const pointer = { x: 0, y: 0 }
const aim = { x: 0, y: 0 }
const players = new Map<Scene, Player>()
const primed = new Set<Scene>()
const pending = new Map<Scene, Promise<void>>()
const failed = new Set<Scene>()
let visible = new Set<Scene>()
let height = innerHeight
let position = 0
let destination = 0
let previous = 0
let seconds = 0
let resized = true
let blockedAt = 0
let ready = false

function report(name: Scene, error: unknown) {
  console.error('Scene failed', name, error)
  failed.add(name)
}

// The gate is sequential so adjacent scenes reuse completed images. A scene
// stays mounted until its first visit, even when its normal cue is far away.
const opening = [
  { name: 'fall', label: 'FALL INTO BLOOM', weight: .27 },
  { name: 'garden', label: 'GARDEN & LAKE', weight: .40 },
  { name: 'works', label: 'UNDERWATER WORKS', weight: .26 },
  { name: 'keystone', label: 'KEYSTONE', weight: .01 },
  { name: 'stars', label: 'ANIGALAXY', weight: .06 },
] as const

async function preloadOpening(report: (fraction: number, label: string) => void) {
  measureConnection()
  let completed = 0
  try {
    for (const { name, label, weight } of opening) {
      const update = (progress: number) => report(completed + progress * weight, label)
      update(0)
      const module = await loaders[name]()
      const player = await module.start(stops.home, update)
      players.set(name, player)
      await player.preload?.(update)
      primed.add(name)
      completed += weight
    }
  } catch (error) {
    for (const player of players.values()) {
      player.dispose?.()
    }
    throw error instanceof Error ? error : new Error(String(error))
  }
}

// Enqueue the map before the eight book images, which share the same link.
async function prefetchEnding() {
  for (const name of ['games', 'book'] as const) {
    try {
      const module = await loaders[name]()
      module.prefetch()
    } catch (error) {
      console.warn('章节预取失败，进入场景时重试', name, error)
    }
  }
}

function load(name: Scene, x: number) {
  if (players.has(name) || pending.has(name) || failed.has(name)) {
    return
  }
  const promise = loaders[name]().then(module => module.start(x)).then(player => {
    players.set(name, player)
  }).catch(error => report(name, error)).finally(() => pending.delete(name))
  pending.set(name, promise)
}

function available(name: Scene, x: number) {
  const player = players.get(name)
  if (!player || failed.has(name)) {
    return false
  }
  try {
    return player.ready?.(x) ?? true
  } catch (error) {
    report(name, error)
    return false
  }
}

function syncScroll() {
  // WebKit truncates fractional offsets. Round only the scrollbar, so
  // its scroll event cannot look like a tiny backward gesture mid-shot.
  scrollTo(0, Math.round(destination * height))
}

function layout() {
  height = Math.max(1, innerHeight)
  runway.style.height = (stops.contact + 1) * height + 'px'
  syncScroll()
  resized = true
}

function setScroll(x: number) {
  destination = clamp(x, 0, stops.contact)
  syncScroll()
}

function move(x: number, direct = false) {
  autoplay.cancel()
  if (canPlay() && (!direct || x === stops.bloom)) {
    // A socket tap and a swipe seat the same key before the stones move.
    if (x === stops.stars && position >= stops.works && position <= lock.seat) {
      x = lock.seat
      autoplay.arrive(x, 1)
    } else {
      autoplay.arrive(x, Math.sign(x - position))
    }
  }
  setScroll(x)
}

function canPlay() {
  return ready && !reduced.matches && !document.hidden &&
    !document.documentElement.classList.contains('reading') && !directory.open
}

function steer(delta: number, fresh: boolean) {
  if (!canPlay()) {
    return false
  }
  const target = autoplay.input(destination, delta, fresh)
  if (target === undefined) {
    return false
  }
  if (target !== destination) {
    setScroll(target)
  }
  return true
}

const input = gestures({
  position: () => destination,
  inGalaxy: () => destination === stops.stars,
  onMap: () => destination >= stops.games && destination <= stops.drawings &&
    (destination <= stops.waves || autoplay.playing || destination === stops.drawings),
  steer,
  scroll: setScroll,
})

window.addEventListener('journey-seek', event => move((event as CustomEvent<number>).detail))
window.addEventListener('resize', layout)
window.addEventListener('scroll', () => {
  // Ignore our own scrollTo before snapping to an anchor.
  if (Math.abs(scrollY - destination * height) <= .51) {
    return
  }
  const at = scrollPosition(scrollY, height)
  const delta = at - destination
  if (Math.abs(delta) < 1.5 && steer(delta, input.takeNativeStart())) {
    setScroll(destination)
    return
  }
  autoplay.cancel()
  if (canPlay()) {
    autoplay.arrive(at, Math.sign(delta))
  }
  destination = at
}, { passive: true })
reduced.addEventListener('change', () => autoplay.cancel())
window.addEventListener('pointermove', event => {
  if (event.pointerType === 'mouse') {
    aim.x = event.clientX * 2 / innerWidth - 1
    aim.y = event.clientY * 2 / height - 1
  }
})
document.documentElement.onpointerleave = () => {
  aim.x = aim.y = 0
}

const menuLinks = directory.querySelectorAll<HTMLButtonElement>('nav [data-go]')
const chapterStarts = {
  home: stops.home,
  profile: spans.fall[0],
  bloom: 1.55,
  garden: spans.garden[0],
  rem: stops.lake,
  works: spans.works[0],
  stars: spans.stars[0],
  games: stops.eye,
  drawings: stops.book,
  contact: stops.contact - 1,
}
document.querySelectorAll('.burger').forEach(button => {
  button.addEventListener('click', () => {
    let current = menuLinks[0]
    for (const link of menuLinks) {
      if (position >= chapterStarts[link.dataset.go as keyof typeof chapterStarts]) {
        current = link
      }
      link.removeAttribute('aria-current')
    }
    current.setAttribute('aria-current', 'location')
  })
})

document.querySelectorAll<HTMLButtonElement>('[data-go]').forEach(button => {
  button.onclick = () => {
    directory.close()
    move(stops[button.dataset.go as keyof typeof stops], true)
  }
})

const keys = new Set(['PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'Home', 'End', ' '])
window.addEventListener('keydown', event => {
  const target = event.composedPath()[0]
  if (document.documentElement.classList.contains('reading') || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey ||
    document.querySelector('dialog[open]') || element('#stars').shadowRoot?.querySelector('dialog[open]') ||
    target instanceof HTMLInputElement || target instanceof HTMLSelectElement ||
    (event.key === ' ' && (target instanceof HTMLButtonElement || target instanceof HTMLAnchorElement))) {
    return
  }
  if (event.code === 'KeyM' && intro.inert && !event.repeat) {
    toggleSound()
    return
  }
  if (!keys.has(event.key) || document.documentElement.classList.contains('loading')) {
    return
  }
  event.preventDefault()
  const backward = ['PageUp', 'ArrowLeft', 'ArrowUp'].includes(event.key) || (event.key === ' ' && event.shiftKey)
  const direction = backward ? -1 : 1
  if (event.key === 'Home' || event.key === 'End') {
    move(event.key === 'Home' ? 0 : stops.contact)
  } else if (!autoplay.playing && position >= stops.works && position < spans.works[1] && visible.has('works')) {
    players.get('works')?.step?.(direction)
  } else {
    const target = keyboardStop(destination, direction)
    const delta = autoplay.playing ? direction * .36 : target - destination
    if (!steer(delta, !event.repeat)) {
      move(target)
    }
  }
})

// Keep the last complete frame on screen during a cold jump. Heavy scenes
// release their context outside the neighborhood of the current shot.
function prepare(x: number, now: number) {
  const next = new Set(layers.filter(name => opacity(name, x) > 0))
  // Two layers share the cut, but only the upper one is visible. A menu
  // jump to the garden should never have to download the entire descent.
  if (x === stops.garden) {
    next.delete('fall')
  } else if (x === stops.book) {
    next.delete('games')
  }
  const required = new Set(next)
  if (next.has('games') || (next.has('works') && x >= lock.seat)) {
    required.add('stars')
  }
  for (const name of required) {
    load(name, x)
  }
  const missing = [...required].find(name => !available(name, x))
  if (missing) {
    blockedAt ||= now
    waiting.hidden = now - blockedAt < 280
    const message = failed.has(missing)
      ? '场景载入失败，请刷新或从目录跳转' : 'Loading · ' + (element('#' + missing).ariaLabel ?? '湖底宝石')
    if (waiting.textContent !== message) {
      waiting.textContent = message
    }
    nav.hidden = false
    return
  }
  blockedAt = 0
  waiting.hidden = true
  const schedule = compactAssets() ? compactPreload : preloadAt
  for (const name of layers) {
    const [from, to] = spans[name]
    if (x >= from) {
      primed.delete(name)
    } else if (primed.has(name)) {
      continue
    }
    const player = players.get(name)
    const start = connection?.saveData ? from : schedule[name]
    const approaching = x < to || (x < to + 1.2 && destination < position)
    if (!connection?.saveData && x >= start && approaching) {
      load(name, x)
    } else if (!visible.has(name) && player?.dispose && (x < start - 2 || x > to + 5)) {
      player.dispose()
      players.delete(name)
      element('#' + name).shadowRoot?.replaceChildren()
    }
  }
  return next
}

function tick(now: number) {
  requestAnimationFrame(tick)
  if (!ready || document.hidden || document.documentElement.classList.contains('reading') ||
    document.querySelector('dialog[open]')) {
    previous = 0
    return
  }
  const dt = previous ? clamp((now - previous) / 1000, .001, .09) : 1 / 60
  const delta = destination - position
  const quiet = reduced.matches
  // Match the portrait's 30 fps while the preview is stationary. Scrolling
  // and the full-screen descent still use every animation frame.
  const flight = visible.has('fall') && position >= stops.bloom
  const continuous = !quiet && (autoplay.playing || flight || position >= stops.contact - 2.2)
  if (!continuous && previous && Math.abs(delta) < .0001 && !resized && now - previous < 32) {
    return
  }
  previous = now
  const instant = quiet || Math.abs(delta) > 3.6 || Math.abs(delta) < .0001
  // Do not let exponential smoothing crawl through the last few pixels
  // before a shot. Land exactly on the cut, then drive the same scrollbar.
  const playing = autoplay.playing && delta === 0
  const eased = Math.abs(delta) * (1 - Math.exp(-dt * 9))
  let step = eased
  if (autoplay.playing) {
    // Give the key time to sink from its hovering pose on a direct tap.
    const seating = destination === lock.seat && delta > 0
    step = seating ? dt * (lock.seat - stops.floor) / .86 : Math.max(eased, dt * 1.2)
  }
  let x = instant || step >= Math.abs(delta) ? destination : position + Math.sign(delta) * step
  if (playing) {
    x = autoplay.advance(destination, dt)
  }
  document.documentElement.classList.toggle('touch-playback', autoplay.playing && coarse.matches)
  const next = prepare(x, now)
  if (!next) {
    return
  }
  if (playing) {
    setScroll(x)
  }
  seconds += quiet ? 0 : dt
  for (const key of ['x', 'y'] as const) {
    pointer[key] = quiet ? 0 : pointer[key] + (aim[key] - pointer[key]) * (1 - Math.exp(-dt * 4))
  }
  const frame: Frame = {
    ...sample(x), dt, destination, time: seconds, reduced: quiet, resized, dx: x - position, pointer,
  }
  const inIntro = x < stops.bloom
  setActive(inIntro)
  intro.style.visibility = inIntro ? 'visible' : 'hidden'
  intro.style.opacity = inIntro ? '1' : '0'
  intro.inert = x >= chapterStarts.bloom
  nav.hidden = x < chapterStarts.bloom || (x > stops.book - .2 && x < stops.book + .3)
  for (const name of visible) {
    if (!next.has(name)) {
      players.get(name)?.sleep?.()
      const host = element('#' + name)
      host.inert = true
      // A caption with explicit visibility can survive its hidden parent.
      // Fade the whole stacking context, without changing canvas dimensions.
      host.style.visibility = 'hidden'
      host.style.opacity = '0'
    }
  }
  let track = inIntro ? introSound : undefined
  for (const name of next) {
    const host = element('#' + name)
    const alpha = opacity(name, x)
    if (!inIntro && name !== 'keystone' && alpha >= .5) {
      track = players.get(name)?.sound
    }
    host.style.visibility = 'visible'
    host.style.opacity = String(alpha)
    host.inert = name === 'keystone' || alpha < .6 || (name === 'stars' && frame.ui < .5) ||
      (name === 'works' && (x < stops.works - .1 || x > stops.floor + .6))
    try {
      players.get(name)!.draw({ ...frame, resized: resized || !visible.has(name) })
    } catch (error) {
      report(name, error)
    }
  }
  selectTrack(track)
  visible = next
  position = x
  resized = false
  document.body.dataset.position = x.toFixed(4)
}

function followLink() {
  if (location.hash.startsWith('#anime/')) {
    move(stops.stars, true)
  } else if (location.hash === '#/work') {
    if (!visible.has('works')) {
      move(stops.works)
    }
  } else if (location.hash.startsWith('#/work/') && !players.has('works')) {
    // Once mounted, the showreel's history handler seeks the exact work.
    move(stops.works)
  }
}

layout()
// Direct links and explicit data saving keep their targeted loading path.
const direct = location.hash === '#portrait' || location.hash.startsWith('#anime/') ||
  location.hash.startsWith('#/work')
const preload = direct || connection?.saveData ? undefined : preloadOpening
startIntro(preload).then(started => {
  if (!started) {
    return
  }
  if (primed.size) {
    prefetchEnding()
  } else {
    measureConnection()
  }
  ready = true
  followLink()
  window.addEventListener('hashchange', followLink)
  requestAnimationFrame(tick)
})

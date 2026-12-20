import { keyPose } from '../../story/key-path'
import { seek, siteTitle, type Player } from '../../story/layer'
import { between, releaseProgress, spans, stops } from '../../story/timeline'
import { clamp, ramp } from './math'
import { Journey } from './motion'
import { works } from './works'
import { createInterface, el } from './interface'
import { fullscreenControl } from './input'
import { href, routing } from './route'
import { soundControl } from './sound'
import { SandBed, revealFraction } from './lake/sand'
import { liftStart } from './lake/stones'
import { mooring } from './scene/camera'
import { flatWorld } from './scene/flat'
import { createWorld } from './scene'
import { Pointer } from './pointer'
import { body, host } from './page'

const journey = new Journey(works.length)
const floorStart = stops.floor - .26
const anchor = journey.last + (journey.floor - journey.last) * mooring.sink
const stride = (floorStart - stops.works) / journey.floor

function go(position: number) {
  seek(position === journey.floor ? stops.floor : stops.works + position * stride)
}

// A history jump can open a detail immediately, ahead of the scrollbar.
function galleryPosition(x: number) {
  return journey.inProject ? journey.position : (x - stops.works) / stride
}

export async function start(x = stops.works, report?: (fraction: number) => void): Promise<Player> {
  const bed = new SandBed(innerWidth / innerHeight)
  const pointer = new Pointer()
  const ui = createInterface({
    href,
    seek: go,
    open: (index, point) => routes.open(index, point),
    close: () => routes.close(),
  })
  const routes = routing(journey, () => go(journey.position), ui.project)
  const sound = soundControl()
  fullscreenControl()
  const canvas = el<HTMLCanvasElement>('#world')
  const entry = clamp(galleryPosition(x), 0, journey.last)
  const world = await createWorld(canvas, bed, entry, report).catch(error => {
    console.warn('使用平面预览', error)
    body.classList.add('flat')
    return flatWorld(canvas, bed, entry)
  })
  let sweep = -1
  let uncovered = false
  let stirring = 0
  const stage = el('#stage')
  function step(direction: number) {
    if (journey.inProject) {
      routes.close()
    } else if (journey.atFloor || journey.flight > 0) {
      seek(direction > 0 ? stops.stars : stops.works + anchor * stride)
    } else if (journey.position >= journey.last - .01 &&
      (direction > 0 ? journey.position < anchor - .01 : journey.position > anchor + .01)) {
      go(anchor)
    } else if (journey.position < .1 && direction < 0) {
      seek(stops.dive)
    } else {
      journey.step(direction)
      go(journey.target)
    }
  }

  el('#home').onclick = el('#again').onclick = () => {
    bed.reset()
    uncovered = false
    go(0)
  }
  el('#surface').onclick = () => go(journey.last)
  el('#brush').onclick = () => {
    if (!journey.atFloor) {
      go(journey.floor)
    }
    sweep = 0
  }
  const socket = el('#socket')
  socket.onclick = el('#release').onclick = () => seek(stops.stars)
  el('#next').onclick = el('#descend').onclick = () => step(1)
  el('#previous').onclick = () => step(-1)
  stage.onpointermove = stage.onpointerdown = event => {
    pointer.track(event)
    if (event.target instanceof Element && event.target.closest('button')) {
      bed.release()
      return
    }
    if (journey.nearBed && sweep < 0) {
      bed.stroke({ x: event.clientX / innerWidth, y: 1 - event.clientY / innerHeight }, event.type === 'pointerdown')
      stirring = 1
    }
  }
  stage.onpointerleave = stage.onpointercancel = stage.onpointerup = () => {
    pointer.release()
    bed.release()
  }
  stage.addEventListener('wheel', event => {
    if (journey.inProject && !event.ctrlKey) {
      event.preventDefault()
      routes.close()
    }
  }, { passive: false })
  window.addEventListener('keydown', event => {
    if (!host.inert && event.key === 'Escape') {
      routes.close()
    }
  })
  body.classList.add('ready')
  return {
    step,
    sound: sound.setEnabled,
    preload: world.preload,
    ready(x) {
      return world.ready(galleryPosition(x), journey.last)
    },
    draw({ x, destination, time, dt, reduced, resized }) {
      if (resized) {
        bed.resize(innerWidth / innerHeight)
        world.resize()
      }
      journey.immersion = between(x, spans.works[0], stops.works)
      const launch = releaseProgress(x)
      // A scripted wash only uncovers the bed while the gem is moving.
      // Rewinding it must bring the instruction back with the actual sand.
      journey.exposed = uncovered || launch > 0
      const position = Math.min(journey.floor, (x - stops.works) / stride)
        + (journey.end - journey.floor) * launch
      // On a history jump the camera may still be easing to the new card.
      // Only leave a detail when the visitor actually scrolls away.
      const cardPosition = stops.works + journey.position * stride
      if (journey.inProject && Math.abs(destination - cardPosition) > .12 * stride) {
        routes.close()
      }
      journey.seek(position, true)
      journey.update(dt, reduced)
      host.toggleAttribute('data-reading', journey.inProject)
      if (journey.nearBed) {
        // Keep a stable hit target around the floating gem as the camera
        // finishes its turn. The small idle drift stays inside this area.
        const target = keyPose(x, innerWidth / innerHeight, 0, 0, 0, true)
        socket.style.left = target.u * 100 + '%'
        socket.style.top = target.v * 100 + '%'
      }
      if (sweep >= 0 && journey.atFloor) {
        sweep = reduced ? 1 : Math.min(1, sweep + dt * 1.15)
        const px = .09 + .82 * ramp(sweep, 0, 1)
        if (reduced) {
          bed.stroke({ x: .09, y: .55 })
        }
        bed.stroke({ x: px, y: .55 + Math.sin(px * Math.PI * 2) * .1 })
        stirring = 1
      }
      if (sweep === 1 || (!journey.nearBed && destination !== stops.floor)) {
        sweep = -1
        bed.release()
      }
      bed.update(dt)
      const revealed = clamp(bed.cleared / (revealFraction * clamp(innerWidth / innerHeight * 1.4, .62, 1)))
      if (revealed >= 1) {
        uncovered = true
        journey.exposed = true
      }
      if ((journey.flight >= liftStart || journey.sink < .7) && (uncovered || bed.cleared > 0)) {
        bed.reset()
        uncovered = false
      }
      stirring *= Math.exp(-dt * 5)
      sound.update(journey, stirring, dt)
      const samples = pointer.update(performance.now(), time, dt, reduced)
      const frame = {
        width: innerWidth, height: innerHeight, dt, time, reduced, pointer: pointer.camera, journey,
      }
      body.style.setProperty('--interface', String(ramp(x, 26.62, stops.works)))
      world.draw(frame, ui.update(frame, revealed), pointer, samples)
    },
    sleep() {
      host.removeAttribute('data-reading')
      if (journey.inProject) {
        routes.close()
        journey.update(1, true)
        if (!location.hash.startsWith('#anime/')) {
          document.title = siteTitle
        }
      }
    },
  }
}

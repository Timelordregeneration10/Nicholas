import { smooth } from '@lake/motion'
import { sample, spans, stops, waterCamera } from '../../story/timeline'
import { mount, type Player } from '../../story/layer'
import { createMusic } from './music'
import { captions } from './playback'
import { compose } from './story'
import { createWorld } from './world'
import markup from './view.html?raw'
import css from './style.css?inline'

export async function start(x = 0): Promise<Player> {
  const { root } = mount('garden', markup, css)
  const canvas = root.querySelector('canvas')!
  const progress = sample(x).garden
  const world = canvas.getContext('webgl2', { alpha: false, powerPreference: 'high-performance' })
    ? await createWorld(canvas, progress)
    : (await import('./fallback')).createFallback(canvas, progress)
  const display = captions(root)
  const sound = root.querySelector<HTMLButtonElement>('#sound')!
  const audio = createMusic(sound)
  let lastTouch = 0
  canvas.onpointerdown = event => {
    const x = event.clientX / innerWidth
    if (world.touch(x, event.clientY / innerHeight, 1.38)) {
      audio.chime(x)
    }
  }
  canvas.onpointermove = event => {
    if (event.pointerType === 'mouse' && event.timeStamp - lastTouch > 155) {
      world.touch(event.clientX / innerWidth, event.clientY / innerHeight, .41)
      lastTouch = event.timeStamp
    }
  }
  let previous = 0
  return {
    preload: world.preload,
    ready: x => world.ready(sample(x).garden),
    draw({ x, garden, time, pointer, dt, reduced, resized, vanish, dive, impact }) {
      if (resized) {
        world.resize()
        previous = garden
      }
      const speed = (garden - previous) / dt
      const frame = compose({
        progress: garden, speed, time, reduced, panX: pointer.x, panY: pointer.y,
      }, innerWidth / innerHeight)
      previous = garden
      const opening = smooth(spans.garden[0], stops.garden, x)
      frame.intro *= opening
      frame.actor.presence *= opening
      frame.handTop += .31 * (1 - opening)
      frame.message *= 1 - vanish
      frame.lake.vanish = vanish
      // Tilt down toward the reflection, then lower the eye to the water.
      const camera = waterCamera(frame.lake.horizon, frame.lake.eye, dive)
      frame.lake.horizon = camera.horizon
      frame.lake.eye = camera.eye
      frame.lake.travel += camera.travel
      frame.lake.impact = impact
      world.render(frame, reduced ? 0 : dt)
      display(frame)
      audio.update(garden, speed)
      sound.style.opacity = String(1 - dive)
    },
    sound: audio.setEnabled,
    dispose() {
      audio.dispose()
      world.dispose?.()
    },
  }
}

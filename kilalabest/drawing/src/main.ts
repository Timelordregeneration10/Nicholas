import { PerspectiveCamera, Scene, Vector2, WebGLRenderer, type Texture } from 'three'
import { loadActor } from '../../story/actor'
import { viewer } from './viewer'
import { createBook } from './book'
import { createLighting, createPerformer } from './character/performer'
import { createFocus } from './focus'
import { ambience } from './motion'
import { loadPrints, paintings } from './prints'
import opening from './art/content.webp?scene'
import cover from './art/cover.webp?scene'
import dawn from '../../kilala-fall/src/art/dawn.webp?scene'
import { magicPainter, skyPainter } from './sky'
import { actorStart, mix, timeline, turns } from './timeline'
import { mount, type Frame, type Player } from '../../story/layer'
import { nextFrame, prefetchImages, task } from '../../story/prewarm'
import { between, stops } from '../../story/timeline'
import css from './style.css?inline'
import markup from './view.html?raw'

const pages = import.meta.glob<string>('../../public/maze/*.jpg', {
  eager: true,
  query: '?scene',
  import: 'default',
})
const maze = paintings.slice(1).map(file => pages['../../public/' + file])

export function prefetch() {
  prefetchImages([opening, ...maze, cover], 'low')
}

export async function start(): Promise<Player> {
  const { root } = mount('book', markup, css)
  const originals = viewer(root)
  const backdrop = root.querySelector<HTMLElement>('#sky')!
  backdrop.style.backgroundImage = 'url("' + dawn + '")'
  const stage = root.querySelector<HTMLCanvasElement>('#stage')!
  if (!stage.getContext('webgl2', { alpha: true, antialias: true })) {
    return (await import('./paper')).paper(root, originals.locate)
  }
  const scrollCue = root.querySelector<HTMLElement>('#scroll')!
  const white = root.querySelector<HTMLElement>('#white')!
  const contact = root.querySelector<HTMLAnchorElement>('#contact')!
  const stars = root.querySelector<HTMLCanvasElement>('#stars')!.getContext('2d')!
  const light = root.querySelector<HTMLCanvasElement>('#light')!.getContext('2d')!
  const drawSky = skyPainter(backdrop, stars)
  const renderer = new WebGLRenderer({ canvas: stage, alpha: true, antialias: true })
  renderer.setClearColor(0, 0)
  renderer.autoClear = false
  const camera = new PerspectiveCamera(36, 1, .015, 8)
  const view = new Vector2()
  const focus = createFocus(renderer, view)
  const guide = new Vector2()
  const label = new Vector2()
  const drawMagic = magicPainter(light, contact, guide, label)
  const lighting = createLighting(view, guide)
  const scene = new Scene()
  let disposed = false
  let preparing = Promise.resolve()
  const prints = await loadPrints({ opening, cover, maze }, upload, () => disposed)
  const book = createBook(prints, lighting.projection)
  scene.add(book.root)
  await renderer.compileAsync(scene, camera)
  const lens = .5 / Math.tan(camera.fov * Math.PI / 360)
  let previous = -1
  let width = 0
  let height = 0
  const maxPixels = 2_700_000
  const performer = task(prepareActor())

  function draw({ book: progress, time, reduced, resized }: Frame) {
    const w = stage.clientWidth
    const h = stage.clientHeight
    if (!w || !h) {
      return
    }
    const changed = resized || progress !== previous
    previous = progress
    if (w !== width || h !== height) {
      width = w
      height = h
      const density = Math.min(Math.max(devicePixelRatio, 1.5), 2, Math.sqrt(maxPixels / (w * h)))
      renderer.setPixelRatio(density)
      renderer.setSize(w, h, false)
      renderer.getDrawingBufferSize(view)
      for (const ctx of [stars, light]) {
        ctx.canvas.width = view.x
        ctx.canvas.height = view.y
        ctx.setTransform(density, 0, 0, density, 0, 0)
      }
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    const s = timeline(progress, camera.aspect)
    if (changed) {
      white.style.opacity = String(s.white)
      scrollCue.style.opacity = String((1 - s.white) * Math.max(0, 1 - progress * 12))
    }
    const motion = ambience(reduced ? 0 : time)
    drawSky(s, w, h, motion.seconds)
    // A stationary spread leaves the WebGL canvas untouched while the
    // environment animates independently on the canvas behind it.
    if (!changed && !s.actor) {
      return
    }
    const center = book.pose(s, motion)
    camera.position.set(
      mix(center.x, .043 + .12 * s.gesture * (1 - s.narrow), s.reveal),
      mix(center.y, 1.293 + .166 * s.narrow, s.reveal),
      center.z + s.height * lens,
    )
    camera.updateMatrixWorld()
    renderer.clear()
    if (s.actor > 0) {
      const actor = performer()!
      const { source, anchor } = actor.pose(s, book.root, motion)
      source.project(camera)
      anchor.project(camera)
      guide.set(.5 + .5 * source.x, .5 - .5 * source.y)
      label.set(.5 + .5 * anchor.x, .5 - .5 * anchor.y)
      lighting.cast(renderer, actor.pivot)
      renderer.setRenderTarget(null)
      focus.render(actor.pivot, camera, s.actor)
    }
    renderer.render(scene, camera)
    if (changed) {
      originals.project(s, book.root, camera)
    }
    drawMagic(s, w, h, motion, changed)
  }

  async function upload(texture: Texture) {
    renderer.initTexture(texture)
    await nextFrame()
  }

  async function prepareActor() {
    const model = await loadActor()
    if (disposed) {
      return
    }
    const actor = createPerformer(model, lighting.lights)
    preparing = focus.prepare(actor.pivot, camera)
    await preparing
    // Rehearse the shadow, blurred and sharp passes while the stage is
    // offscreen. A late model must never paint over an open spread.
    if (!disposed && !width) {
      renderer.setSize(144, 90, false)
      renderer.getDrawingBufferSize(view)
      const reveal = timeline(.71, view.x / view.y)
      const still = ambience(0)
      book.pose(reveal, still)
      actor.pose(reveal, book.root, still)
      camera.position.set(0, 1.2, 2)
      lighting.cast(renderer, actor.pivot)
      renderer.setRenderTarget(null)
      for (const amount of [reveal.actor, 1]) {
        await nextFrame()
        if (disposed || width) {
          return actor
        }
        focus.render(actor.pivot, camera, amount)
      }
      renderer.render(scene, camera)
    }
    return actor
  }

  function release() {
    renderer.dispose()
    renderer.forceContextLoss()
  }

  return {
    draw,
    ready(x) {
      const progress = between(x, stops.book, stops.contact)
      const visible = turns.every(([start], i) => progress <= start || prints.spreads[i]())
      return visible && (progress <= actorStart || (!!prints.coverReady() && !!performer()))
    },
    dispose() {
      disposed = true
      // Three polls its program cache until compileAsync settles. A quick
      // chapter jump must not clear it underneath a pending compilation.
      preparing.then(release, release)
    },
  }
}

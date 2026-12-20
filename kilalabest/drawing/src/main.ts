import { PerspectiveCamera, Scene, Vector2, WebGLRenderer, type Texture } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import modelUrl from '../../kilala-fall/src/art/kilala.glb?url'
import { viewer } from './viewer'
import { createBook } from './book'
import { createLighting, createPerformer } from './character/performer'
import { createFocus } from './focus'
import { ambience } from './motion'
import { loadPrints } from './prints'
import { magicPainter, skyPainter } from './sky'
import { mix, timeline } from './timeline'
import { mount, type Frame, type Player } from '../../story/layer'
import { nextFrame } from '../../story/prewarm'
import css from './style.css?inline'
import markup from './view.html?raw'

export async function start(): Promise<Player> {
  const { root } = mount('book', markup, css)
  const originals = viewer(root)
  const stage = root.querySelector<HTMLCanvasElement>('#stage')!
  if (!stage.getContext('webgl2', { alpha: true, antialias: true })) {
    return (await import('./paper')).paper(root, originals.locate)
  }
  const scrollCue = root.querySelector<HTMLElement>('#scroll')!
  const white = root.querySelector<HTMLElement>('#white')!
  const contact = root.querySelector<HTMLAnchorElement>('#contact')!
  const stars = root.querySelector<HTMLCanvasElement>('#stars')!.getContext('2d')!
  const light = root.querySelector<HTMLCanvasElement>('#light')!.getContext('2d')!
  const drawSky = skyPainter(root.querySelector<HTMLElement>('#sky')!, stars)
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
  const [book, actor] = await Promise.all([loadBook(), loadActor()])
  const lens = .5 / Math.tan(camera.fov * Math.PI / 360)
  let previous = -1
  let width = 0
  let height = 0
  const maxPixels = 2_700_000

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

  async function loadBook() {
    const volume = createBook(await loadPrints(upload), lighting.projection)
    scene.add(volume.root)
    await renderer.compileAsync(scene, camera)
    return volume
  }

  async function loadActor() {
    const model = await new GLTFLoader().loadAsync(modelUrl)
    const performer = createPerformer(model.scene, lighting.lights)
    await focus.prepare(performer.pivot, camera)
    return performer
  }

  // Compiling shaders alone leaves the first skin, shadow map, depth of
  // field and direct pass to the exact frame where the book closes. Exercise
  // them offscreen, one pass per frame, before the white flash clears.
  renderer.setSize(144, 90, false)
  renderer.getDrawingBufferSize(view)
  const reveal = timeline(.71, view.x / view.y)
  const still = ambience(0)
  book.pose(reveal, still)
  actor.pose(reveal, book.root, still)
  camera.position.set(0, 1.2, 2)
  lighting.cast(renderer, actor.pivot)
  renderer.setRenderTarget(null)
  await nextFrame()
  focus.render(actor.pivot, camera, reveal.actor)
  await nextFrame()
  focus.render(actor.pivot, camera, 1)
  await nextFrame()
  renderer.render(scene, camera)
  return {
    draw,
    dispose() {
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}

import {
  LinearMipmapLinearFilter, PerspectiveCamera, Scene, Vector2, Vector4,
  WebGLRenderer, WebGLRenderTarget,
} from 'three'
import { makeWaves, quad } from '@lake/materials'
import { nextFrame, prewarm, task, waitForGPU } from '../../../story/prewarm'
import type { Assets } from '../assets'
import { shot, type Shot } from '../shot'
import { LAND } from '../timeline'
import finish from '../shaders/finish.frag.glsl?raw'
import bloom from '../shaders/flare.frag.glsl?raw'
import { air } from './air'
import { butterfly } from './butterfly'
import { frameCamera } from './camera'
import { createGarden } from './garden'
import { firstArch, heavens } from './heavens'
import { orrery } from './orrery'
import { createPerformer } from './performer'
import { trails } from './trails'
import { vessel } from './vessel'

const maxPixels = 3_110_400
const minPixels = 460_800

export function stage(canvas: HTMLCanvasElement, { actor, art, landingAssets }: Assets) {
  const renderer = new WebGLRenderer({ canvas, powerPreference: 'high-performance' })
  renderer.autoClear = false
  const camera = new PerspectiveCamera(49, 1, .036, 110)
  const scene = new Scene()
  const view = new Vector2()
  const noise = makeWaves()
  const flight = heavens(art, noise)
  const tunnel = orrery()
  const motes = air(view)
  const guide = butterfly(art.sylph, view)
  const kilala = createPerformer(actor, view, guide.origin)
  const streamers = trails(kilala.trace)
  const garden = createGarden(art, view, noise)
  let bottle: ReturnType<typeof vessel> | undefined
  let landing: ReturnType<typeof requestLanding> | undefined
  let playing = false
  let disposed = false
  scene.add(flight.group, tunnel.mesh, kilala.pivot, streamers.group, motes.group, guide.group)

  const film = new WebGLRenderTarget(1, 1, { samples: 4 })
  const glow = new WebGLRenderTarget(1, 1, {
    minFilter: LinearMipmapLinearFilter, depthBuffer: false,
  })
  const bright = quad(bloom, { uImage: { value: film.texture }, uView: { value: view } })
  const lights = new Vector4()
  const center = new Vector2()
  const post = quad(finish, {
    uImage: { value: film.texture }, uGlow: { value: glow.texture }, uView: { value: view },
    uGuide: { value: guide.origin },
    uStage: { value: lights }, uAxis: { value: center }, uWide: { value: 1 },
  })
  let budget = maxPixels
  let elapsed = 0
  let samples = 0
  let quick = 0

  function resolution(width: number, height: number) {
    if (canvas.width !== width || canvas.height !== height) {
      renderer.setSize(width, height, false)
    }
    renderer.getDrawingBufferSize(view)
    film.setSize(view.x, view.y)
    glow.setSize(Math.ceil(view.x / 4), Math.ceil(view.y / 4))
    glow.texture.generateMipmaps = false
    renderer.initRenderTarget(glow)
    glow.texture.generateMipmaps = true
  }

  function resize(still = false) {
    const width = Math.max(1, canvas.clientWidth)
    const height = Math.max(1, canvas.clientHeight)
    const limit = Math.sqrt((still ? maxPixels : budget) / (width * height))
    const scale = Math.min(2, Math.max(1.22, window.devicePixelRatio), limit)
    resolution(Math.round(width * scale), Math.round(height * scale))
  }

  function adapt(dt: number) {
    samples++
    elapsed += dt
    if (elapsed < 1.15 || samples < 10) {
      return
    }
    const fps = samples / elapsed
    samples = elapsed = 0
    const before = budget
    quick = fps > 54 ? quick + 1 : 0
    if (fps < 27) {
      budget = Math.max(minPixels, Math.round(view.x * view.y * fps / 44))
    } else if (quick >= 5) {
      budget = Math.min(maxPixels, Math.round(budget * 1.23))
      quick = 0
    }
    if (budget !== before) {
      resize()
    }
  }

  function draw(s: Shot, dt = 0) {
    if (dt > 0) {
      adapt(dt)
    }
    frameCamera(camera, s)
    flight.update(s)
    tunnel.update(s)
    motes.update(s)
    streamers.update(s)
    const palm = kilala.pose(s)
    bottle?.update(s, camera, palm)
    guide.update(s, camera, palm)
    kilala.cast(renderer)
    renderer.setRenderTarget(film)
    renderer.clear()
    if (s.gate > 0) {
      garden.render(renderer, camera, s)
      renderer.clearDepth()
    }
    if (flight.sky.visible) {
      renderer.render(flight.sky, camera)
    }
    renderer.render(scene, camera)
    center.set(s.axisX / s.aspect, s.axisY)
    lights.set(s.intro, 0, s.rush, s.tunnel)
    post.material.uniforms.uWide.value = s.wide
    renderer.setRenderTarget(glow)
    renderer.render(bright, camera)
    renderer.setRenderTarget(null)
    renderer.render(post, camera)
  }

  async function prepareLanding() {
    for (const pass of garden.passes) {
      renderer.compile(pass, camera)
    }
    const { flask, textures } = await landingAssets()
    if (disposed) {
      return false
    }
    bottle = vessel(flask)
    scene.add(bottle.group)
    renderer.compile(bottle.group, camera)
    return prewarm(renderer, textures, () => disposed)
  }

  function requestLanding() {
    const promise = prepareLanding()
    return { promise, ready: task(promise) }
  }

  function ready(t: number) {
    landing ??= requestLanding()
    return t <= firstArch || !!landing.ready()
  }

  // Split the initial shader work across frames while the intro is playing.
  async function warmup() {
    resolution(120, 72)
    await renderer.compileAsync(scene, camera)
    for (const t of [0, 4.8, 11]) {
      await nextFrame()
      draw(shot(t, 120 / 72))
    }
    resize()
  }

  async function preload() {
    if (disposed) {
      throw new Error('坠落场景已释放')
    }
    landing ??= requestLanding()
    await landing.promise
    // Draw the translucent arches, bottle, flowers and shadow pass into
    // the real multisample target. Finish on the actual first card pose.
    for (const t of [18.6, LAND, 0]) {
      await nextFrame()
      if (disposed) {
        throw new Error('坠落场景已释放')
      }
      if (playing) {
        break
      }
      draw(shot(t, view.x / view.y))
    }
    await waitForGPU(renderer)
  }

  function dispose() {
    disposed = true
    renderer.dispose()
    renderer.forceContextLoss()
  }

  return {
    render(s: Shot, dt: number) {
      playing = true
      draw(s, dt)
    },
    resize, warmup, preload, ready, dispose,
  }
}

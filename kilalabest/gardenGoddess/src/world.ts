import {
  LinearMipmapLinearFilter, MirroredRepeatWrapping, Texture, Vector2, Vector4,
  WebGLRenderer, WebGLRenderTarget,
} from 'three'
import type { Painting } from '@lake/art'
import { makeWaves, quad } from '@lake/materials'
import { nextFrame, prewarm } from '../../story/prewarm'
import bloomShader from '@lake/shaders/bloom.frag.glsl?raw'
import { loadArt, readTexture, type GardenName } from './art'
import { createLake } from './lake'
import { createGarden } from './garden'
import { portraitLimit, smooth, waterStart, type Frame, type Stage } from './story'
import finishShader from './shaders/finish.frag.glsl?raw'

const maxPixels = 3_520_000
const minPixels = 352_000
const restingPixels = 1_120_000

export type Paintings = Record<GardenName, Texture>

function closeBitmap(image: Painting | null) {
  if (image && 'close' in image) {
    image.close()
  }
}

export async function createWorld(canvas: HTMLCanvasElement, progress: number): Promise<Stage> {
  const renderer = new WebGLRenderer({ canvas, powerPreference: 'high-performance', alpha: false })
  renderer.autoClear = false
  const uploads: Texture[] = []
  let stop: (() => void) | undefined
  function upload() {
    stop = uploads.length ? prewarm(renderer, uploads.splice(0), upload) : undefined
  }
  const art = loadArt(progress, () => new Texture(), async (texture, url, signal) => {
    const image = await readTexture(url, signal)
    if (signal.aborted) {
      closeBitmap(image)
      return
    }
    texture.image = image
    texture.needsUpdate = true
    uploads.push(texture)
    if (!stop) {
      upload()
    }
  })
  art.garden.marble.wrapT = MirroredRepeatWrapping
  const color = new WebGLRenderTarget(1, 1)
  const bloom = new WebGLRenderTarget(1, 1, {
    depthBuffer: false, minFilter: LinearMipmapLinearFilter,
  })
  const view = new Vector2()
  const waves = makeWaves()
  await nextFrame()
  const lake = createLake(renderer, art.lake, view, waves)
  await nextFrame()
  const garden = createGarden(renderer, art.garden, art.lake.butterfly, view, waves)
  const shade = new Vector4()
  const night = { value: 0 }
  const highlight = quad(bloomShader, { uImage: { value: color.texture }, uView: { value: view } })
  const finish = quad(finishShader, {
    uGlow: { value: bloom.texture }, uImage: { value: color.texture },
    uView: { value: view }, uShade: { value: shade }, uLake: night,
  })

  let frame: Frame | undefined
  let pixelBudget = maxPixels
  let motionBudget = maxPixels
  let stillTime = 0
  let elapsed = 0
  let samples = 0
  let fastWindows = 0

  function resize() {
    const width = canvas.clientWidth
    const height = canvas.clientHeight
    if (!width || !height) {
      return
    }
    // Keep the fine filigree stable even on a one-pixel-per-point screen.
    const density = Math.min(2, Math.max(devicePixelRatio, 1.33))
    const scale = Math.min(density, Math.sqrt(pixelBudget / (width * height)))
    renderer.setClearColor(0, 0)
    renderer.setSize(Math.round(width * scale), Math.round(height * scale), false)
    renderer.getDrawingBufferSize(view)
    color.setSize(view.x, view.y)
    lake.resize(width / height, pixelBudget < restingPixels)
    bloom.setSize(Math.ceil(view.x / 4), Math.ceil(view.y / 4))
    bloom.texture.generateMipmaps = false
    renderer.initRenderTarget(bloom)
    bloom.texture.generateMipmaps = true
  }

  // Measure more than one slow frame before lowering the resolution. A
  // full-detail frame is always used for reduced motion and static captures.
  function adapt(dt: number, s: Frame) {
    stillTime = Math.abs(s.speed) < .001 ? stillTime + dt : 0
    elapsed += dt
    samples++
    if (elapsed >= 1 && samples >= 8) {
      const fps = samples / elapsed
      elapsed = samples = 0
      fastWindows = fps > 52 ? fastWindows + 1 : 0
      if (fps < 30) {
        motionBudget = Math.max(minPixels, Math.round(view.x * view.y * fps / 40))
      } else if (fastWindows >= 5) {
        motionBudget = Math.min(maxPixels, Math.round(motionBudget * 1.3))
        fastWindows = 0
      }
    }
    const budget = s.reduced ? maxPixels : Math.max(stillTime > .7 ? restingPixels : minPixels, motionBudget)
    if (budget !== pixelBudget) {
      pixelBudget = budget
      resize()
    }
  }

  function render(s: Frame, dt: number) {
    if (dt > 0) {
      adapt(dt, s)
    }
    frame = s
    renderer.setRenderTarget(color)
    renderer.clear()
    if (s.path.toLake > 0) {
      lake.render(s.lake, color)
      renderer.clearDepth()
    }
    if (s.progress < waterStart) {
      garden.render(s, pixelBudget < restingPixels)
    }
    lake.hands(s)
    garden.light(s)
    const portrait = s.aspect <= portraitLimit
    const right = s.chapter === 1 || s.chapter === 3
    const y = s.chapter === 3 ? .155 : .79
    const desktopY = s.chapter === 3 ? .54 : .48
    const weight = s.chapter === 3 ? .32 : .68
    shade.set(
      s.intro || portrait ? .5 : right ? .76 : .24,
      s.intro ? .475 : portrait ? y : desktopY,
      Math.max(s.message * weight, s.intro * .79), portrait ? 0 : 1,
    )
    night.value = smooth(.425, .49, s.progress)
    renderer.setRenderTarget(bloom)
    renderer.render(highlight, garden.camera)
    renderer.setRenderTarget(null)
    renderer.render(finish, garden.camera)
  }

  function touch(x: number, y: number, force: number) {
    if (!frame || frame.reduced) {
      return false
    }
    if (frame.path.toLake > .8) {
      return lake.ripple(frame.lake, x, y, force)
    }
    return garden.touch(frame, x, y, force)
  }
  resize()
  // Submit both sets of shaders while the images are downloading. Waiting
  // for each individual program used to add a full frame per pass.
  const passes = [highlight, finish, lake.bottle, ...garden.passes]
  const gardenPrograms = passes.map(pass => renderer.compileAsync(pass, garden.camera))
  await nextFrame()
  const lakePrograms = lake.passes.map(pass => renderer.compileAsync(pass, lake.camera))
  await Promise.all([...gardenPrograms, ...lakePrograms])
  renderer.initTexture(waves)
  renderer.initRenderTarget(color)

  function dispose() {
    art.dispose()
    stop?.()
    for (const texture of [...Object.values(art.garden), ...Object.values(art.lake)]) {
      closeBitmap(texture.image)
    }
    renderer.dispose()
    renderer.forceContextLoss()
  }

  return { resize, render, touch, ready: art.ready, dispose }
}

import {
  Camera, LinearFilter, Vector2, WebGLRenderer, WebGLRenderTarget, type Texture,
} from 'three'
import { prewarm, task, waitForGPU } from '../../../story/prewarm'
import { clamp } from '../math'
import { createLake, floorVisible } from '../lake'
import type { SandBed } from '../lake/sand'
import { cardOpacity, cardPose, Journey, type Frame, type Plate } from '../motion'
import { Pointer, type Sample } from '../pointer'
import { loadAssets, loadFloor } from './assets'
import { createDeck } from './deck'
import { createSea } from './sea'
import { screen } from './screen'
import light from './light.glsl?raw'
import composite from './composite.glsl?raw'

export interface World {
  preload(report: (fraction: number) => void): Promise<void>
  ready(position: number, last: number): boolean
  resize(): void
  draw(frame: Frame, plates: Plate[], pointer: Pointer, samples: Sample[]): void
}

export async function createWorld(
  canvas: HTMLCanvasElement, bed: SandBed, entry: number, report?: (fraction: number) => void,
): Promise<World> {
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: false, antialias: false, powerPreference: 'high-performance' })
  if (!gl) {
    throw new Error('WebGL 2 不可用')
  }
  const assets = await loadAssets(entry, report)
  const renderer = new WebGLRenderer({ canvas, context: gl, alpha: true, premultipliedAlpha: false })
  // Spread each batch over several frames. The entrance loader can await
  // the same uploads without restarting them on ordinary chapter jumps.
  const upload = (textures: Texture[]) => prewarm(renderer, textures)
  const remaining = assets.remaining().then(upload)
  const camera = new Camera()
  const view = new Vector2()
  const sea = createSea(assets)
  const back = new WebGLRenderTarget(1, 1)
  const front = new WebGLRenderTarget(1, 1, { depthBuffer: false })
  const deck = createDeck(assets, back.texture)
  // Neither the silt nor its masonry is in view on the first cards.
  // Fetch and build them while the gallery is already interactive.
  let lake: ReturnType<typeof createLake> | undefined
  const floor = loadFloor().then(async maps => {
    const bottom = createLake({ ...assets, ...maps }, bed)
    renderer.setRenderTarget(back)
    const programs = renderer.compileAsync(bottom.floor, sea.camera, sea.scene)
    renderer.setRenderTarget(null)
    await Promise.all([programs, upload([maps.sediment, maps.relic])])
    lake = bottom
    sea.scene.add(lake.floor)
    return true
  })
  const floorReady = task(floor)
  const quarter = new WebGLRenderTarget(1, 1, { depthBuffer: false, minFilter: LinearFilter })
  const blur = quarter.clone()
  const uniforms = {
    source: { value: front.texture },
    glow: { value: blur.texture },
    sink: { value: 0 },
    immersion: { value: 1 },
    depth: { value: 0 },
    clock: { value: 0 },
    aspect: { value: 1 },
    speed: { value: 0 },
    px: { value: new Vector2() },
  }
  const resolve = screen(uniforms, light + composite)
  const source = uniforms.source
  const extract = screen({ source, px: uniforms.px }, `
    varying vec2 uv0;
    uniform sampler2D source;
    uniform vec2 px;
    vec3 bright(vec2 delta) {
      vec3 c = texture2D(source, uv0 + delta * px).rgb;
      return c * smoothstep(.47, .96, max(c.r, max(c.g, c.b)));
    }
    void main() {
      vec3 c = 2. * bright(vec2(0.)) + bright(vec2(1.)) + bright(vec2(-1.));
      c += bright(vec2(-1., 1.)) + bright(vec2(1., -1.));
      gl_FragColor = vec4(c / 6., 1.);
    }
  `)
  const scatter = screen({ source: { value: quarter.texture }, px: uniforms.px }, `
    varying vec2 uv0;
    uniform sampler2D source;
    uniform vec2 px;
    void main() {
      vec3 sum = texture2D(source, uv0).rgb * .12;
      for (int i = 1; i <= 6; i++) {
        float f = float(i);
        vec2 x = vec2(f * 4.9, 0.) * px;
        vec2 y = vec2(0., f * 3.1) * px;
        sum += (texture2D(source, uv0 + x).rgb + texture2D(source, uv0 - x).rgb) * (.091 - f * .013);
        sum += (texture2D(source, uv0 + y).rgb + texture2D(source, uv0 - y).rgb) * (.057 - f * .008);
      }
      gl_FragColor = vec4(sum, 1.);
    }
  `)

  let quality = 1
  let previous = 0
  let slow = 0
  function resize() {
    const density = Math.min(devicePixelRatio, 2, Math.sqrt(2800000 / (innerWidth * innerHeight)))
    renderer.setPixelRatio(density * quality)
    renderer.setSize(innerWidth, innerHeight, false)
    renderer.getDrawingBufferSize(view)
    back.setSize(view.x, view.y)
    front.setSize(view.x, view.y)
    quarter.setSize(Math.ceil(view.x / 4), Math.ceil(view.y / 4))
    blur.setSize(quarter.width, quarter.height)
    uniforms.px.value.set(1 / view.x, 1 / view.y)
  }

  function draw(frame: Frame, plates: Plate[], pointer: Pointer, samples: Sample[]) {
    const { journey, dt, reduced } = frame
    // Do not penalize loading, context restores, or a single shader compile.
    slow = Math.max(0, slow + (dt > 0.046 ? 1 : -0.3))
    if (slow > 38 && quality > 0.68) {
      quality *= 0.86
      slow = 0
      resize()
    }
    uniforms.sink.value = journey.sink
    uniforms.immersion.value = journey.immersion
    uniforms.depth.value = journey.position
    uniforms.clock.value = frame.time
    uniforms.aspect.value = frame.width / frame.height
    uniforms.speed.value = reduced ? 0 : clamp((journey.position - previous) / (dt * 3), -1, 1)
    previous = journey.position

    renderLayers(frame, plates, pointer, samples, view)
    renderer.setRenderTarget(null)
    renderer.render(resolve, camera)
  }

  function renderLayers(frame: Frame, plates: Plate[], pointer: Pointer, samples: Sample[], size: Vector2) {
    // A single depth buffer contains the water, anchor, ruins, sand and
    // fragments. Only the glass portfolio needs the separate refraction pass.
    const pose = sea.update(frame, pointer.tip, pointer.presence, pointer.speed, size.y)
    lake?.update(renderer, frame, pointer, size, pose.floorY)
    renderer.setRenderTarget(back)
    renderer.render(sea.scene, sea.camera)
    if (frame.journey.sink < 0.96) {
      deck.update(frame, plates, samples, size)
      renderer.setRenderTarget(front)
      renderer.render(deck.scene, camera)
      source.value = front.texture
    } else {
      source.value = back.texture
    }
    renderer.setRenderTarget(quarter)
    renderer.render(extract, camera)
    renderer.setRenderTarget(blur)
    renderer.render(scatter, camera)
  }

  // Issue the program links during the lead-in, using the same output
  // color spaces as the underwater passes and the final canvas.
  renderer.setRenderTarget(back)
  const programs = [
    renderer.compileAsync(sea.scene, sea.camera),
    renderer.compileAsync(deck.scene, camera),
    renderer.compileAsync(extract, camera),
    renderer.compileAsync(scatter, camera),
  ]
  renderer.setRenderTarget(null)
  const first = Promise.all([
    ...programs, renderer.compileAsync(resolve, camera),
    upload([assets.skyline, assets.grit, assets.metal, assets.normal, ...assets.first, assets.rock]),
  ])
  const cardsReady = task(Promise.all([first, remaining]))

  // At the last card the deck and lake bed share the frame, before any stars
  // appear. The main targets stay at 1x1 until the first live resize,
  // and the real journey stays at its anchor.
  function rehearse() {
    const journey = new Journey(assets.covers.length)
    journey.seek(journey.last, true)
    const pointer = new Pointer()
    const size = new Vector2(1, 1)
    const frame: Frame = {
      width: innerWidth, height: innerHeight, dt: 1 / 60, time: 0, reduced: true, pointer: pointer.camera, journey,
    }
    const plates = assets.covers.map((_, i) => cardPose(frame, i, { x: 0, y: 0, strength: 0 }))
    try {
      renderLayers(frame, plates, pointer, [], size)
    } finally {
      renderer.setRenderTarget(null)
    }
  }

  return {
    draw,
    resize,
    async preload(report) {
      report(.5)
      await first
      report(.6)
      await remaining
      report(.75)
      await floor
      report(.9)
      if (!view.x) {
        rehearse()
      }
      await waitForGPU(renderer)
      report(1)
    },
    ready(position, last) {
      const center = clamp(position, 0, last)
      const missing = assets.covers.some((map, i) => !map.image && cardOpacity(Math.abs(i - center)) > 0)
      if (missing && !cardsReady()) {
        return false
      }
      return !floorVisible(position, last) || !!floorReady()
    },
  }
}

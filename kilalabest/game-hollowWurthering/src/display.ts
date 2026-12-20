import { WebGLRenderer } from 'three'
import type { Art } from './assets'
import { coverView, makeAtlas, portalVisible } from './atlas'
import { makeCrossroads } from './crossroads'
import { prepareScene } from './graphics'
import { makeResonance } from './resonance'
import type { Story } from './story'

export interface Display {
  resize(width: number, height: number): void
  render(story: Story, aspect: number, ambient: number, quiet: boolean): void
  prepare?(): Promise<void>
  dispose?(): void
}

export async function makeDisplay(canvas: HTMLCanvasElement, art: Art): Promise<Display> {
  const context = canvas.getContext('webgl2', { antialias: true, alpha: false })
  if (!context) {
    const { makePaper } = await import('./paper')
    return makePaper(canvas, art)
  }

  const renderer = new WebGLRenderer({ canvas, context, antialias: true, alpha: false })
  const nextFrame = () => new Promise<void>(resolve => requestAnimationFrame(() => resolve()))
  // Context creation, painted map textures and the two shader suites all
  // share the GPU with the lake. Keep them on separate frames.
  await nextFrame()
  const crossroads = makeCrossroads(art)
  const resonance = makeResonance(art.sea)
  await nextFrame()
  const atlas = makeAtlas(art, resonance.texture)

  function resize(width: number, height: number) {
    renderer.autoClear = false
    renderer.setSize(width, height, false)
  }

  async function prepare() {
    await nextFrame()
    await prepareScene(renderer, crossroads.scene, crossroads.camera)
    await nextFrame()
    await atlas.prepare(renderer)
    await nextFrame()
    await resonance.prepare(renderer)
  }

  function render(story: Story, aspect: number, ambient: number, quiet: boolean) {
    // The live cover and the fullscreen view share a camera, frame and shader stack.
    const inMap = story.zoom < 1
    if (inMap) {
      renderer.clear()
      crossroads.layout(story.t, ambient, aspect, canvas.height)
      renderer.render(crossroads.scene, crossroads.camera)
    }
    if (portalVisible(story, aspect)) {
      const view = coverView(story, aspect)
      resonance.render(renderer, story.frame, {
        aspect: view.aspect,
        coverFraction: story.zoom === 0 ? view.fraction : 1,
        inMap,
        quiet,
      })
    }
    if (story.opening > 0 && inMap) {
      atlas.layout(story, aspect)
      renderer.render(atlas.scene, atlas.camera)
    }
  }
  function dispose() {
    renderer.dispose()
    renderer.forceContextLoss()
  }
  return { render, resize, prepare, dispose }
}

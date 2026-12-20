import { AdditiveBlending, Scene, WebGLRenderTarget } from 'three'
import type { WebGLRenderer } from 'three'
import { fitView, ortho, prepareScene, shaderPlane } from '../graphics'
import { makeArcs } from './arcs'
import { makeHero } from './cartethyia'
import { makeField } from './field'
import { impactRays } from './rays'
import { scoreAt, STAGE_HEIGHT } from './score'
import { spray } from './spray'
import shared from './shared.glsl?raw'
import flareFragment from './flare.frag.glsl?raw'
import impact from './impact.glsl?raw'
import finishFragment from './finish.frag.glsl?raw'

const MAX_EFFECT_PIXELS = 2_600_000
const COVER_SAMPLING = 1.38

interface Output {
  aspect: number
  coverFraction: number
  inMap: boolean
  quiet: boolean
}

export function makeResonance(sky: HTMLImageElement) {
  const field = makeField(sky)
  const camera = ortho(1, 1)
  const action = new Scene()
  const composite = new Scene()
  const raw = new WebGLRenderTarget(1, 1, { depthBuffer: false })
  const portal = new WebGLRenderTarget(1, 1, { depthBuffer: false })
  const hero = makeHero()
  const arcs = makeArcs()
  const drops = spray(field.uniforms)
  const quietMode = { value: 0 }
  const rays = impactRays(field.uniforms, quietMode)
  const flare = shaderPlane({
    uniforms: field.uniforms,
    fragmentShader: shared + flareFragment,
    blending: AdditiveBlending,
  }, 1, 1, 11)
  const finish = shaderPlane({
    uniforms: {
      ...field.uniforms,
      uAction: { value: raw.texture },
      uBlur: { value: 0 },
      uWhite: { value: 0 },
      uQuiet: quietMode,
    },
    fragmentShader: shared + impact + finishFragment,
  }, 1, 1, 1)
  action.add(field.background, field.ring, arcs.group, hero.mesh, drops, flare)
  composite.add(finish, rays)

  function prepare(renderer: WebGLRenderer) {
    // The portal renders in linear space. Warm that shader variant and the
    // final screen variant while the eye is still filling the viewport.
    const screen = prepareScene(renderer, composite, camera)
    const initial = renderer.getRenderTarget()
    renderer.setRenderTarget(raw)
    try {
      return Promise.all([
        screen,
        prepareScene(renderer, action, camera),
        prepareScene(renderer, composite, camera),
      ])
    } finally {
      renderer.setRenderTarget(initial)
    }
  }

  function render(renderer: WebGLRenderer, frame: number, output: Output) {
    const { aspect, coverFraction, inMap, quiet } = output
    const score = scoreAt(frame, aspect)
    const { width, height } = renderer.domElement
    // Oversample the portrait by a small margin, then use one full-size
    // target throughout the actual zoom. No allocations between zoom frames.
    const scale = Math.min(1, Math.sqrt(MAX_EFFECT_PIXELS / (width * height)))
    const coverHeight = Math.ceil(coverFraction * height * COVER_SAMPLING)
    const h = Math.min(Math.ceil(height * scale), coverHeight)
    const w = coverFraction < 1 ? Math.ceil(h * aspect) : Math.ceil(width * scale)
    raw.setSize(w, h)
    fitView(camera, score.width, STAGE_HEIGHT)
    field.update(score)
    hero.pose(score)
    arcs.pose(score)
    drops.visible = frame < 31
    flare.scale.set(score.width, STAGE_HEIGHT, 1)
    renderer.setRenderTarget(raw)
    renderer.clear()
    renderer.render(action, camera)

    finish.scale.set(score.width, STAGE_HEIGHT, 1)
    finish.material.uniforms.uWhite.value = score.white
    finish.material.uniforms.uBlur.value = score.blur
    quietMode.value = quiet ? 1 : 0
    rays.visible = frame > 3 && frame < 5
    if (inMap) {
      portal.setSize(w, h)
    }
    renderer.setRenderTarget(inMap ? portal : null)
    renderer.clear()
    renderer.render(composite, camera)
    renderer.setRenderTarget(null)
  }

  return { prepare, render, texture: portal.texture }
}

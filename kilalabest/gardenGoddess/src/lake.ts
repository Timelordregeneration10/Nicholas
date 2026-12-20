import {
  AdditiveBlending, Mesh, PerspectiveCamera, Scene, ShaderMaterial, Vector2,
  Vector3, Vector4, WebGLRenderTarget,
} from 'three'
import type { Texture, WebGLRenderer } from 'three'
import { createGoddess } from '@lake/goddess'
import { createLakeside } from '@lake/lakeside'
import { createLight } from '@lake/light'
import { instances, quad, type Art } from '@lake/materials'
import { focalLength, type Shot } from '@lake/motion'
import lakeShader from '@lake/shaders/lake.frag.glsl?raw'
import flaskShader from '@lake/shaders/flask.frag.glsl?raw'
import releaseVertex from './shaders/return.vert.glsl?raw'
import lightFragment from './shaders/light.frag.glsl?raw'
import { randomSequence, release, smooth, type Frame } from './story'

// Both shores share a single WebGL context, resolution budget and clock.
// The original actor, reflection, water shader and motion table stay in
// lakeGoddess. Its glass bottle can now be lifted earlier in the garden.
export function createLake(renderer: WebGLRenderer, art: Art, view: Vector2, waves: Texture) {
  const mirror = new WebGLRenderTarget(1, 1, { depthBuffer: false })
  const field = 2 * Math.atan(.5 / focalLength) * 180 / Math.PI
  const camera = new PerspectiveCamera(field, 1, .015, 80)
  const world = new Scene()
  const touches = Array.from({ length: 5 }, () => new Vector4(0, 0, -10, 0))
  let nextTouch = 0
  const shared = {
    uView: { value: view }, uFocal: { value: focalLength }, uTime: { value: 0 },
    uPan: { value: new Vector2() }, uOrigin: { value: new Vector2() },
    uImpact: { value: 0 }, uFrame: { value: 0 }, uProgress: { value: 0 }, uEye: { value: 0 },
    uWide: { value: 0 }, uSplash: { value: 0 }, uSpeed: { value: 0 },
    uHorizon: { value: 0 }, uSize: { value: 0 }, uAmbient: { value: 0 },
    uTravel: { value: 0 }, uWaves: { value: waves },
  }

  const water = quad(lakeShader, {
    ...shared, uMirror: { value: mirror.texture },
    uSky: { value: art.skyline }, uTouches: { value: touches },
  })
  const placement = new Vector4()
  const bottle = quad(flaskShader, { ...shared, uFlask: { value: art.flask }, uHands: { value: placement } }, `
    varying vec2 vUv;
    uniform vec4 uHands;
    void main() {
      vUv = uv;
      vec2 xy = uHands.xy + (uv - vec2(.505, .94)) * uHands.zw;
      gl_Position = vec4(xy * 2. - 1., 0., 1.);
    }
  `)
  bottle.material.transparent = true

  const landing = new Vector3()
  const random = randomSequence(4112)
  const lights = 216
  const seed = Array.from({ length: lights * 4 }, random)
  const returnLight = new Mesh(instances(1, 1, { seed: [...seed, ...seed] }), new ShaderMaterial({
    uniforms: { ...shared, uLanding: { value: landing }, uHands: { value: placement } },
    defines: { LIGHT_COUNT: lights },
    vertexShader: releaseVertex, fragmentShader: lightFragment,
    transparent: true, blending: AdditiveBlending, depthWrite: false, depthTest: false,
  }))
  returnLight.frustumCulled = false
  const figure = createGoddess(art, shared)
  const light = createLight(shared)
  world.add(figure.rig, createLakeside(art, shared), light.group)

  function resize(aspect: number, compact: boolean) {
    camera.aspect = aspect
    camera.updateProjectionMatrix()
    figure.setCompact(compact)
    mirror.setSize(Math.ceil(view.x * .66), Math.ceil(view.y * .66))
  }

  function aim(s: Shot, reflected: boolean) {
    const sign = reflected ? -1 : 1
    camera.position.set(s.x, sign * s.eye, 0)
    if (reflected) {
      camera.layers.disable(1)
    } else {
      camera.layers.enable(1)
    }
    camera.projectionMatrix.elements[9] = sign * (2 * s.horizon - 1)
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
  }

  function render(s: Shot, target: WebGLRenderTarget) {
    shared.uPan.value.set(s.panX, s.panY)
    shared.uTime.value = s.time
    shared.uOrigin.value.set(-s.x, s.distance)
    shared.uFrame.value = s.frame
    shared.uProgress.value = s.progress
    shared.uImpact.value = s.impact
    shared.uEye.value = s.eye
    shared.uTravel.value = s.travel
    shared.uHorizon.value = s.horizon
    shared.uSize.value = s.size
    shared.uWide.value = s.wide
    shared.uSplash.value = s.splash
    shared.uSpeed.value = s.speed
    shared.uAmbient.value = s.ambient
    figure.update(s)
    light.update(s.frame)

    aim(s, true)
    renderer.setRenderTarget(mirror)
    renderer.clear()
    renderer.render(world, camera)
    aim(s, false)
    renderer.setRenderTarget(target)
    renderer.render(water, camera)
    renderer.render(world, camera)
  }

  function hands(s: Frame) {
    const { frame } = s.lake
    if (s.flask === 0 || frame >= 16) {
      return
    }
    shared.uTime.value = s.time
    shared.uFrame.value = frame
    const top = s.handTop + .35 * smooth(0, 15, frame) + .033 * frame / 15
    placement.set(s.handX, 1 - top, s.handSize * 1.094 / s.aspect, s.handSize)
    renderer.render(bottle, camera)
    const flight = (s.progress - release.from) / (release.to - release.from)
    if (flight > -.065) {
      const { x, size, horizon, gap } = s.lake
      landing.set(-x * size, .5 - horizon - gap, flight)
      renderer.render(returnLight, camera)
    }
  }

  function ripple(s: Shot, x: number, y: number, strength: number) {
    if (y <= s.horizon + .018 || s.reduced) {
      return false
    }
    const depth = s.eye * focalLength / (y - s.horizon)
    const offset = (x - .5) * s.aspect * depth / focalLength
    touches[nextTouch].set(offset, depth + s.travel, s.time, strength)
    nextTouch = (nextTouch + 1) % touches.length
    return true
  }

  return { render, hands, ripple, resize, bottle, camera, passes: [water, world, returnLight] }
}

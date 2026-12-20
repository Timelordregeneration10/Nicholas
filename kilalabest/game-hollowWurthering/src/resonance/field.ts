import {
  AdditiveBlending, DataTexture, LinearFilter, Mesh, RedFormat, RepeatWrapping, RingGeometry,
  ShaderMaterial, Vector2,
} from 'three'
import { rawMap, shaderPlane } from '../graphics'
import { ease, mix, seeded } from '../math'
import { STAGE_HEIGHT, type Score } from './score'
import shared from './shared.glsl?raw'
import sword from './sword.glsl?raw'
import storm from './storm.frag.glsl?raw'
import shock from './shock.frag.glsl?raw'

function noiseField() {
  const size = 128
  const random = seeded(14159265)
  const values = Uint8Array.from({ length: size * size }, () => random() * 255)
  const noise = new DataTexture(values, size, size, RedFormat)
  noise.magFilter = noise.minFilter = LinearFilter
  noise.wrapS = noise.wrapT = RepeatWrapping
  noise.needsUpdate = true
  return noise
}

export function makeField(image: HTMLImageElement) {
  const uniforms = {
    uView: { value: new Vector2() },
    uOrigin: { value: new Vector2() },
    uNoise: { value: noiseField() },
    uFrame: { value: 0 },
    uPrelude: { value: 0 },
    uEnding: { value: 0 },
    uPortrait: { value: 0 },
  }
  const background = shaderPlane({
    uniforms: {
      ...uniforms,
      uSky: { value: rawMap(image) },
      uExposure: { value: 1 },
      uTip: { value: 0 },
    },
    fragmentShader: shared + sword + storm,
  }, 1, 1, 1)
  const ring = new Mesh(new RingGeometry(0.42, 1.48, 384, 1), new ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: {
      ...uniforms,
      uRadius: { value: 1 },
      uPower: { value: 0 },
    },
    vertexShader: `
      varying vec2 vPoint;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vPoint = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: shared + shock,
  }))
  ring.renderOrder = 3
  ring.rotation.order = 'ZXY'

  function update(score: Score) {
    const { x, y, frame, width, sky, prelude, radius } = score
    uniforms.uFrame.value = frame
    uniforms.uView.value.set(width, STAGE_HEIGHT)
    uniforms.uOrigin.value.set(x, y)
    uniforms.uPrelude.value = prelude
    uniforms.uEnding.value = score.ending
    uniforms.uPortrait.value = score.portrait
    background.scale.set(width, STAGE_HEIGHT, 1)
    background.material.uniforms.uExposure.value = sky
    background.material.uniforms.uTip.value = score.tip
    const stretch = ease(6, 14, frame)
    ring.material.uniforms.uRadius.value = radius
    ring.material.uniforms.uPower.value = mix(
      ease(3.6, 5, frame) * (1 - ease(21, 27, frame)),
      0.62, prelude,
    )
    ring.visible = radius > 1 && ring.material.uniforms.uPower.value > 0
    ring.rotation.set(Math.acos(0.386 - stretch * 0.038), 0, 0.54 + prelude * 0.12, 'ZXY')
    ring.scale.setScalar(radius)
    ring.position.set(x - radius * (0.115 + 0.133 * stretch), y + radius * (0.056 - 0.031 * stretch), 0)
  }

  return { uniforms, background, ring, update }
}

export type FieldUniforms = ReturnType<typeof makeField>['uniforms']

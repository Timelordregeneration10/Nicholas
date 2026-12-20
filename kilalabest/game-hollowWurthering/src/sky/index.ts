import { skyTexture } from '../../../story/sky'
import { AdditiveBlending, BufferAttribute, BufferGeometry, Group, Points, ShaderMaterial, Vector2 } from 'three'
import { shaderPlane } from '../graphics'
import { ease, mix, seeded } from '../math'
import eye from './eye.frag.glsl?raw'
import starsVertex from './stars.vert.glsl?raw'
import starsFragment from './stars.frag.glsl?raw'

const RX = 13
const RY = 18

function stardust() {
  const random = seeded(20913)
  const count = 7400
  const positions = new Float32Array(count * 3)
  const sizes = new Float32Array(count)
  const seed = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    const z = random()
    positions.set([(random() - 0.5) * 2.85, (random() - 0.5) * 2.85, z], i * 3)
    sizes[i] = 1.1 + z * z * 3.6 + Math.pow(random(), 42) * 14
    if (i % 173 === 0) {
      sizes[i] += 21
    }
    seed[i] = random()
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(positions, 3))
  geometry.setAttribute('aSeed', new BufferAttribute(seed, 1))
  geometry.setAttribute('aSize', new BufferAttribute(sizes, 1))
  return geometry
}

export function makeEyes(image: HTMLCanvasElement) {
  const cloud = skyTexture
  const size = new Vector2()
  const spread = new Vector2()
  const common = {
    uTime: { value: 0 },
    uScroll: { value: 0 },
    uTilt: { value: 0 },
  }
  function pupil() {
    return shaderPlane({
      fragmentShader: eye,
      uniforms: {
        ...common,
        uGlow: { value: 0 },
        uCloud: { value: cloud },
        uDisk: { value: size },
      },
    }, RX * 2.24, RY * 2.24, 21)
  }
  const left = pupil()
  const right = pupil()
  const stars = new Points(stardust(), new ShaderMaterial({
    vertexShader: starsVertex,
    fragmentShader: starsFragment,
    blending: AdditiveBlending,
    depthWrite: false,
    depthTest: false,
    transparent: true,
    uniforms: {
      ...common,
      uSize: { value: spread },
      uPixels: { value: 1 },
    },
  }))
  stars.renderOrder = 22
  stars.frustumCulled = false
  const group = new Group()
  group.add(right, stars)
  function update(t: number, ambient: number, initial: number, aspect: number, pixels: number) {
    common.uTime.value = ambient
    common.uScroll.value = Math.min(1, t / 1.98)
    const height = initial * mix(1, .42, ease(.1, 2.35, t))
    size.set(height * image.width / image.height, height)
    spread.set(initial * Math.min(1.6, aspect), initial * 1.07)
    common.uTilt.value = 0
    right.material.uniforms.uGlow.value = 1 - ease(2.27, 3.26, t)
    stars.material.uniforms.uPixels.value = pixels
    stars.visible = t < 1.98
  }
  return { left, right, group, update }
}

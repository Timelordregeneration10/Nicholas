import {
  AdditiveBlending, BufferAttribute, BufferGeometry, DoubleSide, Group, Mesh, ShaderMaterial,
  Vector3,
} from 'three'
import { ease, mix, seeded } from '../math'
import type { Score } from './score'

type Point = [number, number, number]

function ribbon(segments: number, tint: Vector3) {
  const vertices = new Float32Array((segments + 1) * 6)
  const uvs = new Float32Array((segments + 1) * 4)
  const index: number[] = []
  for (let i = 0; i <= segments; i++) {
    uvs.set([i / segments, 0, i / segments, 1], i * 4)
    const a = i * 2
    if (i < segments) {
      index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
    }
  }
  const geometry = new BufferGeometry()
  const position = new BufferAttribute(vertices, 3)
  geometry.setIndex(index)
  geometry.setAttribute('position', position)
  geometry.setAttribute('uv', new BufferAttribute(uvs, 2))

  const material = new ShaderMaterial({
    uniforms: { uTint: { value: tint }, uAlpha: { value: 1 } },
    transparent: true,
    depthTest: false,
    depthWrite: false,
    side: DoubleSide,
    blending: AdditiveBlending,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      varying vec2 vUv;
      uniform vec3 uTint;
      uniform float uAlpha;
      void main() {
        float a = abs(vUv.y - .5) * 2.;
        float aa = fwidth(vUv.y);
        float edge = (1. - smoothstep(.03, .106 + aa, a)) * min(1., .167 / max(.001, aa));
        float glow = exp(-a * 3.) * .59 + exp(-a * 12.);
        float weight = smoothstep(.0, .12, vUv.x) * (1. - smoothstep(.82, 1., vUv.x));
        gl_FragColor = vec4(uTint * glow + vec3(1.,.93,.79) * edge, weight * uAlpha);
      }`,
  })
  material.forceSinglePass = true
  const mesh = new Mesh(geometry, material)
  mesh.renderOrder = 5
  mesh.frustumCulled = false
  function trace(at: (t: number, i: number) => Point, width: number, alpha: number) {
    mesh.visible = alpha > 0.001
    if (!mesh.visible) {
      return
    }
    material.uniforms.uAlpha.value = alpha
    let point = at(0, 0)
    let previous = point
    for (let i = 0; i <= segments; i++) {
      const t = i / segments
      const next = i < segments ? at((i + 1) / segments, i + 1) : point
      const dx = next[0] - previous[0]
      const dy = next[1] - previous[1]
      const w = width * (0.46 + Math.sin(Math.PI * t) * 0.54) / Math.max(0.1, Math.hypot(dx, dy))
      const [x, y, z] = point
      position.setXYZ(i * 2, x - dy * w, y + dx * w, z)
      position.setXYZ(i * 2 + 1, x + dy * w, y - dx * w, z)
      previous = point
      point = next
    }
    position.needsUpdate = true
  }
  return { mesh, trace }
}

const faults = [
  [0, 0, 20, 31, 36, 38, 16, 11, -19, -8, 15, -13, -19, 0],
  [0, -10, -26, -48, -55, -70, -62, -37, -21, -22, -6, 25, 12, 0],
  [0, -7, -18, -30, -39, -50, -56, -27, -10, -9, 3, 0, 16, 0],
  [0, 4, 18, 22, 48, 65, 32, 29, 27, 24, 16, 28, 46, 0],
  [0, 4, 18, 22, 48, 65, 32, 29, 27, 24, 16, 28, 46, 0],
  [0, -9, -12, 3, 11, 17, 24, 28, 29, 23, 42, 19, 14, 0],
] as const

export function makeArcs() {
  const group = new Group()
  const random = seeded(57747)
  const breakLine = ribbon(faults[0].length - 1, new Vector3(1, 0.25, 0.11))
  group.add(breakLine.mesh)
  const threads = Array.from({ length: 14 }, (_, i) => {
    const tint = i < 9 ? new Vector3(1, 0.12, 0.045) : new Vector3(0.2, 0.64, 1)
    const { mesh, trace } = ribbon(34, tint)
    group.add(mesh)
    const yaw = i % 2 ? 1.35 + random() * 0.53 : 2.78 + random() * 0.56
    const speed = 0.029 + random() * 0.065
    const seed = random()
    return (score: Score) => {
      const f = score.frame
      const progress = (seed + (f + 19) * speed) % 1
      const force = Math.sin(progress * Math.PI)
      const warm = ease(6, 12, f) * (1 - ease(23, 29, f))
      const alpha = (i < 9 ? warm : 0.51 + 0.3 * score.prelude) * force
      const angle = yaw + Math.sin(0.17 * f + i) * 0.22
      trace(t => {
        const distance = 735 * (progress - 0.44 + t * 0.55)
        const r = Math.max(1, distance)
        const z = Math.sin(r * 0.008 + seed) * 57
        const turn = angle + Math.sin(r * 0.003 + i) * 0.23
        return [Math.cos(turn) * r, Math.sin(turn) * r, z]
      }, 3 + seed * 4.5, alpha)
    }
  })

  function pose(score: Score) {
    const f = score.frame
    group.position.set(score.x, score.y, 0)
    group.visible = f < 31
    if (!group.visible) {
      return
    }
    const flash = 0.43 * ease(5.8, 7, f) * (1 - ease(7, 8, f)) +
      ease(12, 13.8, f) * (1 - ease(16, 18.5, f)) +
      0.7 * ease(19, 20, f) * (1 - ease(22, 24, f)) +
      ease(24, 25.8, f) * (1 - ease(26.5, 28, f))
    const j = Math.abs(f - 12) % (faults.length - 1)
    const angle = 2.163 + 0.02 * Math.sin(0.47 * f) - 0.15 * score.portrait
    breakLine.trace((t, i) => {
      const offset = mix(faults[Math.floor(j)][i], faults[Math.ceil(j)][i], j % 1)
      const d = t * 773
      return [Math.cos(angle) * d - Math.sin(angle) * offset,
        Math.sin(angle) * d + Math.cos(angle) * offset, -0.05 * d]
    }, 9 + flash * 21, flash)
    for (const draw of threads) {
      draw(score)
    }
  }
  return { group, pose }
}

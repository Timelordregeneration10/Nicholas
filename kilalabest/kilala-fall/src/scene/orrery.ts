import {
  DoubleSide, Float32BufferAttribute, InstancedBufferGeometry, Mesh, ShaderMaterial, Vector3,
} from 'three'
import type { Shot } from '../shot'
import { randomSequence, smooth } from '../timeline'
import vertexShader from '../shaders/orrery.vert.glsl?raw'
import fragmentShader from '../shaders/orrery.frag.glsl?raw'

const sectors = 8
const stride = 5.2
const levels = 24
const half = Math.PI / sectors
const axis = new Vector3(0, 0, 1)

const glass = 0
const brass = 1
const lamp = 2
const ivory = 3
const crystal = 4
const polar = (r: number, a: number, z = 0) => new Vector3(r * Math.cos(a), r * Math.sin(a), z)

// A single eighth of a cast astronomical dial, its ribs, leaf-shaped
// tracery and cut stones. GLSL winds successive copies around the descent.
function sector() {
  const vertices: number[] = []
  const surfaces: number[] = []
  const indices: number[] = []

  function point(p: Vector3, type: number) {
    vertices.push(p.x, p.y, p.z)
    surfaces.push(type)
  }

  function girder(a: Vector3, b: Vector3, width: number, depth: number, type: number) {
    const i = surfaces.length
    const tangent = b.clone().sub(a).normalize()
    const normal = tangent.clone().cross(axis)
    if (normal.lengthSq() < .0001) {
      normal.copy(a).setZ(0)
    }
    normal.normalize()
    const across = tangent.clone().cross(normal).normalize()
    for (const end of [a, b]) {
      for (const [u, v] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
        point(end.clone().addScaledVector(normal, u * width / 2)
          .addScaledVector(across, v * depth / 2), type)
      }
    }
    for (let n = 0; n < 4; n++) {
      const j = i + n
      const k = i + (n + 1) % 4
      indices.push(j, k, k + 4, j, k + 4, j + 4)
    }
    indices.push(i, i + 2, i + 1, i, i + 3, i + 2, i + 4, i + 5, i + 6, i + 4, i + 6, i + 7)
  }

  function gem(r: number, a: number, z: number, w: number, h: number, type: number) {
    const i = surfaces.length
    point(polar(r - h, a, z), type)
    point(polar(r + h, a, z), type)
    for (let n = 0; n < 6; n++) {
      const phase = n * Math.PI / 3
      point(polar(r, a + w * Math.cos(phase) / r, z + w * Math.sin(phase)), type)
      const j = i + 2 + n
      const k = i + 2 + (n + 1) % 6
      indices.push(i, j, k, i + 1, k, j)
    }
  }

  function arc(r: number, z: number, width: number, depth: number, type: number, extent = half) {
    for (let n = -4; n < 4; n++) {
      girder(polar(r, extent * n / 4 - .001, z), polar(r, extent * (n + 1) / 4 + .001, z),
        width, depth, type)
    }
  }

  arc(3.93, 0, .47, .23, glass)
  arc(3.68, 0, .052, .32, brass)
  arc(4.18, 0, .069, .36, brass)
  arc(3.73, -.16, .047, .035, lamp)
  arc(3.27, .2, .024, .07, brass)
  arc(3.22, .2, .018, .024, ivory, half * .83)
  arc(4.48, 1.83, .18, .14, glass)
  arc(4.39, 1.83, .032, .04, lamp)

  for (let i = -7; i <= 7; i++) {
    const a = i * half / 8
    const tick = i % 4 ? .14 : .29
    girder(polar(4.07 - tick, a, -.134), polar(4.07, a, -.134),
      .024, .022, i % 4 ? brass : ivory)
  }
  for (const side of [-1, 1]) {
    // Hollow petals catch light on opposing facets as the camera banks.
    const edge = (t: number) => polar(2.79 + 1.07 * t, side * .085 * Math.sin(t * Math.PI), -.28)
    const scroll = (t: number) => polar(3.54 + .19 * Math.sin(t * 5.4), side * half * t, -.14)
    for (let i = 0; i < 8; i++) {
      girder(edge(i / 8), edge((i + 1) / 8), .032, .057, brass)
      girder(scroll(i / 8), scroll((i + 1) / 8), .022, .023, brass)
    }
    const angle = side * .163
    girder(polar(3.99, 0), polar(4.19, angle * 2, 2.57), .13, .196, glass)
    girder(polar(4.19, angle * 2, 2.57), polar(3.99, 0, stride), .13, .196, glass)
    girder(polar(3.84, angle), polar(3.84, angle, stride), .057, .036, lamp)
    girder(polar(4.14, angle), polar(4.14, angle, stride), .185, .17, glass)
    girder(polar(3.558, angle), polar(3.558, angle, stride), .018, .02, brass)
    gem(3.47, angle, 0, .11, .19, crystal)
    gem(3.82, angle, 2.65, .15, .234, ivory)
  }
  girder(polar(4.07, 0), polar(4.07, 0, stride), .47, .46, glass)
  girder(polar(3.81, 0), polar(3.81, 0, stride), .07, .13, lamp)
  gem(3.39, 0, -.27, .157, .344, crystal)
  gem(2.72, 0, -.27, .063, .157, ivory)

  const random = randomSequence(447)
  for (let i = 0; i < 27; i++) {
    const r = 4.38 + random() * 1.54
    const a = (random() - .5) * half * 2
    const z = random() * stride
    const len = .18 + random() * 1.27
    girder(polar(r, a, z), polar(r, a, z + len), .16 + random() * .64,
      .08 + .4 * random(), random() > .86 ? brass : glass)
  }

  const geometry = new InstancedBufferGeometry()
  geometry.setIndex(indices)
  geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3))
  geometry.setAttribute('surface', new Float32BufferAttribute(surfaces, 1))
  geometry.instanceCount = levels * sectors
  return geometry
}

export function orrery() {
  const uniforms = {
    uTime: { value: 0 }, uTravel: { value: 0 }, uShow: { value: 0 },
    uFire: { value: 0 }, uStride: { value: stride }, uCount: { value: sectors },
  }
  const material = new ShaderMaterial({
    uniforms, vertexShader, fragmentShader, transparent: true, side: DoubleSide,
  })
  material.forceSinglePass = true
  const mesh = new Mesh(sector(), material)
  mesh.frustumCulled = false
  mesh.renderOrder = -60
  function update(s: Shot) {
    mesh.visible = s.tunnel > 0
    uniforms.uTime.value = s.clock
    uniforms.uTravel.value = s.travel
    uniforms.uShow.value = s.tunnel
    uniforms.uFire.value = smooth(11.51, 15.36, s.t)
  }
  return { mesh, update }
}

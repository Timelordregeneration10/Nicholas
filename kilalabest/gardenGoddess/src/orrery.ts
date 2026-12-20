import { DoubleSide, Mesh, ShaderMaterial, type Scene } from 'three'
import { instances, type Uniforms } from '@lake/materials'
import { gates } from './story'
import vertexShader from './shaders/orrery.vert.glsl?raw'
import fragmentShader from './shaders/orrery.frag.glsl?raw'

// Radius offset, tube radius, inclination, meridian. The sapphire rim
// stays fixed to the opening while the other circles precess around it.
const rings = [
  [0, .076, 0, 0],
  [-.102, .014, 0, 0],
  [.105, .016, 0, 0],
  [.19, .011, 0, 0],
  [.53, .031, .83, .8],
  [.59, .012, .83, .8],
  [.75, .024, -.91, -.51],
  [.31, .014, .53, 1.41],
]
const satellites = [0, 4, 6, 7]
const counts = [12, 5, 4, 3]

export function orrery(scene: Scene, shared: Uniforms) {
  const planets: number[] = []
  const paths: number[] = []
  satellites.forEach((ring, i) => {
    for (let k = 0; k < counts[i]; k++) {
      const size = i === 0 ? .109 : k === 0 ? .187 : .061 + .034 * i
      planets.push(...rings[ring])
      paths.push(k / counts[i], size, i, k)
    }
  })
  function build(spheres: boolean) {
    const geometry = spheres
      ? instances(32, 16, { band: planets, path: paths })
      : instances(512, 12, { band: rings.flat() })
    const material = new ShaderMaterial({
      uniforms: shared, vertexShader, fragmentShader, side: DoubleSide,
      transparent: true, defines: spheres ? { PLANET: 1 } : {},
    })
    material.forceSinglePass = true
    const mesh = new Mesh(geometry, material)
    mesh.frustumCulled = false
    mesh.renderOrder = 1
    scene.add(mesh)
    return mesh
  }
  const cage = build(false)
  const moons = build(true)
  return (distance: number) => {
    const depth = gates[1] - distance
    cage.visible = moons.visible = depth > -1.9 && depth < 11.4
  }
}

import { DoubleSide, Group, Mesh, ShaderMaterial } from 'three'
import { flowers, butterflies } from './art'
import { instances, type Art, type Uniforms } from './materials'
import { randomSequence } from './motion'
import driftVertex from './shaders/drift.vert.glsl?raw'
import driftFragment from './shaders/drift.frag.glsl?raw'

export function createLakeside(art: Art, shared: Uniforms) {
  const group = new Group()
  function batch(kind: 'BLOOMS' | 'RINGS' | 'BUTTERFLIES') {
    const flying = kind === 'BUTTERFLIES'
    const random = randomSequence(flying ? 19 : 173)
    const layout = flying ? butterflies : flowers
    const attributes = layout.flatMap(() => [random(), random(), random(), random()])
    const geometry = instances(flying ? 8 : 1, flying ? 3 : 1, {
      layoutData: layout.flat(), variation: attributes,
    })
    const material = new ShaderMaterial({
      defines: { [kind]: 1 },
      uniforms: { ...shared, uArt: { value: flying ? art.butterfly : art.blooms } },
      vertexShader: driftVertex,
      fragmentShader: driftFragment,
      side: DoubleSide, transparent: true, depthWrite: false,
    })
    material.forceSinglePass = true
    const mesh = new Mesh(geometry, material)
    mesh.frustumCulled = false
    mesh.renderOrder = flying ? 7 : 6
    if (kind === 'RINGS') {
      mesh.layers.set(1)
      mesh.renderOrder = 5
    }
    group.add(mesh)
  }
  batch('RINGS')
  batch('BLOOMS')
  batch('BUTTERFLIES')
  return group
}

import {
  AddEquation, CustomBlending, DoubleSide, Group, Mesh, OneFactor, PlaneGeometry,
  ShaderMaterial, SrcAlphaFactor, ZeroFactor,
} from 'three'
import { instances, type Uniforms } from './materials'
import { randomSequence } from './motion'
import lightVertex from './shaders/light.vert.glsl?raw'
import lightFragment from './shaders/light.frag.glsl?raw'
import sprayVertex from './shaders/spray.vert.glsl?raw'
import sprayFragment from './shaders/spray.frag.glsl?raw'

export function createLight(shared: Uniforms) {
  const group = new Group()
  const random = randomSequence(756)
  function lights(effect: string, count: number, order: number) {
    const seed = Array.from({ length: count * 4 }, random)
    const drift = Array.from({ length: count * 4 }, random)
    const geometry = instances(1, 1, { seed, drift })
    const material = new ShaderMaterial({
      defines: { [effect]: 1 }, uniforms: shared,
      vertexShader: lightVertex, fragmentShader: lightFragment,
      transparent: true, depthWrite: false,
      // Light contributes radiance to the mirror without obscuring the sky.
      blending: CustomBlending, blendEquation: AddEquation,
      blendSrc: SrcAlphaFactor, blendDst: OneFactor,
      blendSrcAlpha: ZeroFactor, blendDstAlpha: OneFactor,
    })
    const mesh = new Mesh(geometry, material)
    mesh.frustumCulled = false
    mesh.renderOrder = order
    group.add(mesh)
    return mesh
  }
  lights('STARS', 260, -3)
  lights('RAYS', 67, -2)
  lights('FIREFLIES', 155, 8).layers.set(1)
  const beads = lights('BEADS', 660, 9)
  // Two half cylinders let the far side of the splash pass behind the dress.
  const sheet = new PlaneGeometry(1, 1, 190, 14)
  const splash = [1, -1].map(side => {
    const material = new ShaderMaterial({
      uniforms: { ...shared, uSide: { value: side } },
      vertexShader: sprayVertex, fragmentShader: sprayFragment,
      transparent: true, depthWrite: false, side: DoubleSide,
    })
    material.forceSinglePass = true
    const mesh = new Mesh(sheet, material)
    mesh.frustumCulled = false
    mesh.renderOrder = side === 1 ? 5 : 1
    group.add(mesh)
    return mesh
  })
  function update(frame: number) {
    beads.visible = frame > 3
    for (const mesh of splash) mesh.visible = frame > 4 && frame < 42
  }
  return { group, update }
}

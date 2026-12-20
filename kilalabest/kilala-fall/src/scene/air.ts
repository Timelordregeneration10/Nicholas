import {
  AdditiveBlending, DoubleSide, Group, Mesh, NormalBlending, ShaderMaterial, Vector2,
} from 'three'
import { instances } from '@lake/materials'
import { medallion, type Shot } from '../shot'
import { LAND, randomSequence, smooth } from '../timeline'
import vertexShader from '../shaders/air.vert.glsl?raw'
import fragmentShader from '../shaders/air.frag.glsl?raw'

type Layer = 'STARS' | 'STREAKS' | 'PETALS' | 'UPDRAFT' | 'WISP' | 'POLLEN'

export function air(view: Vector2) {
  const group = new Group()
  const random = randomSequence(73)
  const uniforms = {
    uTime: { value: 0 }, uClock: { value: 0 }, uTravel: { value: 0 },
    uRush: { value: 0 }, uView: { value: view },
    uUpdraft: { value: 0 }, uRelease: { value: 0 }, uLift: { value: 0 },
    uWide: { value: 0 }, uPan: { value: new Vector2() }, uGround: { value: medallion },
  }

  function layer(kind: Layer, count: number, order: number) {
    const petal = kind === 'PETALS' || kind === 'UPDRAFT'
    const detail = petal ? 5 : 1
    const seed = Array.from({ length: count * 4 }, random)
    const phase = Array.from({ length: count * 4 }, random)
    const geometry = instances(kind === 'WISP' ? 96 : detail, detail, { seed, phase })
    const material = new ShaderMaterial({
      uniforms, vertexShader, fragmentShader,
      defines: { [kind]: 1 }, blending: petal ? NormalBlending : AdditiveBlending,
      depthWrite: false, transparent: true, side: DoubleSide,
    })
    material.forceSinglePass = true
    const mesh = new Mesh(geometry, material)
    mesh.frustumCulled = false
    mesh.renderOrder = order
    group.add(mesh)
    return mesh
  }
  layer('STARS', 1180, 2)
  const streaks = layer('STREAKS', 275, 3)
  layer('PETALS', 198, 4)
  const wisps = layer('WISP', 6, 5)
  const rising = layer('UPDRAFT', 168, 6)
  const pollen = layer('POLLEN', 216, 7)
  function update(s: Shot) {
    uniforms.uTime.value = s.t
    uniforms.uClock.value = s.clock
    uniforms.uTravel.value = s.travel
    uniforms.uRush.value = s.rush
    uniforms.uUpdraft.value = s.updraft
    uniforms.uRelease.value = smooth(LAND - .29, LAND + 1.86, s.t)
    uniforms.uLift.value = s.lift
    uniforms.uWide.value = s.wide
    uniforms.uPan.value.set(s.panX, s.panY)
    streaks.visible = s.rush > 0 || s.t < 4
    wisps.visible = s.updraft > 0
    rising.visible = wisps.visible
    pollen.visible = wisps.visible
  }
  return { group, update }
}

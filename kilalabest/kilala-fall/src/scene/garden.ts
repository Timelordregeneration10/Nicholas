import {
  DoubleSide, Mesh, PlaneGeometry, Scene, ShaderMaterial, Vector2, Vector4,
  type PerspectiveCamera, type Texture, type WebGLRenderer,
} from 'three'
import { instances, quad, type Uniforms } from '@lake/materials'
import { entryWidth, gate } from '@garden/arch'
import { plantBorders } from '@garden/blossoms'
import { archHeight, dial, entry, gates, shore } from '@garden/story'
import landscape from '@garden/shaders/garden.frag.glsl?raw'
import bankVertex from '@garden/shaders/banks.vert.glsl?raw'
import bankFragment from '@garden/shaders/banks.frag.glsl?raw'
import type { Paintings } from '../assets'
import { threshold } from '../arrival'
import { degrees, landingYaw } from '../choreography'
import { medallion, type Shot } from '../shot'
import { randomSequence } from '../timeline'
import contact from '../shaders/contact.frag.glsl?raw'

function plant(scene: Scene, art: Paintings, shared: Uniforms) {
  const random = randomSequence(1405)
  function row(texture: Texture, placement: number[], overhead: boolean) {
    const material = new ShaderMaterial({
      defines: overhead ? { WISTERIA: 1 } : {},
      uniforms: { ...shared, uArt: { value: texture }, uRegion: { value: overhead ? -1 : 0 } },
      vertexShader: bankVertex, fragmentShader: bankFragment,
      side: DoubleSide, transparent: true,
    })
    material.forceSinglePass = true
    const mesh = new Mesh(instances(30, 8, { placement }), material)
    mesh.renderOrder = overhead ? 3 : 2
    mesh.frustumCulled = false
    scene.add(mesh)
    return mesh
  }

  const bushes: number[] = []
  for (let z = gates[0] - .32; z > -3.8; z -= .9 + random() * .52) {
    for (const side of [1, -1]) {
      bushes.push(z - .39 * random(), side, random(), random())
    }
  }
  row(art.roses, bushes, false)
  const canopy = row(art.wisteria, [11.7, -1, .42, .73, 6.2, 1, .3, .12, 2.76, -1, .69, .4], true)
  const borders = plantBorders(scene, shared, true)
  return (distance: number, eye: number) => {
    canopy.position.y = Math.max(0, eye - 1.43) * .91
    borders(distance)
  }
}

// Only the first stretch of the garden is in view. The distant regions of
// the shared sky shader remain behind the first gate and need no extra art.
export function createGarden(art: Paintings, view: Vector2, noise: Texture) {
  const shared = {
    uView: { value: view }, uAim: { value: new Vector4() }, uOrigin: { value: new Vector2() },
    uFace: { value: new Vector4(0, 0, .1, 0) }, uWeather: { value: new Vector4(0, 0, 0, 1) },
    uEntry: { value: new Vector2(entry.distance, 0) },
    uGates: { value: new Vector2(...gates) }, uHeight: { value: archHeight },
    uOrbit: { value: new Vector2(dial.radius, dial.center) }, uShore: { value: shore },
    uNoise: { value: noise }, uTravel: { value: 0 }, uTime: { value: 0 }, uProgress: { value: 0 },
  }
  const vista = quad(landscape, {
    ...shared, uEden: { value: art.eden }, uMarble: { value: art.marble }, uRoses: { value: art.roses },
    uAether: { value: art.eden }, uNight: { value: art.eden },
  })
  const garden = new Scene()
  const entrance = gate(garden, art.arcade, shared, true)
  const blossoms = plant(garden, art, shared)
  const shadow = new Mesh(new PlaneGeometry(4.8, 4.8), new ShaderMaterial({
    uniforms: { uHeight: { value: 0 }, uUpdraft: { value: 0 } },
    transparent: true, depthWrite: false,
    vertexShader: `
      varying vec2 vPoint;
      void main() {
        vPoint = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: contact,
  }))
  shadow.rotation.set(-Math.PI / 2, landingYaw * degrees, 0, 'YXZ')
  shadow.position.set(0, .004, threshold - medallion)
  garden.add(shadow)

  function render(renderer: WebGLRenderer, camera: PerspectiveCamera, s: Shot) {
    // Align the paved path and beds with the garden, then restore the
    // camera before rendering the performer, whose origin is the medallion.
    const z = camera.position.z
    camera.position.z += threshold
    const distance = -camera.position.z
    shared.uWeather.value.x = s.updraft * .82
    shared.uAim.value.set(s.axisX, .5 - s.axisY, s.focal, 0)
    shared.uOrigin.value.set(s.shift, s.eye)
    shared.uTime.value = s.clock
    shared.uTravel.value = distance
    shadow.material.uniforms.uHeight.value = s.lift
    shadow.material.uniforms.uUpdraft.value = s.updraft
    shared.uEntry.value.y = entry.height * entryWidth(s.aspect)
    entrance(distance, s.aspect)
    blossoms(distance, s.eye)
    renderer.render(vista, camera)
    renderer.render(garden, camera)
    camera.position.z = z
  }
  return { render, passes: [vista, garden] }
}

import {
  DoubleSide, Mesh, PerspectiveCamera, Scene, ShaderMaterial,
  Vector2, Vector4, type Texture, type WebGLRenderer,
} from 'three'
import { instances, quad, type Uniforms } from '@lake/materials'
import { archHeight, beds, dial, entry, gates, randomSequence, shore, waterStart, type Frame } from './story'
import type { Paintings } from './world'
import { entryWidth, gate } from './arch'
import { plantBorders } from './blossoms'
import { orrery } from './orrery'
import { createVisitor } from './visitor'
import { createAtmosphere } from './particles'
import environment from './shaders/garden.frag.glsl?raw'
import flowerVertex from './shaders/banks.vert.glsl?raw'
import flowerFragment from './shaders/banks.frag.glsl?raw'

const gardenLimits = [0, ...gates, shore]

function planting(scene: Scene, paintings: Paintings, shared: Uniforms) {
  const random = randomSequence(1405)
  function row(art: Texture, layout: number[], color: number, branch = false) {
    const material = new ShaderMaterial({
      uniforms: { ...shared, uArt: { value: art }, uRegion: { value: color } },
      defines: branch ? { WISTERIA: 1 } : {},
      vertexShader: flowerVertex,
      fragmentShader: flowerFragment,
      side: DoubleSide, transparent: true,
    })
    material.forceSinglePass = true
    const mesh = new Mesh(instances(30, 8, { placement: layout }), material)
    mesh.frustumCulled = false
    mesh.renderOrder = branch ? 3 : 2
    scene.add(mesh)
  }

  // Each clump curves out from the path. The far end shares the next
  // clump's shadow, so the beds still have volume in a grazing view.
  beds.forEach((name, region) => {
    const layout: number[] = []
    for (let z = gardenLimits[region + 1] - .32; z > gardenLimits[region]; z -= .9 + random() * .52) {
      for (const side of [1, -1]) {
        layout.push(z - .39 * random(), side, random(), random())
      }
    }
    row(paintings[name], layout, region)
  })
  row(paintings.wisteria, [
    38.6, -1, .63, .77, 35.96, 1, .47, .04,
    29.63, 1, .32, .35, 11.7, -1, .42, .73,
    6.2, 1, .3, .12, 2.76, -1, .69, .4,
  ], -1, true)
}

export function createGarden(renderer: WebGLRenderer, art: Paintings, butterfly: Texture,
  view: Vector2, waves: Texture) {
  const camera = new PerspectiveCamera(50, 1, .035, 55)
  const scene = new Scene()
  const shared = {
    uAim: { value: new Vector4() }, uOrigin: { value: new Vector2() },
    uView: { value: view }, uWeather: { value: new Vector4() },
    uFace: { value: new Vector4() },
    uEntry: { value: new Vector2(entry.distance, 0) },
    uGates: { value: new Vector2(...gates) }, uHeight: { value: archHeight },
    uOrbit: { value: new Vector2(dial.radius, dial.center) },
    uTravel: { value: 0 }, uProgress: { value: 0 }, uTime: { value: 0 },
    uShore: { value: shore }, uNoise: { value: waves },
  }
  const background = quad(environment, {
    ...shared, uEden: { value: art.eden }, uAether: { value: art.aether },
    uNight: { value: art.nocturne }, uMarble: { value: art.marble }, uRoses: { value: art.roses },
  })
  background.material.transparent = true
  const entrance = gate(scene, art.arcade, shared, true)
  const arch = gate(scene, art.arcade, shared)
  const spin = orrery(scene, shared)
  planting(scene, art, shared)
  const buds = plantBorders(scene, shared)
  const visitor = createVisitor(art, shared)
  const air = createAtmosphere(butterfly, art.sylph, shared)

  function render(s: Frame, compact: boolean) {
    const { distance, eye, yaw, horizon, focal, shift, roll, toLake } = s.path
    const a = s.actor
    shared.uFace.value.set(
      (a.x - .5) * s.aspect - .018 * s.panX - (a.id === 0 ? .03 * a.size : 0),
      .5 - a.top - a.size * .125, a.size * .12, a.presence,
    )
    shared.uTime.value = s.time
    shared.uTravel.value = distance
    shared.uProgress.value = s.progress
    shared.uAim.value.set(yaw, horizon, focal, roll)
    shared.uOrigin.value.set(shift, eye)
    shared.uWeather.value.set(s.rush, toLake, Math.abs(s.speed), s.ambient)
    camera.aspect = s.aspect
    camera.fov = 2 * Math.atan(.5 / focal) * 180 / Math.PI
    camera.position.set(shift, eye, -distance)
    camera.rotation.z = roll
    camera.updateProjectionMatrix()
    camera.projectionMatrix.elements[8] = -2 * yaw / s.aspect
    camera.projectionMatrix.elements[9] = 2 * horizon - 1
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    shared.uEntry.value.y = entry.height * entryWidth(s.aspect)
    entrance(distance, s.aspect)
    arch(distance, s.aspect)
    spin(distance)
    buds(distance)

    renderer.render(background, camera)
    renderer.render(scene, camera)
    visitor.render(renderer, s, compact)
    air.render(renderer, camera, s)
  }

  function light(s: Frame) {
    if (s.progress < waterStart) {
      air.gifts(renderer, camera)
    }
  }

  const passes = [background, scene, ...air.passes, visitor.scene]
  return { render, camera, light, touch: air.touch, passes }
}

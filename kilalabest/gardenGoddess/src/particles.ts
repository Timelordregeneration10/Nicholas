import {
  AdditiveBlending, DoubleSide, Mesh, NormalBlending, Scene, ShaderMaterial,
  Vector4, type Camera, type Texture, type WebGLRenderer,
} from 'three'
import { instances, type Uniforms } from '@lake/materials'
import { handFlower } from './blossoms'
import { clamp, randomSequence, type Frame } from './story'
import { guide, offering } from './guide'
import windVertex from './shaders/wind.vert.glsl?raw'
import windFragment from './shaders/wind.frag.glsl?raw'
import lightVertex from './shaders/light.vert.glsl?raw'
import lightFragment from './shaders/light.frag.glsl?raw'
import trackVertex from './shaders/tracks.vert.glsl?raw'
import trackFragment from './shaders/tracks.frag.glsl?raw'

const touchCount = 4
type Layer = 'PETALS' | 'WINGS' | 'GUIDE' | 'SPARKS' | 'BLESSING' | 'TOUCH' | 'ARRIVAL'

function tracks(scene: Scene, uniforms: Uniforms) {
  const random = randomSequence(15338)
  function thread(beads: boolean) {
    const count = beads ? 56 : 5
    const band = Array.from({ length: count * 4 }, random)
    const geometry = instances(beads ? 1 : 128, 1, { band })
    const material = new ShaderMaterial({
      defines: beads ? { BEADS: 1 } : {},
      vertexShader: trackVertex, fragmentShader: trackFragment,
      blending: AdditiveBlending, depthWrite: false, depthTest: false,
      uniforms, side: DoubleSide, transparent: true,
    })
    material.forceSinglePass = true
    const mesh = new Mesh(geometry, material)
    mesh.frustumCulled = false
    mesh.renderOrder = beads ? 2 : 1
    scene.add(mesh)
    return mesh
  }
  const lines = thread(false)
  const lights = thread(true)
  return (s: Frame) => {
    const { id, presence, gift } = s.actor
    lines.visible = lights.visible = id > 0 && presence > .55 && gift < .97
    lines.geometry.instanceCount = id === 1 ? 5 : 3
  }
}

export function createAtmosphere(butterfly: Texture, sylph: Texture, shared: Uniforms) {
  const air = new Scene()
  const magic = new Scene()
  const random = randomSequence(8793)
  const contacts = Array.from({ length: touchCount }, () => new Vector4(0, 0, -3, 0))
  let next = 0
  const show = {
    ...shared, uGuide: { value: new Vector4() },
    uFrom: { value: new Vector4() }, uTo: { value: new Vector4() },
    uTouch: { value: contacts },
  }
  const rose = handFlower(air, show)
  const illuminate = tracks(magic, show)

  function cloud(kind: Layer, count: number, order: number, divisions = 1) {
    const seed = Array.from({ length: count * 4 }, random)
    const drift = Array.from({ length: count * 4 }, random)
    const glow = ['SPARKS', 'BLESSING', 'TOUCH', 'ARRIVAL'].includes(kind)
    const geometry = instances(divisions, Math.min(4, divisions), { seed, drift })
    const material = new ShaderMaterial({
      defines: { [kind]: 1, TOUCH_COUNT: touchCount },
      uniforms: { ...show, uWing: { value: kind === 'GUIDE' ? sylph : butterfly } },
      side: DoubleSide, transparent: true, depthWrite: false,
      depthTest: !glow,
      blending: glow ? AdditiveBlending : NormalBlending,
      vertexShader: glow ? lightVertex : windVertex,
      fragmentShader: glow ? lightFragment : windFragment,
    })
    material.forceSinglePass = true
    const mesh = new Mesh(geometry, material)
    mesh.renderOrder = order
    mesh.frustumCulled = false
    if (glow) {
      magic.add(mesh)
    } else {
      air.add(mesh)
    }
    return mesh
  }

  cloud('PETALS', 160, 1, 6)
  cloud('WINGS', 22, 2, 10)
  cloud('GUIDE', 1, 3, 16)
  cloud('SPARKS', 450, 4)
  cloud('BLESSING', 152, 5)
  cloud('TOUCH', touchCount * 24, 6)
  const arrival = cloud('ARRIVAL', 286, 3)

  function render(renderer: WebGLRenderer, camera: Camera, s: Frame) {
    const { actor } = s
    const [x, y] = offering(s)
    arrival.visible = actor.presence > 0 && actor.presence < .942
    rose.visible = actor.id === 0 && actor.presence > .5 && actor.gift < 1
    show.uFrom.value.set(x, y, actor.presence, actor.id)
    show.uTo.value.set(
      (s.handX - .5) * s.aspect, .5 - s.handTop - s.handSize * .44,
      actor.gift, s.flask,
    )
    show.uGuide.value.fromArray(guide(s, x, y))
    illuminate(s)
    renderer.render(air, camera)
  }

  function gifts(renderer: WebGLRenderer, camera: Camera) {
    renderer.render(magic, camera)
  }

  function touch(s: Frame, x: number, y: number, force: number) {
    contacts[next].set((x - .5) * s.aspect, .5 - y, s.time, clamp(force, .2, 1.6))
    next = (next + 1) % contacts.length
    return true
  }

  return { render, gifts, touch, passes: [air, magic] }
}

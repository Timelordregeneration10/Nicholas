import {
  AdditiveBlending, DoubleSide, Mesh, PerspectiveCamera, PlaneGeometry,
  Scene, ShaderMaterial, Vector2, Vector4, type WebGLRenderer,
} from 'three'
import type { Uniforms } from '@lake/materials'
import { names, smooth, type Frame } from './story'
import type { Paintings } from './world'
import skinVertex from './shaders/visitor.vert.glsl?raw'
import skinFragment from './shaders/visitor.frag.glsl?raw'
import haloFragment from './shaders/halo.frag.glsl?raw'

// Local landmarks in the 1024 × 1536 costume sheets. The centre of the
// nimbus follows the skull, while the visible eyelash follows the iris.
const heads = [
  { x: 456, y: 155, eye: [507, 175, 24, 17] },
  { x: 521, y: 189, eye: [577, 207, 26, 19] },
  { x: 477, y: 151, eye: [532, 173, 27, 18] },
]
const stature = 2.27

export function createVisitor(art: Paintings, shared: Uniforms) {
  const camera = new PerspectiveCamera(2 * Math.atan(.5) * 180 / Math.PI, 1, .035, 55)
  const scene = new Scene()
  const pose = {
    ...shared, uPose: { value: new Vector4() }, uKind: { value: 0 },
    uPan: { value: new Vector2() }, uLid: { value: 0 },
    uBody: { value: art.flora }, uEye: { value: new Vector4() },
  }
  const full = new PlaneGeometry(1, 1, 125, 181)
  const small = new PlaneGeometry(1, 1, 60, 92)
  const skin = new ShaderMaterial({
    uniforms: pose, vertexShader: skinVertex, fragmentShader: skinFragment,
    transparent: true, depthWrite: true, side: DoubleSide,
  })
  skin.forceSinglePass = true
  const body = new Mesh(full, skin)
  const halo = new Mesh(new PlaneGeometry(1, 1), new ShaderMaterial({
    uniforms: pose, transparent: true, depthWrite: false,
    blending: AdditiveBlending, fragmentShader: haloFragment,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
  }))
  halo.renderOrder = -1
  scene.add(halo, body)

  function render(renderer: WebGLRenderer, s: Frame, compact: boolean) {
    const a = s.actor
    if (a.presence < .001) {
      return
    }
    const head = heads[a.id]
    const depth = stature / a.size
    const x = (a.x - .5) * s.aspect - s.panX * .018
    const top = a.top + s.panY * .009
    camera.aspect = s.aspect
    camera.updateProjectionMatrix()
    pose.uKind.value = a.id
    pose.uBody.value = art[names[a.id]]
    pose.uPose.value.set(a.appear, a.hello, a.leave, a.gift)
    pose.uPan.value.set(s.panX, s.panY)
    pose.uEye.value.fromArray(head.eye)
    const blink = Math.abs((s.time + a.id * .917) % 5.64 - 3.79)
    const open = smooth(.14, .83, a.appear) * smooth(.02, .138, blink)
    pose.uLid.value = s.reduced ? 0 : 1 - open

    body.geometry = compact ? small : full
    body.position.set(x * depth, (.5 - top - a.size * .5) * depth, -depth)
    body.scale.set(stature, stature, stature)
    body.rotation.z = (a.id === 1 ? 1 : -1) * (.13 * (1 - a.appear) + .065 * a.leave)
    const center = body.position
    halo.position.set(
      center.x + stature * (head.x - 512) / 1536,
      center.y + stature * (768 - head.y) / 1536,
      center.z - .115,
    )
    if (a.id === 0) {
      // Compensate for the gap behind the head when projecting the wreath.
      const factor = -halo.position.z / depth
      halo.position.x *= factor
      halo.position.y *= factor
      halo.scale.setScalar(stature * (.514 + .02 * a.hello) * factor)
    } else {
      halo.scale.setScalar(stature * (.535 + .026 * a.hello))
    }
    halo.rotation.y = .19 * s.panX + .34 * (1 - a.appear)
    halo.rotation.x = .1 * s.panY
    renderer.render(scene, camera)
  }
  return { render, scene }
}

import {
  AdditiveBlending, BufferAttribute, BufferGeometry, MathUtils, Mesh, PerspectiveCamera,
  Points, Scene, ShaderMaterial, Vector2, Vector3, Vector4,
} from 'three'
import { clamp, random, ramp, type Point } from '../math'
import type { Frame } from '../motion'
import type { Assets } from './assets'
import { jellyFragment, jellyVertex } from './bell'
import { anchorZoom, diveCamera, fieldOfView, pitchPerWork } from './camera'
import { screen } from './screen'
import { createAnchor } from './anchor'
import light from './light.glsl?raw'
import water from './water.glsl?raw'
import floraShader from './flora.glsl?raw'
import motesShader from './motes.glsl?raw'

const school = [
  { x: -0.745, y: 1.38, z: 0.55, size: 1.32, phase: 0.1, tint: [0.36, 0.86, 1] },
  { x: 0.73, y: 2.05, z: -1.2, size: 0.91, phase: 3.1, tint: [0.56, 0.73, 1] },
  { x: -0.54, y: -4.25, z: -2.7, size: 0.98, phase: 5.3, tint: [0.86, 0.57, 1] },
  { x: 0.73, y: -3.5, z: 0.12, size: 1.2, phase: 1.7, tint: [0.4, 0.83, 1] },
  { x: -0.83, y: 5.57, z: -3.2, size: 0.66, phase: 2.3, tint: [0.68, 0.76, 1] },
  { x: 0.55, y: 6.3, z: -2.5, size: 0.65, phase: 1.14, tint: [0.68, 0.8, 1] },
]

function createSchool(scene: Scene, assets: Assets) {
  const pointer = new Vector3()
  const clock = { value: 0 }
  const meshes = school.map(fish => {
    const material = new ShaderMaterial({
      vertexShader: jellyVertex,
      fragmentShader: jellyFragment,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uMatcap: { value: assets.metal },
        uNormalMap: { value: assets.normal },
        uPhase: { value: fish.phase },
        uTime: clock,
        uTint: { value: new Vector3().fromArray(fish.tint) },
        uPointer: { value: pointer },
        uOpacity: { value: 1 },
      },
    })
    const mesh = new Mesh(assets.bell, material)
    mesh.frustumCulled = false
    mesh.renderOrder = 5
    scene.add(mesh)
    return mesh
  })

  return (frame: Frame, tip: Point, presence: number) => {
    const { journey, width, height, time } = frame
    const ratio = width / height
    const shift = Math.min(journey.position, journey.last) * pitchPerWork
    const travel = shift * 0.98
    clock.value = time
    pointer.set(tip.x, tip.y, presence)
    meshes.forEach((mesh, i) => {
      const fish = school[i]
      const beat = time * 2.58 + fish.phase
      const current = time * 0.26 + travel * 0.24 + fish.phase
      const altitude = MathUtils.euclideanModulo(fish.y + travel + time * 0.122 + 5.3, 14.8) - 5.3
      const depth = 1 - fish.z / 10
      const drift = Math.sin(current) * 0.047 + Math.cos(current * 0.54) * 0.039
      const x = (fish.x + drift) * 4.41 * ratio
      const y = altitude - 0.091 * Math.cos(beat) + Math.sin(current) * 0.17 + 0.53 * ramp(ratio, 1.14, 0.49)
      mesh.position.set(x * depth, y * depth - shift, fish.z + Math.sin(current * 0.87) * 0.27)
      mesh.rotation.set(0.14 * Math.sin(current) - 0.04, current * 0.75, -0.12 * Math.cos(current))
      mesh.scale.setScalar(fish.size * clamp(0.59 + ratio * 0.285, 0.65, 1))
      mesh.material.uniforms.uOpacity.value = ramp(y, -5.1, -3.85) * ramp(y, 8.25, 6.4)
        * (1 - ramp(journey.sink, 0.3, 0.73))
      mesh.visible = mesh.material.uniforms.uOpacity.value > 0.001
    })
  }
}

function plankton() {
  const rand = random(1081)
  const seeds = Float32Array.from({ length: 1700 * 3 }, rand)
  const field = new BufferGeometry()
  field.setAttribute('position', new BufferAttribute(seeds, 3))
  return field
}

export function createSea(assets: Assets) {
  const scene = new Scene()
  const camera = new PerspectiveCamera(fieldOfView, 1, 0.08, 95)
  const uniforms = {
    time: { value: 0 },
    travel: { value: 0 },
    sink: { value: 0 },
    aspect: { value: 1 },
    pixels: { value: 1 },
    pointer: { value: new Vector2() },
    wake: { value: new Vector4() },
    flowerScale: { value: Math.sqrt(65_536 / assets.flora.getAttribute('position').count) },
    grit: { value: assets.grit },
    skyline: { value: assets.skyline },
    immersion: { value: 0 },
  }
  function particles(geometry: BufferGeometry, vertexShader: string) {
    const material = new ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader: `
        varying vec4 pearl;
        void main() {
          vec2 p = gl_PointCoord * 2. - 1.;
          float r2 = dot(p, p);
          float ring = smoothstep(.55, .79, r2) * .13;
          float light = exp(-5.4 * r2) + .23 + ring;
          gl_FragColor = vec4(pearl.rgb * light, pearl.a * (1. - smoothstep(.57, 1., r2)));
        }
      `,
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
    })
    const points = new Points(geometry, material)
    points.frustumCulled = false
    scene.add(points)
    return points
  }
  const floral = particles(assets.flora, floraShader)
  floral.renderOrder = -2
  floral.scale.set(0.92, 0.94, 0.78)
  const dust = particles(plankton(), motesShader)
  dust.renderOrder = 8
  const anchor = createAnchor(assets)
  const swim = createSchool(scene, assets)
  scene.add(screen(uniforms, light + water), anchor.group)

  function update(frame: Frame, tip: Point, presence: number, speed: number, renderHeight: number) {
    const { time, journey, width, height, pointer } = frame
    const { position, last, sink } = journey
    const pose = diveCamera(journey)
    const entry = 1 - ramp(journey.immersion, .03, 1)
    camera.position.set(pose.x, pose.y + entry * 6.3, pose.z + entry * 1.7)
    camera.rotation.set(pose.pitch - entry * .22, pose.yaw, pose.roll, 'YXZ')
    // On portrait screens open the lens briefly to keep both flukes in frame.
    const zoom = anchorZoom(width / height, pose.anchor)
    if (camera.aspect !== width / height || camera.zoom !== zoom) {
      camera.zoom = zoom
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }
    uniforms.time.value = time
    uniforms.travel.value = position - 3 * entry
    uniforms.immersion.value = journey.immersion
    uniforms.sink.value = sink
    uniforms.aspect.value = camera.aspect
    uniforms.pixels.value = clamp(renderHeight / 985, 0.64, 2)
    uniforms.pointer.value.set(pointer.x, pointer.y)
    uniforms.wake.value.set(tip.x, tip.y, presence, speed)
    const fraction = position / Math.max(1, last)
    floral.rotation.y = Math.sin(fraction * 5.8 + 0.45) * 0.47 + pointer.x * 0.12
    floral.position.set(0.4 - pointer.x * 0.47, pose.columnY - 12 + fraction * 24 - pointer.y * 0.23, -4.4)
    floral.visible = sink < 0.8
    dust.visible = sink < 1
    anchor.update(frame, pose.floorY)
    swim(frame, tip, presence)
    return pose
  }

  return { scene, camera, update }
}

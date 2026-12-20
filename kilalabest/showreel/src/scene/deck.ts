import {
  DoubleSide, Euler, Matrix3, Matrix4, Mesh, PlaneGeometry, Scene, ShaderMaterial, Vector2,
  type Texture,
} from 'three'
import { clamp, ramp } from '../math'
import type { Frame, Plate } from '../motion'
import type { Assets } from './assets'
import { screen } from './screen'
import { vertexShader, fragmentShader } from './plate'
import { createSwimmers } from './swimmers'
import type { Sample } from '../pointer'
import light from './light.glsl?raw'
import portal from './portal.glsl?raw'

export function createDeck(assets: Assets, water: Texture) {
  const scene = new Scene()
  const base = {
    water: { value: water },
    grit: { value: assets.grit },
    film: { value: assets.covers[0] },
    origin: { value: new Vector2() },
    pointer: { value: new Vector2() },
    time: { value: 0 },
    phase: { value: 0 },
    aspect: { value: 1 },
  }
  const shoal = createSwimmers()
  scene.add(screen(base, light + portal), shoal.mesh)
  const geometry = new PlaneGeometry(1, 1, 80, 48)
  const viewport = new Vector2()
  const resolution = new Vector2()
  const rotation = new Matrix4()
  const angles = new Euler(0, 0, 0, 'ZYX')
  const deg = Math.PI / 180
  const cards = assets.covers.map(cover => {
    const uniforms = {
      behind: { value: water },
      film: { value: cover },
      grain: base.grit,
      time: base.time,
      viewport: { value: viewport },
      resolution: { value: resolution },
      frame: { value: new Vector2() },
      center: { value: new Vector2() },
      orientation: { value: new Matrix3() },
      anchor: { value: new Vector2() },
      crop: { value: new Vector2() },
      hover: { value: new Vector2() },
      aspect: { value: 1 },
      focalLength: { value: 1 },
      opacity: { value: 1 },
      progress: { value: 0 },
      strength: { value: 0 },
      shine: { value: 0 },
      focus: { value: 0 },
    }
    const mesh = new Mesh(geometry, new ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader: light + fragmentShader,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      side: DoubleSide,
      forceSinglePass: true,
    }))
    mesh.frustumCulled = false
    scene.add(mesh)
    return { mesh, uniforms }
  })

  function update(frame: Frame, plates: Plate[], samples: Sample[], size: Vector2) {
    const { width, height, time, journey, pointer } = frame
    const { origin, selected, dive } = journey
    resolution.copy(size)
    viewport.set(width, height)
    base.time.value = time
    base.pointer.value.set(pointer.x, pointer.y)
    base.phase.value = dive
    base.aspect.value = width / height
    if (journey.inProject) {
      const pose = plates[selected].pose
      base.film.value = assets.covers[selected]
      base.origin.value.set(
        clamp(0.5 + (pose.x + (origin.x - 0.5) * pose.width * 0.7) / width),
        clamp(0.5 - (pose.y + (origin.y - 0.5) * pose.height * 0.7) / height),
      )
    }
    cards.forEach(({ mesh, uniforms: u }, i) => {
      const { pose, hover, alpha, bend, reveal, distance } = plates[i]
      mesh.visible = alpha > 0.001
      if (!mesh.visible) {
        return
      }
      mesh.renderOrder = selected === i ? 15 : 10 - distance
      u.center.value.set(pose.x, pose.y)
      u.frame.value.set(pose.width, pose.height)
      angles.set(pose.pitch * deg, pose.yaw * deg, pose.roll * deg)
      u.orientation.value.setFromMatrix4(rotation.makeRotationFromEuler(angles))
      u.focalLength.value = pose.focal
      u.hover.value.set(hover.x, -hover.y)
      u.aspect.value = pose.width / pose.height
      const picture = u.film.value.image as HTMLImageElement
      const crop = u.aspect.value * picture.height / picture.width
      u.crop.value.set(Math.min(1, crop), Math.min(1, 1 / crop))
      u.anchor.value.set(0.5 + (origin.x - 0.5) * 0.64, 0.5 - (origin.y - 0.5) * 0.64)
      u.opacity.value = alpha
      u.progress.value = reveal
      u.strength.value = bend
      u.shine.value = hover.strength
      u.focus.value = 1 - ramp(distance, 0.1, 1.1)
    })
    shoal.update(frame, samples)
  }

  return { scene, update }
}

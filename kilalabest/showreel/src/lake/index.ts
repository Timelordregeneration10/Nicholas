import {
  DataTexture, Group, LinearFilter, Mesh, PlaneGeometry, RedFormat, ShaderMaterial,
  Vector2, type WebGLRenderer,
} from 'three'
import { clamp, ramp } from '../math'
import type { Frame } from '../motion'
import type { Pointer } from '../pointer'
import type { FloorAssets } from '../scene/assets'
import { centreZ, span } from '../scene/camera'
import light from '../scene/light.glsl?raw'
import { createCaustics } from './caustics'
import { createPrisms } from './prisms'
import { createRuins } from './ruins'
import { washEnd } from './stones'
import { type SandBed, packedHeight } from './sand'
import { createSuspension } from './cloud'
import sandShader from './sand.glsl?raw'
import spaceShader from './space.glsl?raw'

// The farthest visible silt is 29 m away, outside the horizontal
// gallery frustum until the viewer approaches the final work.
export function floorVisible(position: number, last: number) {
  return position > last - 2.7
}

export function createLake(assets: FloorAssets, bed: SandBed) {
  const floor = new Group()
  floor.name = 'Lake bed'
  // One local XY unit spans a viewport height at the end of the dive.
  // Local Z is up. The relief and the silt occupy the same physical plane.
  floor.rotation.x = -Math.PI / 2
  floor.scale.setScalar(span)
  const field = new DataTexture(bed.field, bed.columns, bed.rows, RedFormat)
  field.minFilter = field.magFilter = LinearFilter
  const rays = createCaustics()
  const ruins = createRuins(assets)
  const shared = {
    shadows: { value: ruins.occlusion },
    rays: { value: rays.map },
    mass: { value: field },
    packedHeight: { value: packedHeight },
    texel: { value: new Vector2(1 / bed.columns, 1 / bed.rows) },
    grain: { value: assets.grit },
    sand: { value: assets.sediment },
    galaxy: { value: assets.space },
    pixels: { value: 1 },
    viewport: { value: new Vector2() },
    time: { value: 0 },
    aspect: { value: 1 },
    foot: { value: centreZ / span },
    tip: { value: new Vector2() },
    pointer: { value: new Vector2() },
    presence: { value: 0 },
    wash: { value: 0 },
    washEnd: { value: washEnd },
    flight: { value: 0 },
  }
  const sky = new Mesh(new PlaneGeometry(12, 4), new ShaderMaterial({
    uniforms: shared,
    vertexShader: `
      varying vec2 ground;
      void main() {
        ground = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: light + spaceShader,
  }))
  sky.position.z = -0.28
  const sand = new Mesh(new PlaneGeometry(16, 16, 256, 256), new ShaderMaterial({
    uniforms: shared,
    transparent: true,
    depthWrite: true,
    vertexShader: `
      varying vec2 uv0;
      varying vec3 view;
      uniform float aspect, packedHeight;
      uniform sampler2D mass;
      void main() {
        vec2 p = position.xy;
        uv0 = .5 + p / vec2(aspect, 1.);
        float h = texture2D(mass, uv0).r * packedHeight;
        float rock = .017 * sin(3. * p.x - p.y) + .031 * cos(p.y * 7. + sin(p.x * 4.));
        float ridge = rock * smoothstep(.83, 2.6, length(p));
        vec4 local = vec4(p, ridge + .004 * (h - 1.), 1.);
        view = (modelViewMatrix * local).xyz;
        gl_Position = projectionMatrix * vec4(view, 1.);
      }
    `,
    fragmentShader: light + sandShader,
  }))
  sand.name = 'Silt'
  sand.renderOrder = -5
  const cloud = createSuspension(bed, shared)
  let ratio = innerWidth / innerHeight
  let prisms = createPrisms(assets, ratio)
  floor.add(sky, prisms.mesh, sand, ruins.group, cloud.plume, cloud.grains, cloud.spray)
  let version = -1

  function update(renderer: WebGLRenderer, frame: Frame, pointer: Pointer, view: Vector2, floorY: number) {
    const { time, height, width, journey, reduced } = frame
    const aspect = width / height
    floor.position.set(0, floorY, centreZ)
    floor.visible = floorVisible(journey.position, journey.last)
    if (!floor.visible) {
      return
    }
    if (ratio !== aspect) {
      ratio = aspect
      floor.remove(prisms.mesh)
      prisms.dispose()
      prisms = createPrisms(assets, aspect)
      floor.add(prisms.mesh)
    }
    if (version !== bed.version) {
      version = bed.version
      field.needsUpdate = true
    }
    const wash = clamp(journey.flight / washEnd)
    ruins.group.visible = journey.sink < 0.89
    ruins.clock.value = time
    shared.time.value = time
    shared.aspect.value = aspect
    shared.flight.value = journey.flight
    shared.tip.value.set(0.5 + 0.5 * pointer.tip.x, 0.5 + 0.5 * pointer.tip.y)
    shared.pointer.value.copy(frame.pointer)
    shared.presence.value = pointer.presence * ramp(journey.sink, 0.83, 0.99)
    shared.viewport.value.copy(view)
    shared.pixels.value = clamp(view.y / 900, 0.67, 2.5)
    shared.wash.value = wash
    sand.visible = wash < 1
    if (sand.visible) {
      rays.draw(renderer, time, aspect)
    }
    cloud.update(wash, reduced || journey.sink < 0.92)
    sky.visible = prisms.mesh.visible = journey.sink > 0.48 && (bed.cleared > 0 || journey.flight > 0)
    if (prisms.mesh.visible) {
      prisms.update(time, journey.flight, frame.pointer, reduced)
    }
  }

  return { floor, update }
}

import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Color, DoubleSide, DynamicDrawUsage,
  Mesh, ShaderMaterial, Vector3,
} from 'three'
import { clamp, random, ramp } from '../math'
import type { Frame } from '../motion'
import type { Sample } from '../pointer'
import { decay, Filament, frequency, joints } from './current'

const capacity = 2 * Math.ceil(0.9 / decay)
const spacing = 0.53
const visible = joints - 2
const halfHeight = 40 * Math.tan(Math.PI / 12)
const vertices = 2 * (visible + 2)

// Keep one fixed-rate state per pair. A stationary pointer emits no new life,
// but the curl field and the lag along each tail continue for 105 ticks.
export class Shoal {
  readonly pool = Array.from({ length: capacity }, () => new Filament())
  count = 0
  private flow = new Vector3()
  private tint = new Color()
  private rand = random(38291)
  private anchor?: Sample
  private previous = -1
  private pending?: Sample

  private spawn(time: number, aspect: number) {
    const sample = this.pending
    if (!sample) {
      return
    }
    this.pending = undefined
    const start = this.anchor ?? sample
    const dx = (sample.x - start.x) * aspect * halfHeight
    const dy = (sample.y - start.y) * halfHeight
    const distance = Math.hypot(dx, dy)
    if (distance < spacing && !sample.tap) {
      return
    }
    this.anchor = sample
    const kick = 0.33 / Math.max(0.8, distance)
    const hue = 0.555 + 0.105 * Math.sin(time * 0.83) + 0.063 * Math.sin(time * 1.46)
    const angle = Math.atan2(dy, dx)
    for (let side = -1; side <= 1 && this.count < capacity; side += 2) {
      const s = this.pool[this.count++]
      const offset = side * (0.07 + this.rand() * 0.17)
      s.spawn(
        sample.x * aspect * halfHeight - Math.sin(angle) * offset,
        sample.y * halfHeight + Math.cos(angle) * offset,
        (this.rand() - 0.5) * 0.55,
      )
      s.velocity.set(dx * kick - offset * 0.55, dy * kick + offset * 0.49, 0)
      this.tint.setHSL(hue + side * 0.062, 0.91, 0.71 + this.rand() * 0.09)
      s.color.set(this.tint.r, this.tint.g, this.tint.b)
    }
  }

  private read(sample: Sample) {
    if (sample.begin || !this.anchor) {
      this.anchor = sample
    }
    this.pending = sample
  }

  reset(time: number) {
    this.count = 0
    this.anchor = undefined
    this.pending = undefined
    this.previous = time
  }

  update(time: number, aspect: number, samples: Sample[]) {
    if (this.previous < 0 || time < this.previous || time - this.previous > 0.25) {
      this.reset(time)
    }
    let cursor = 0
    const frame = time * frequency
    const last = Math.floor(frame + 1e-7)
    for (let tick = Math.floor(this.previous * frequency + 1e-7) + 1; tick <= last; tick++) {
      const t = tick / frequency
      while (cursor < samples.length && samples[cursor].time <= t + 1e-7) {
        this.read(samples[cursor++])
      }
      for (let i = this.count - 1; i >= 0; i--) {
        const fish = this.pool[i]
        fish.advance()
        if (fish.life <= 0.1) {
          this.pool[i] = this.pool[--this.count]
          this.pool[this.count] = fish
        }
      }
      this.spawn(t, aspect)
      for (let i = 0; i < this.count; i++) {
        this.pool[i].predict(t, this.flow)
      }
    }
    while (cursor < samples.length) {
      this.read(samples[cursor++])
    }
    this.previous = time
    return clamp(frame - last)
  }
}

export function createSwimmers() {
  const shoal = new Shoal()
  const geometry = new BufferGeometry()
  const positions = new BufferAttribute(new Float32Array(capacity * vertices * 3), 3)
  const traits = new BufferAttribute(new Float32Array(capacity * vertices * 4), 4)
  const strip = new BufferAttribute(new Float32Array(capacity * vertices * 2), 2)
  const indices = []
  for (let i = 0; i < capacity; i++) {
    for (let j = -1; j <= visible; j++) {
      const idx = i * vertices + (j + 1) * 2
      strip.setXY(idx, j, -1)
      strip.setXY(idx + 1, j, 1)
      if (j < visible) {
        indices.push(idx, idx + 1, idx + 2, idx + 1, idx + 3, idx + 2)
      }
    }
  }
  geometry.setIndex(indices)
  geometry.setAttribute('position', positions.setUsage(DynamicDrawUsage))
  geometry.setAttribute('uv', strip)
  geometry.setAttribute('traits', traits.setUsage(DynamicDrawUsage))
  const material = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: AdditiveBlending,
    side: DoubleSide,
    forceSinglePass: true,
    vertexShader: `
      attribute vec4 traits;
      varying vec4 pigment;
      varying vec2 coord;
      void main() {
        gl_Position = vec4(position.xy, 0., 1.);
        coord = uv;
        pigment = traits;
      }
    `,
    fragmentShader: `
      varying vec4 pigment;
      varying vec2 coord;
      void main() {
        float head = length(vec2(coord.x * (coord.x < 0. ? 1. : .43), coord.y));
        float along = max(0., coord.x * .1);
        float falloff = 1. - smoothstep(.04, 1., along);
        float r = abs(coord.y);
        float body = exp(-r * r * (41. + along * 180.)) * falloff * step(0., coord.x);
        float glow = exp(-5.8 * head * head) * .28;
        float core = 1. - smoothstep(.09, .34, head);
        vec3 color = mix(pigment.rgb, vec3(1.), .77 * core);
        float a = 1.43 * core + .55 * body + glow;
        gl_FragColor = vec4(color, a * pigment.w);
      }
    `,
  })
  const mesh = new Mesh(geometry, material)
  mesh.frustumCulled = false
  mesh.renderOrder = 30
  const path = new Float32Array(joints * 3)

  function update({ time, width, height, journey, reduced }: Frame, samples: Sample[]) {
    const aspect = width / height
    const power = (1 - ramp(journey.sink, 0.42, 0.96)) * (1 - ramp(journey.phase, 0, 0.27))
    if (reduced || power === 0) {
      shoal.reset(time)
    }
    const t = shoal.update(time, aspect, power && !reduced ? samples : [])
    mesh.visible = shoal.count > 0
    if (!mesh.visible) {
      return
    }
    const radius = 0.31 * clamp(770 / height, 0.78, 1.42)
    let v = 0
    for (let i = 0; i < shoal.count; i++) {
      const fish = shoal.pool[i]
      const alpha = power * ramp(fish.life, 0.1, 0.48)
      for (let n = 0; n < path.length; n++) {
        path[n] = fish.position[n] + (fish.next[n] - fish.position[n]) * t
      }
      let tx = 0
      let ty = 1
      for (let j = -1; j <= visible; j++) {
        const k = 3 * Math.max(0, j)
        const back = Math.max(0, k - 3)
        const dx = path[back] - path[k + 3]
        const dy = path[back + 1] - path[k + 4]
        const length = Math.hypot(dx, dy)
        if (length > 0.0001) {
          tx = dx / length
          ty = dy / length
        }
        const cap = j < 0 ? radius : 0
        const span = radius * (1 - 0.5 * ramp(j, 0, visible))
        const depth = halfHeight * (1 - path[k + 2] / 40)
        for (let side = -1; side <= 1; side += 2) {
          const x = path[k] + cap * tx - side * span * ty
          const y = path[k + 1] + cap * ty + side * span * tx
          positions.setXYZ(v, x / (depth * aspect), y / depth, 0)
          traits.setXYZW(v, fish.color.x, fish.color.y, fish.color.z, alpha)
          v++
        }
      }
    }
    geometry.setDrawRange(0, shoal.count * (visible + 1) * 6)
    positions.clearUpdateRanges()
    traits.clearUpdateRanges()
    positions.addUpdateRange(0, v * positions.itemSize)
    traits.addUpdateRange(0, v * traits.itemSize)
    positions.needsUpdate = traits.needsUpdate = true
  }
  return { mesh, update }
}

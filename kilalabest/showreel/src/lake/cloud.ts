import {
  BufferAttribute, BufferGeometry, DynamicDrawUsage, Points, ShaderMaterial, type IUniform,
} from 'three'
import { random } from '../math'
import light from '../scene/light.glsl?raw'
import { type SandBed, suspensionCapacity } from './sand'

const fragmentShader = `
  varying vec4 tint;
  void main() {
    vec2 d = gl_PointCoord - .5;
    float r = dot(d, d);
    float falloff = 1. - smoothstep(.045, .25, r);
    gl_FragColor = vec4(tint.rgb, tint.a * falloff);
  }
`

function particles(
  uniforms: Record<string, IUniform>,
  vertexShader: string,
  geometry = new BufferGeometry(),
  fragment = fragmentShader,
) {
  const points = new Points(geometry, new ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader: fragment,
    depthWrite: false,
    depthTest: false,
    transparent: true,
  }))
  points.frustumCulled = false
  points.renderOrder = 12
  return points
}

export function createSuspension(bed: SandBed, uniforms: Record<string, IUniform>) {
  const grains = particles(uniforms, `
    attribute vec2 sediment;
    uniform float pixels, wash;
    varying vec4 tint;
    void main() {
      vec2 p = position.xy * 2. - 1.;
      float height = position.z;
      float size = sediment.x;
      float factor = height * 1.7;
      gl_Position = vec4(p * (1. + .1 * height), 0., 1.);
      gl_PointSize = pixels * size * (2.4 + 6. * factor);
      vec3 color = mix(vec3(.29, .44, .49), vec3(1., .9, .66), size * .78);
      tint = vec4(color, (1. - wash) * (.74 - .47 * factor));
    }
  `)
  const positions = new BufferAttribute(new Float32Array(suspensionCapacity * 3), 3)
  const sediment = new BufferAttribute(new Float32Array(suspensionCapacity * 2), 2)
  grains.geometry.setAttribute('position', positions.setUsage(DynamicDrawUsage))
  grains.geometry.setAttribute('sediment', sediment.setUsage(DynamicDrawUsage))

  // Fine sediment travels with the larger clumps. The plume vanishes on
  // contact with the bed, so no detached sprite trail remains after settling.
  const plume = particles(uniforms, `
    attribute vec2 sediment;
    uniform float pixels, wash, time;
    varying vec4 fog;
    varying vec2 drift;
    void main() {
      vec2 p = position.xy * 2. - 1.;
      float height = position.z;
      float seed = fract(sediment.x * 95.7);
      float loft = smoothstep(.001, .14, height);
      float amount = sqrt(sediment.y) * (.05 + .12 * loft) * (1. - wash);
      vec3 tint = mix(vec3(.22, .32, .37), vec3(.84, .73, .55), .32 + .52 * seed);
      fog = vec4(tint, amount * smoothstep(.0, .029, height));
      drift = vec2(seed * 36. + time * .17, seed * -21. - .64 * time);
      gl_Position = vec4(p * (1. + .1 * height), 0., 1.);
      gl_PointSize = pixels * (32. + loft * 89.) * (.58 + seed * .72);
      if (sediment.x < .91) {
        gl_Position.x = 3.;
      }
    }
  `, grains.geometry, light + `
    varying vec4 fog;
    varying vec2 drift;
    void main() {
      vec2 d = gl_PointCoord - .5;
      float body = 1. - smoothstep(.0, .235, dot(d, d));
      float eddy = noise(d * 4.3 + drift) + .39 * noise(d * 11. - drift);
      gl_FragColor = vec4(fog.rgb, fog.a * body * eddy);
    }
  `)
  plume.renderOrder = 11
  const rand = random(1816)
  const seeds = new BufferAttribute(Float32Array.from({ length: 14500 * 3 }, rand), 3)
  const spray = particles(uniforms, `
    uniform float time, aspect, wash, pixels;
    varying vec4 tint;
    void main() {
      vec2 p = position.xy * 2. - 1.;
      vec2 ratio = vec2(aspect, 1.);
      float seed = position.z;
      float radius = length(p * ratio) / length(ratio);
      float age = clamp((wash * 1.52 - .18 - radius + .11 * seed) * 2.3, 0., 1.);
      float progress = sin(age * 3.14159);
      float angle = 91.7 * seed + time * .71;
      vec2 swirl = vec2(cos(angle), sin(angle)) * (.19 + .41 * seed);
      p += age * (p * (.28 + seed) + swirl / ratio);
      gl_Position = vec4(p, 0., 1.);
      gl_PointSize = max(1., pixels * (1.5 + 4.7 * age) * (.25 + seed));
      tint = vec4(mix(vec3(.26, .57, .74), vec3(1., .97, .7), seed), progress * .74);
    }
  `)
  spray.geometry.setAttribute('position', seeds)

  function update(wash: number, reduced: boolean) {
    spray.visible = !reduced && wash > 0 && wash < 1
    plume.visible = grains.visible = !reduced && wash < 1 && bed.count > 0
    if (!grains.visible) {
      return
    }
    for (let i = 0; i < bed.count; i++) {
      const grain = bed.grains[i]
      positions.setXYZ(i, grain.x, grain.y, grain.z)
      sediment.setXY(i, grain.size, grain.mass)
    }
    grains.geometry.setDrawRange(0, bed.count)
    positions.needsUpdate = sediment.needsUpdate = true
  }
  return { grains, spray, plume, update }
}

import {
  DataTexture, DodecahedronGeometry, Group, InstancedMesh, LinearFilter, Object3D, RedFormat, ShaderMaterial,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { clamp, random } from '../math'
import { centreZ, span } from '../scene/camera'
import type { FloorAssets } from '../scene/assets'
import light from '../scene/light.glsl?raw'

// The flukes rest on a partially buried ring. Two short piers behind it
// give the eye a second depth cue during the dive.
export function createRuins(assets: FloorAssets) {
  const rand = random(15238)
  const foot = centreZ / span
  const group = new Group()
  const clock = { value: 0 }
  const material = new ShaderMaterial({
    uniforms: {
      rock: { value: assets.rock },
      carving: { value: assets.relic },
      time: clock,
    },
    vertexShader: `
      varying vec3 ground, view, axis;
      void main() {
        vec3 p = (instanceMatrix * vec4(position, 1.)).xyz;
        vec3 n = normalize(transpose(inverse(mat3(instanceMatrix))) * normal);
        float breakage = sin(37. * p.y + p.z * 29.) * cos(46. * p.x + p.z * 18.);
        p += n * .007 * breakage;
        axis = n;
        ground = p;
        view = (modelViewMatrix * vec4(p, 1.)).xyz;
        gl_Position = projectionMatrix * vec4(view, 1.);
      }
    `,
    fragmentShader: light + `
      uniform sampler2D rock, carving;
      uniform float time;
      varying vec3 ground, view, axis;
      void main() {
        vec3 p = ground;
        vec3 n = normalize(axis);
        vec3 weights = pow(abs(n), vec3(4.));
        weights /= max(.001, dot(weights, vec3(1.)));
        vec3 tex = texture2D(rock, p.xy * 1.74).rgb * weights.z
          + texture2D(rock, p.yz * 1.74).rgb * weights.x
          + texture2D(rock, p.xz * 1.74).rgb * weights.y;
        vec3 cut = texture2D(carving, fract(p.xz * 1.28)).rgb;
        tex = mix(tex, cut, .68 * weights.y * smoothstep(.12, .36, p.z));
        float water = caustic(p.xy * 1.22 + .49 * p.z + tex.r * .046, time * .25);
        float irradiance = .25 + .69 * max(0., dot(n, vec3(-.46, .53, .74)));
        float rise = smoothstep(-.054, .091, p.z);
        vec3 alga = mix(vec3(.19, .34, .43), vec3(.29, .41, .33), noise(p.xy * 9.));
        vec3 stone = tex * alga * (.29 + .83 * rise) * (irradiance + water * 1.11);
        stone += vec3(.016, .057, .084) * (.18 + .69 * rise);
        gl_FragColor = vec4(mix(stone, vec3(.017, .066, .097), smoothstep(9., 25., length(view))), 1.);
      }
    `,
  })
  const stones = new InstancedMesh(new RoundedBoxGeometry(1, 1, 1, 2, 0.084), material, 82)
  const rubble = new InstancedMesh(new DodecahedronGeometry(0.58, 1), material, 180)
  stones.count = rubble.count = 0
  group.add(stones, rubble)
  const block = new Object3D()
  const width = 384
  const height = 256
  const shadows = new Uint8Array(width * height)
  const occlusion = new DataTexture(shadows, width, height, RedFormat)
  occlusion.minFilter = occlusion.magFilter = LinearFilter
  // Low-frequency contact shadows in a 6 by 4 patch around the base.
  function shadow(x: number, y: number, r: number) {
    const cx = width * (x / 6 + 0.5)
    const cy = height * (y / 4)
    const radius = r * width / 6
    const x0 = Math.max(0, Math.floor(cx - radius))
    const y0 = Math.max(0, Math.floor(cy - radius))
    for (let a = y0; a < Math.min(height, cy + radius); a++) {
      for (let b = x0; b < Math.min(width, cx + radius); b++) {
        const d = Math.hypot(a - cy, b - cx) / radius
        const i = a * width + b
        shadows[i] = Math.max(shadows[i], 245 * clamp(1.32 - 1.32 * d))
      }
    }
  }

  function add(mesh: InstancedMesh, x: number, y: number, z: number, angle: number) {
    block.position.set(x, y, z)
    block.rotation.set((rand() - 0.5) * 0.19, (rand() - 0.5) * 0.21, angle, 'ZYX')
    block.updateMatrix()
    mesh.setMatrixAt(mesh.count++, block.matrix)
    if (z < 0.35) {
      shadow(x + 0.026, y - 0.028, Math.max(block.scale.x, block.scale.y) * 1.24)
    }
  }
  for (let i = 0; i < 16; i++) {
    const angle = 2 * Math.PI * i / 16
    const r = 0.431 + rand() * 0.026
    block.scale.set(0.273, 0.169, 0.14 + rand() * 0.067)
    add(stones, r * Math.cos(angle), foot + r * Math.sin(angle), rand() * 0.066, angle)
  }
  for (const [x, y, count] of [[-1.12, 1.73, 4], [1.24, 1.56, 3], [-1.9, 2.63, 3], [1.83, 2.48, 5]]) {
    const turn = rand() * 0.5
    for (let i = 0; i < count; i++) {
      const base = i === 0 ? 0.47 : 0.316
      block.scale.set(base, base, 0.244)
      add(stones, x + 0.012 * i, y, 0.04 + i * 0.234, turn + rand() * 0.06)
    }
    block.scale.set(0.267, 0.292, 0.17)
    add(rubble, x + 0.042, y, 0.234 * count - 0.05, turn)
  }
  for (let i = 0; i < 32; i++) {
    const side = i % 2 ? -1 : 1
    const x = side * (0.66 + rand() * 1.42)
    const y = 0.91 + rand() * 1.73
    block.scale.set(0.15 + rand() * 0.34, 0.142 + rand() * 0.062, 0.15 + rand() * 0.23)
    add(stones, x, y, rand() * 0.081 - 0.023, rand() * 6.28)
  }
  for (let i = 0; i < 160; i++) {
    const size = 0.024 + 0.164 * rand() ** 2
    const x = (rand() - 0.5) * 3.38
    const y = 0.638 + size + rand() * 1.53
    block.scale.set(size, size * (0.49 + rand()), size * (0.44 + rand() * 0.5))
    add(rubble, x, y, 0.008, rand() * 6.28)
  }
  occlusion.needsUpdate = true
  return { group, clock, occlusion }
}

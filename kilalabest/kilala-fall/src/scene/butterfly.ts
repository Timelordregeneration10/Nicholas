import {
  AdditiveBlending, DoubleSide, Group, InstancedMesh, Mesh, PlaneGeometry, ShaderMaterial,
  Vector2, Vector3, type PerspectiveCamera, type Texture,
} from 'three'
import type { Shot } from '../shot'
import { clamp, mix, smooth, track, windowed } from '../timeline'

// The path uses screen fractions until the last beat, when the moving
// fingertip provides the target. Keep the lead readable on a portrait crop.
const horizontal = track(
  [0, .443], [1.1, .376], [2.28, .286], [2.88, .356], [3.78, .644],
  [5.29, .653], [6.35, .419], [7.77, .552], [9, .607], [11, .462],
  [12.8, .342], [14.3, .718], [16.21, .439], [17.88, .542],
  [19.27, .508], [20.67, .731], [21.72, .618], [22.65, .333], [23.13, .291],
  [24.43, .319], [25.8, .431],
)
const vertical = track(
  [0, .326], [1.3, .392], [2.23, .408], [2.92, .651], [3.94, .742],
  [5.56, .511], [6.62, .311], [8.71, .463], [10.61, .719],
  [12.51, .392], [14.45, .268], [15.52, .637], [17.45, .346],
  [19.33, .441], [20.78, .46], [21.87, .81], [22.19, .916], [22.97, .563],
  [24.11, .294], [25.19, .227], [25.91, .379],
)

function position(s: Shot, t: number, clock: number, palm: Vector3, out: Vector2) {
  const land = smooth(24.68, 26.31, t)
  const first = 1 - smooth(.3, 1.62, t)
  const reach = windowed(t, .38, 1.38, 2.54, 3.72)
  const x = .5 + (horizontal(t) - .5) * mix(.775, 1, s.wide)
    - (1 - s.wide) * (.31 * first + .128 * reach) + .024 * Math.sin(clock * 2.95)
  const swoop = windowed(t, 21.46, 22.07, 22.35, 23.07)
  const y = vertical(t) + (1 - s.wide) * (.163 * first - .106 * swoop) + .018 * Math.cos(clock * 2.52)
  const perch = mix(.033, .047, s.wide) + .004 * Math.sin(clock * 3.1)
  const depart = smooth(.04, .84, s.follow)
  const high = Math.sin(Math.PI * depart)
  const away = Math.min(.105, .048 / s.aspect)
  const release = smooth(0, .28, s.follow)
  const atX = mix(mix(x, .5 + palm.x * .5 - away, land), .36, release)
  const atY = mix(mix(y, .5 - palm.y * .5 - perch - .137, land), .36, release)
  out.set(
    mix(atX, .517, depart) - .105 * high,
    mix(atY, .446, depart) - .16 * high,
  )
}

const steps = 56

export function butterfly(art: Texture, view: Vector2) {
  const group = new Group()
  const origin = new Vector2()
  const palm = new Vector3()
  const beat = { value: 0 }
  const size = { value: 0 }
  const material = new ShaderMaterial({
    uniforms: {
      uWing: { value: art }, uPosition: { value: origin }, uSize: size,
      uTime: beat, uView: { value: view }, uBank: { value: 0 },
    },
    transparent: true, side: DoubleSide, depthTest: false, depthWrite: false,
    vertexShader: `
      uniform vec2 uView;
      uniform float uSize;
      uniform vec2 uPosition;
      uniform float uTime;
      uniform float uBank;
      varying vec2 vUv;
      varying float vLight;
      void main() {
        vUv = uv;
        float flap = .54 + .51 * sin(uTime * 14.7 - uv.y * .92);
        vec3 p = vec3(position.x * cos(flap), position.y * .66, abs(position.x) * sin(flap));
        p.y += p.z * .47;
        p.x += p.z * .15;
        vec2 d = mat2(cos(uBank), sin(uBank), -sin(uBank), cos(uBank)) * p.xy;
        vLight = .94 + .21 * p.z;
        vec2 at = uPosition * vec2(2., -2.) + vec2(-1., 1.);
        gl_Position = vec4(at + d * vec2(uView.y / uView.x, 1.) * uSize * 2., .1, 1.);
      }
    `,
    fragmentShader: `
      uniform sampler2D uWing;
      varying vec2 vUv;
      varying float vLight;
      void main() {
        vec4 col = texture2D(uWing, vUv);
        gl_FragColor = vec4(col.rgb * vec3(1.33, 1.05, .77) * vLight, col.a);
      }
    `,
  })
  material.forceSinglePass = true
  const insect = new Mesh(new PlaneGeometry(1, 1, 20, 5), material)
  insect.frustumCulled = false
  insect.renderOrder = 11
  group.add(insect)
  const path = Array.from({ length: steps }, () => new Vector2())
  const trail = new InstancedMesh(new PlaneGeometry(1, 1), new ShaderMaterial({
    uniforms: {
      uView: { value: view }, uPath: { value: path }, uSize: size, uTime: beat,
      uTrail: { value: 1 },
    },
    defines: { STEPS: steps },
    vertexShader: `
      uniform vec2 uView;
      uniform vec2 uPath[STEPS];
      uniform float uTime;
      uniform float uTrail;
      uniform float uSize;
      varying vec2 vUv;
      varying float vAlpha;
      void main() {
        vUv = uv;
        float age = float(gl_InstanceID) / float(STEPS);
        float p = float(gl_InstanceID) * 17.16;
        float w = .67 + .32 * sin(p * 3.1 + uTime * 2.51);
        vec2 spread = age * vec2(cos(p), sin(uTime * .83 + p * .39)) * .046;
        vec2 center = uPath[gl_InstanceID] * vec2(2., -2.) + vec2(-1., 1.);
        float radius = gl_InstanceID == 0 ? uSize * 2.31 : .014 * w;
        vAlpha = gl_InstanceID == 0 ? .87 : uTrail * (1. - age);
        vec2 d = (position.xy * radius + spread) * vec2(uView.y / uView.x, 1.);
        gl_Position = vec4(center + 2. * d, .3, 1.);
      }
    `,
    fragmentShader: `
      varying vec2 vUv;
      varying float vAlpha;
      void main() {
        float r = length(vUv - .5) * 2.;
        float shine = exp(-3.9 * r) + .34 * exp(-46. * r * r);
        gl_FragColor = vec4(1., .68, .17, shine * vAlpha * (1. - smoothstep(.69, 1., r)));
      }
    `,
    blending: AdditiveBlending, transparent: true, depthWrite: false, depthTest: false,
  }), steps)
  trail.frustumCulled = false
  trail.renderOrder = 10
  group.add(trail)

  function update(s: Shot, camera: PerspectiveCamera, hand: Vector3) {
    group.visible = s.follow < .85
    if (!group.visible) {
      return
    }
    palm.copy(hand).project(camera)
    const rest = smooth(25.68, 26.39, s.t)
    const far = windowed(s.t, 2.65, 4.7, 19.1, 21.6)
    const scale = mix(.081 + s.near * .043 + .048 * rest, .025, far) * mix(.71, 1, s.wide)
    size.value = scale * (1 + .15 * Math.cos(s.clock * 2.3)) * (1 - smooth(.02, .85, s.follow))
    beat.value = s.clock
    material.uniforms.uBank.value = -.28 + .38 * Math.sin(s.clock * 2.32) + .36 * rest
    trail.material.uniforms.uTrail.value = (1 - rest * .83) * (1 - smooth(.4, .85, s.follow))
    for (let i = 0; i < steps; i++) {
      const ago = i * .015
      position(s, clamp(s.t - ago, 0, s.t), s.clock - ago, palm, path[i])
    }
    origin.copy(path[0])
  }
  return { group, update, origin }
}

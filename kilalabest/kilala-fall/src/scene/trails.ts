import {
  AdditiveBlending, DoubleSide, Group, Mesh, PlaneGeometry, ShaderMaterial, Vector2, Vector3,
} from 'three'
import { medallion, shot, type Shot } from '../shot'
import { smooth, windowed } from '../timeline'

const segments = 22
const duration = .68

function ribbon(side: number) {
  const path = Array.from({ length: segments + 1 }, () => new Vector2())
  const material = new ShaderMaterial({
    uniforms: {
      uPath: { value: path }, uOpacity: { value: 0 }, uDepth: { value: 0 },
      uTime: { value: 0 }, uAspect: { value: 1 }, uSide: { value: side },
    },
    defines: { SEGMENTS: segments },
    transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
    vertexShader: `
      uniform vec2 uPath[SEGMENTS + 1];
      uniform float uAspect;
      uniform float uDepth;
      uniform float uTime;
      uniform float uSide;
      varying vec2 vUv;

      vec2 samplePath(float t) {
        t = clamp(t, 0., float(SEGMENTS));
        int i = min(SEGMENTS - 1, int(t));
        float f = t - float(i);
        vec2 a = uPath[max(0, i - 1)];
        vec2 b = uPath[i];
        vec2 c = uPath[i + 1];
        vec2 d = uPath[min(SEGMENTS, i + 2)];
        return b + .5 * f * (c - a + f * (2. * a - 5. * b + 4. * c - d
          + f * (3. * (b - c) + d - a)));
      }

      void main() {
        float age = uv.y;
        float t = age * float(SEGMENTS);
        vec2 tangent = samplePath(t + .24) - samplePath(t - .24);
        vec2 normal = vec2(-tangent.y, tangent.x) / max(.001, length(tangent));
        float ripple = .15 * sin(age * 17. - uTime * 5. + uSide);
        float width = .051 * (.51 + sin(3.14 * age)) * (1. + ripple);
        vec2 p = samplePath(t) + normal * position.x * width;
        gl_Position = projectionMatrix * vec4(0., 0., -uDepth, 1.);
        gl_Position.xy = p * vec2(2. / uAspect, 2.) * gl_Position.w;
        vUv = uv;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uSide;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float age = vUv.y;
        float x = vUv.x - .5;
        float wave = sin(age * 15. - uTime * 3.5 + uSide) * age * .32;
        float edge = exp(-95. * abs(x - wave));
        float light = .84 * exp(-90. * abs(x)) + .55 * edge + .33 * exp(-28. * x * x);
        float fade = (1. - age) * smoothstep(.0, .064, age);
        vec3 color = mix(vec3(.26, .81, 1.), vec3(1., .64, .22), .5 + .5 * uSide);
        color += vec3(.41, .42, .62) * edge;
        gl_FragColor = vec4(color, light * fade * uOpacity);
      }
    `,
  })
  material.forceSinglePass = true
  const mesh = new Mesh(new PlaneGeometry(1, 1, 1, 4 * segments), material)
  mesh.frustumCulled = false
  mesh.renderOrder = 1
  return { mesh, path, uniforms: material.uniforms }
}

export function trails(trace: (s: Shot, hands: Vector3[]) => void) {
  const group = new Group()
  const ribbons = [ribbon(1), ribbon(-1)]
  const hands = [new Vector3(), new Vector3()]
  group.add(...ribbons.map(r => r.mesh))

  // Resample the gesture in film time, independent of which frames the
  // viewer actually saw. A seek, reversal and normal playback agree exactly.
  function update(s: Shot) {
    const envelope = windowed(s.t, 2.46, 2.73, 17.83, 19.44)
    group.visible = envelope > 0
    if (!group.visible) {
      return
    }
    const history = Math.min(duration, s.t - 2.46)
    for (let j = 0; j <= segments; j++) {
      const ago = history * j / segments
      const prior = shot(s.t - ago, s.aspect, s.clock - ago, s.panX, s.panY)
      trace(prior, hands)
      for (const [i, hand] of hands.entries()) {
        const scale = prior.focal / (prior.distance - medallion - hand.z)
        ribbons[i].path[j].set(
          (hand.x - prior.shift) * scale + prior.axisX,
          (hand.y - prior.eye) * scale + prior.axisY,
        )
      }
    }
    for (const [i, { uniforms }] of ribbons.entries()) {
      uniforms.uAspect.value = s.aspect
      uniforms.uDepth.value = s.distance + .74
      uniforms.uTime.value = s.clock
      uniforms.uOpacity.value = envelope * (i ? smooth(6.15, 7.62, s.t) : 1)
    }
  }

  return { group, update }
}

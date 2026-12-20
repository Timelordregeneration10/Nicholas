import {
  AdditiveBlending, BufferGeometry, Float32BufferAttribute, Points, ShaderMaterial,
} from 'three'
import { normal, randomSequence, smooth, spiral, TAU } from './math'

const vertexShader = `
  attribute vec4 grain;
  uniform float pixelRatio;
  uniform float zoom;
  uniform float time;
  uniform float density;
  uniform float spread;
  uniform float inclination;
  varying vec3 vColor;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float diameter = grain.w * pixelRatio * pow(zoom, 0.55) * 5.2 / -mv.z;
    gl_PointSize = max(1.0, diameter);
    float diffuse = 1.0 - smoothstep(0.05, 0.24, length(position));
    float scale = grain.w > 5.0 ? spread * spread : spread;
    float scatter = 0.48 + 0.52 * smoothstep(0.09, 0.52, inclination);
    float phase = fract(float(gl_VertexID) * 0.618034);
    float shimmer = grain.w > 5.0 ? 1.0 : 1.0 + 0.28 * sin(phase * 51.0 + time * (1.1 + 2.5 * phase));
    vColor = grain.xyz * min(1.0, diameter) * density * scale * (0.87 - diffuse * 0.59) * scatter * shimmer;
  }
`
const fragmentShader = `
  varying vec3 vColor;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r = dot(p, p);
    gl_FragColor = vec4(vColor * (1.0 - smoothstep(0.0, 1.0, r)), 1.0);
  }
`

// Fine unresolved dust and larger translucent clouds share one GPU draw.
export function createDust(uniforms: Record<string, { value: unknown }>) {
  const count = 90000
  const positions = new Float32Array(count * 3)
  const grains = new Float32Array(count * 4)
  const random = randomSequence(178651)
  const warm = [1, 0.74, 0.53]
  const lavender = [0.78, 0.62, 1]
  const ice = [0.44, 0.72, 1]
  const pearl = [0.9, 0.95, 1]
  for (let i = 0; i < count; i++) {
    const broad = random() < 0.027
    const bulge = random() < 0.13
    const radius = bulge ? random() ** 0.74 * 0.25 : random() ** 0.67 * 1.19
    const branch = random()
    const spread = 0.12 + random() ** 2.4 * 1.3
    const angle = spiral(radius) + (random() > 0.5 ? Math.PI : 0) +
      (branch < 0.69 ? 0 : branch < 0.87 ? Math.PI * 0.5 : random() * TAU) + normal(random) * spread
    const r = radius + normal(random) * 0.023
    const height = bulge ? 0.105 : 0.023 + spread * 0.078
    positions.set([r * Math.cos(angle), r * Math.sin(angle), normal(random) * height], i * 3)
    const colorMix = random()
    const tint = colorMix < 0.14 + 0.53 * smooth(0.48, 0.07, r) ? warm
      : colorMix < 0.44 ? lavender : colorMix < 0.85 ? ice : pearl
    const strength = (broad ? 0.0045 + random() * 0.009 : 0.14 + random() ** 3 * 0.74) *
      (0.32 + 0.68 * smooth(1.18, 0.75, r))
    const diameter = broad ? 11 + random() * 28 : 0.58 + random() ** 2.4 * 1.35
    grains.set([tint[0] * strength, tint[1] * strength, tint[2] * strength, diameter], i * 4)
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setAttribute('grain', new Float32BufferAttribute(grains, 4))
  const dust = new Points(geometry, new ShaderMaterial({
    uniforms, vertexShader, fragmentShader,
    transparent: true, depthWrite: false, depthTest: false, blending: AdditiveBlending,
  }))
  dust.renderOrder = 3
  return dust
}

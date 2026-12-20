import { BufferAttribute, BufferGeometry, DoubleSide, Mesh, ShaderMaterial } from 'three'
import type { FieldUniforms } from './field'
import shared from './shared.glsl?raw'

// Each nib is a triangle. The first pair marks its inboard tip, the other two
// mark where the two edges cut the 1280 × 720 frame of the first impact.
export const strokes = [
  [465, 312, 100, 0, 142, 0],
  [263, 98, 147, 0, 161, 0],
  [566, 341, 261, 0, 326, 0],
  [538, 327, 397, 0, 456, 0],
  [742, 237, 809, 0, 817, 0],
  [715, 328, 834, 0, 921, 0],
  [910, 143, 999, 0, 1009, 0],
  [897, 168, 1018, 0, 1036, 0],
  [938, 251, 1251, 0, 1280, 18],
  [954, 309, 1280, 137, 1280, 153],
  [933, 339, 1280, 227, 1280, 263],
  [914, 417, 1280, 351, 1280, 378],
  [1020, 468, 1280, 460, 1280, 470],
  [1057, 479, 1280, 476, 1280, 481],
  [924, 542, 1280, 609, 1280, 636],
  [823, 585, 1063, 720, 1024, 720],
  [741, 674, 766, 720, 759, 720],
  [719, 629, 757, 720, 739, 720],
  [653, 557, 655, 720, 650, 720],
  [432, 608, 255, 720, 213, 720],
  [163, 540, 0, 579, 0, 573],
  [268, 514, 0, 549, 0, 542],
  [262, 462, 0, 460, 0, 453],
  [352, 427, 0, 405, 0, 385],
  [273, 393, 0, 352, 0, 336],
  [331, 400, 0, 334, 0, 312],
  [228, 352, 0, 269, 0, 249],
  [429, 365, 0, 216, 0, 158],
  [455, 358, 0, 147, 0, 57],
] as const

export function impactRays(uniforms: FieldUniforms, quiet: { value: number }) {
  const points: number[] = []
  for (const [x, y, ax, ay, bx, by] of strokes) {
    points.push(x, y, 0)
    points.push(2 * ax - x, 2 * ay - y, 0)
    points.push(2 * bx - x, 2 * by - y, 0)
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(points), 3))
  const mesh = new Mesh(geometry, new ShaderMaterial({
    uniforms: { ...uniforms, uQuiet: quiet },
    transparent: true,
    depthTest: false,
    depthWrite: false,
    side: DoubleSide,
    vertexShader: `
      uniform vec2 uView;
      uniform vec2 uOrigin;
      void main() {
        vec2 local = (position.xy - vec2(652., 491.)) / vec2(1280., -720.);
        gl_Position = vec4(2. * (local + uOrigin / uView), 0., 1.);
      }
    `,
    fragmentShader: shared + `
      uniform float uQuiet;
      void main() {
        gl_FragColor = vec4(vec3(.985), firstImpact() * (1. - .58 * uQuiet));
      }
    `,
  }))
  mesh.material.forceSinglePass = true
  mesh.frustumCulled = false
  mesh.renderOrder = 2
  return mesh
}

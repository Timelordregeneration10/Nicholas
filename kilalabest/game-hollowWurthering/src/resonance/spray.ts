import {
  AdditiveBlending, DoubleSide, InstancedBufferAttribute, InstancedBufferGeometry,
  Mesh, PlaneGeometry, ShaderMaterial,
} from 'three'
import { seeded } from '../math'
import type { FieldUniforms } from './field'
import vertexShader from './spray.vert.glsl?raw'

export function spray(uniforms: FieldUniforms) {
  const geometry = new InstancedBufferGeometry()
  const quad = new PlaneGeometry(1, 1)
  geometry.setIndex(quad.index)
  geometry.setAttribute('position', quad.getAttribute('position'))
  geometry.setAttribute('uv', quad.getAttribute('uv'))
  const random = seeded(419822)
  geometry.instanceCount = 392
  const data = Float32Array.from({ length: geometry.instanceCount * 4 }, random)
  geometry.setAttribute('aMotion', new InstancedBufferAttribute(data, 4))

  const material = new ShaderMaterial({
    uniforms,
    blending: AdditiveBlending,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    side: DoubleSide,
    vertexShader,
    fragmentShader: `
      varying vec2 vPoint;
      varying vec4 vLight;
      void main() {
        float x = abs(vPoint.x);
        float y = abs(vPoint.y);
        float width = x + y * .15;
        float blur = max(.144, fwidth(vPoint.x) * .6);
        float rim = (.144 / blur) * exp(-width * width / (blur * blur));
        float fall = (1. - smoothstep(.0, 1., y)) * (1. - smoothstep(.5, 1., x));
        vec3 light = vLight.rgb * .54 * exp(-x * 3.) + vec3(.96,.98,1.) * rim;
        gl_FragColor = vec4(light, vLight.a * fall);
      }`,
  })
  material.forceSinglePass = true
  const mesh = new Mesh(geometry, material)
  mesh.frustumCulled = false
  mesh.renderOrder = 9
  return mesh
}

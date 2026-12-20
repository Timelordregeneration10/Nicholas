import {
  BufferGeometry, Float32BufferAttribute, Mesh, ShaderMaterial, type IUniform,
} from 'three'

const triangle = new BufferGeometry()
triangle.setAttribute('position', new Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))

export function screen(uniforms: Record<string, IUniform>, fragmentShader: string, overlay = false) {
  const material = new ShaderMaterial({
    uniforms,
    vertexShader: `
      varying vec2 uv0;
      void main() {
        uv0 = position.xy * 0.5 + 0.5;
        gl_Position = vec4(position, 1.);
      }
    `,
    fragmentShader,
    transparent: overlay,
    depthTest: false,
    depthWrite: false,
  })
  const mesh = new Mesh(triangle, material)
  mesh.frustumCulled = false
  mesh.renderOrder = overlay ? 10 : -10
  return mesh
}

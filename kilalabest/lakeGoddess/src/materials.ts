import {
  BufferAttribute, DataTexture, InstancedBufferAttribute, InstancedBufferGeometry,
  LinearFilter, LinearMipmapLinearFilter, Mesh, PlaneGeometry, RepeatWrapping,
  ShaderMaterial, Texture, type IUniform,
} from 'three'
import type { Painting, Pictures } from './art'
import { mix, randomSequence, smooth } from './motion'

export type Art = Record<keyof Pictures, Texture>
export type Uniforms = Record<string, IUniform<unknown>>

export function textures(pictures: Pictures<Painting>): Art {
  const entries = Object.entries(pictures).map(([name, image]) => {
    const texture = new Texture(image)
    texture.needsUpdate = true
    return [name, texture]
  })
  return Object.fromEntries(entries) as Art
}

const screen = new PlaneGeometry(2, 2)
const fullscreen = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`

export function quad(fragmentShader: string, uniforms: Uniforms, vertexShader = fullscreen) {
  const mesh = new Mesh(screen, new ShaderMaterial({
    uniforms, fragmentShader, vertexShader, depthTest: false, depthWrite: false,
  }))
  mesh.frustumCulled = false
  return mesh
}

export function instances(columns: number, rows: number, attributes: Record<string, number[]>) {
  const base = new PlaneGeometry(1, 1, columns, rows)
  const geometry = new InstancedBufferGeometry()
  geometry.setIndex(base.index)
  for (const [key, value] of Object.entries(base.attributes)) {
    geometry.setAttribute(key, value as BufferAttribute)
  }
  for (const [key, values] of Object.entries(attributes)) {
    geometry.setAttribute(key, new InstancedBufferAttribute(new Float32Array(values), 4))
    geometry.instanceCount = values.length / 4
  }
  return geometry
}

// Periodic value noise for ripples and low-lying mist. The first two
// channels hold the gradient, so the water needs no finite differences.
const side = 256
let field: Uint8Array | undefined

function waveField() {
  const height = new Float32Array(side * side)
  const data = new Uint8Array(side * side * 4)
  const random = randomSequence(43)
  const tile = Float32Array.from(height, () => random())
  const at = (x: number, y: number) => (x & 255) + (y & 255) * side
  function noise(x: number, y: number, period: number) {
    const i = Math.floor(x)
    const j = Math.floor(y)
    const u = smooth(0, 1, x - i)
    const v = smooth(0, 1, y - j)
    const a = (i + 1) % period
    const b = (j + 1) % period
    return mix(
      mix(tile[at(i, j)], tile[at(a, j)], u),
      mix(tile[at(i, b)], tile[at(a, b)], u), v,
    )
  }
  for (let y = 0; y < side; y++) {
    for (let x = 0; x < side; x++) {
      const i = at(x, y)
      for (let k = 4; k <= 128; k *= 2) {
        height[i] += noise(x * k / side, y * k / side, k) * 2 / k
      }
      data[i * 4 + 2] = Math.round(height[i] * 255)
      data[i * 4 + 3] = Math.round(tile[i] * 255)
    }
  }
  for (let y = 0; y < side; y++) {
    for (let x = 0; x < side; x++) {
      const i = at(x, y) * 4
      const dx = height[at(x + 1, y)] - height[at(x - 1, y)]
      const dy = height[at(x, y + 1)] - height[at(x, y - 1)]
      data[i] = Math.min(255, Math.max(0, 128 + dx * 2400))
      data[i + 1] = Math.min(255, Math.max(0, 128 + dy * 2400))
    }
  }
  return data
}

// The descent and the garden need independent GL textures but sample
// the same immutable noise. Generate it only once across both contexts.
export function makeWaves() {
  field ??= waveField()
  const texture = new DataTexture(field, side, side)
  texture.wrapS = texture.wrapT = RepeatWrapping
  texture.minFilter = LinearMipmapLinearFilter
  texture.magFilter = LinearFilter
  texture.generateMipmaps = true
  texture.needsUpdate = true
  return texture
}

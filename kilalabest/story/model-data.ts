// The original GLB layout describes the filtered vertex and index streams.
// One copy table per position/normal stream follows the GLB, in view order.
const fileHeader = 12
const chunkHeader = 8
const indexBuffer = 34963
export const scales = { POSITION: 2 ** 20, NORMAL: 2 ** 15 }
export type VectorKind = keyof typeof scales
// Reserve one integer so rounding close to zero preserves the float sign.
export const negativeZero = -(2 ** 31)
type Layout = {
  bufferViews: { byteOffset?: number, byteLength: number, byteStride?: number, target?: number }[]
  accessors: { bufferView: number }[]
  meshes: { primitives: { attributes: Record<VectorKind, number> }[] }[]
}

type Visitor = (bytes: Uint8Array, stride: number, kind?: VectorKind) => void

export function geometry(data: Uint8Array, visit: Visitor) {
  const jsonSize = new DataView(data.buffer, data.byteOffset).getUint32(fileHeader, true)
  const start = fileHeader + chunkHeader
  const json = new TextDecoder().decode(data.subarray(start, start + jsonSize))
  const layout: Layout = JSON.parse(json)
  const binary = start + jsonSize + chunkHeader
  const vectors = new Map<number, VectorKind>()
  for (const mesh of layout.meshes) {
    for (const { attributes } of mesh.primitives) {
      vectors.set(layout.accessors[attributes.POSITION].bufferView, 'POSITION')
      vectors.set(layout.accessors[attributes.NORMAL].bufferView, 'NORMAL')
    }
  }
  for (const [i, view] of layout.bufferViews.entries()) {
    // The exports use 16-bit indices and separate vertex attribute streams.
    const stride = view.byteStride ?? (view.target === indexBuffer ? 2 : 0)
    if (stride) {
      const offset = binary + (view.byteOffset ?? 0)
      visit(data.subarray(offset, offset + view.byteLength), stride, vectors.get(i))
    }
  }
}

// Predict the next component on a smooth curve from three previous samples.
// For a unit normal the first two components already predict the third.
export function predict(values: Int32Array, i: number, normalZ: boolean) {
  if (normalZ) {
    const square = scales.NORMAL ** 2 - values[i - 2] ** 2 - values[i - 1] ** 2
    return Math.round(Math.sqrt(Math.max(0, square)))
  }
  return 3 * ((values[i - 3] ?? 0) - (values[i - 6] ?? 0)) + (values[i - 9] ?? 0)
}

function expand(bytes: Uint8Array, kind: VectorKind, copies: Uint32Array, unique: Int32Array) {
  const values = new Float32Array(bytes.buffer, bytes.byteOffset, bytes.length / 4)
  let cursor = 0
  for (let i = 0; i < values.length; i += 3) {
    const copy = copies[i / 3]
    if (copy) {
      const from = i - (copy >>> 1) * 3
      values[i] = copy & 1 ? -values[from] : values[from]
      values[i + 1] = values[from + 1]
      values[i + 2] = values[from + 2]
      continue
    }
    for (let axis = 0; axis < 3; axis++) {
      const normalZ = kind === 'NORMAL' && axis === 2
      const code = unique[cursor]
      const delta = normalZ ? code >>> 1 : code
      const residual = (delta >>> 1) ^ -(delta & 1)
      const value = (predict(unique, cursor, normalZ) + residual) | 0
      unique[cursor++] = value
      const signed = normalZ && (code & 1) ? -value : value
      values[i + axis] = signed === negativeZero ? -0 : signed / scales[kind]
    }
  }
}

export async function unpackModel(compressed: ArrayBuffer) {
  let buffer: ArrayBuffer
  if (typeof DecompressionStream === 'function') {
    const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'))
    buffer = await new Response(stream).arrayBuffer()
  } else {
    const { gunzipSync } = await import('three/examples/jsm/libs/fflate.module.js')
    buffer = Uint8Array.from(gunzipSync(new Uint8Array(compressed))).buffer
  }
  const size = new DataView(buffer).getUint32(8, true)
  let offset = size
  geometry(new Uint8Array(buffer, 0, size), (bytes, stride, kind) => {
    const deltas = kind ? bytes : bytes.slice()
    const target = kind ? new Uint8Array(bytes.length) : bytes
    let cursor = 0
    for (let channel = 0; channel < stride; channel++) {
      let value = 0
      for (let i = channel; i < bytes.length; i += stride) {
        value = (kind ? 0 : value) + deltas[cursor++]
        target[i] = value
      }
    }
    if (kind) {
      const copies = new Uint32Array(buffer, offset, bytes.length / stride)
      offset += copies.byteLength
      expand(bytes, kind, copies, new Int32Array(target.buffer))
    }
  })
  return buffer.slice(0, size)
}

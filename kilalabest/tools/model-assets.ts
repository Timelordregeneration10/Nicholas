import { basename } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'
import { NodeIO, VertexLayout, type Root } from '@gltf-transform/core'
import type { Plugin } from 'vite'
import { geometry, negativeZero, predict, scales, type VectorKind } from '../story/model-data'

const surfaces = {
  upper: [
    'Hair', 'Honey', 'Butter', 'Lock', 'Fringe', 'Tuft', 'Nape', 'Face',
    'Ink', 'Blouse', 'Linen', 'Lapel', 'Thread', 'Seam', 'Gold',
  ],
  rest: ['Skin', 'Finger', 'Nail', 'Crease', 'Stocking', 'Sole', 'Shoe', 'Indigo', 'Plaid'],
  prop: ['Skin', 'Finger', 'Nail', 'Crease', 'Bone', 'Roast', 'Glaze'],
}
type Part = keyof typeof surfaces

// Both halves of Kilala must bind to the same bone indices. Trim only
// primitives and their unused data, leaving the node tree and skin intact.
function selectPart(root: Root, part: Part) {
  for (const mesh of root.listMeshes()) {
    for (const primitive of mesh.listPrimitives()) {
      const material = primitive.getMaterial()
      if (!material || !surfaces[part].includes(material.getName())) {
        primitive.dispose()
      }
    }
  }
  for (const resource of [...root.listAccessors(), ...root.listMaterials(), ...root.listTextures()]) {
    if (resource.listParents().every(parent => parent === root)) {
      resource.dispose()
    }
  }
}

// Seams and the opposite side of the body repeat many vectors. A copy is
// the backward distance in vertices with the low bit indicating mirrored X.
function compact(bytes: Uint8Array, kind: VectorKind) {
  const values = new Float32Array(bytes.buffer, bytes.byteOffset, bytes.length / 4)
  const bits = new Uint32Array(values.buffer, values.byteOffset, values.length)
  const packed = new Uint32Array(values.length)
  const copies = new Uint32Array(values.length / 3)
  const unique = new Int32Array(values.length)
  const seen = new Map<string, number>()
  let cursor = 0
  for (let i = 0; i < values.length; i += 3) {
    const key = [bits[i] & 0x7fffffff, bits[i + 1], bits[i + 2]].join('/')
    const from = seen.get(key)
    if (from !== undefined) {
      const flip = (bits[i] ^ bits[from]) >>> 31
      copies[i / 3] = (i - from) / 3 * 2 + flip
      continue
    }
    seen.set(key, i)
    for (let axis = 0; axis < 3; axis++) {
      const normalZ = kind === 'NORMAL' && axis === 2
      const value = values[i + axis] * scales[kind]
      if (!Number.isInteger(value) || Math.abs(value) >= -negativeZero) {
        throw new Error('Model component outside the fixed-point range')
      }
      const signed = Object.is(value, -0) ? negativeZero : value
      const component = normalZ ? Math.abs(value) : signed
      const residual = component - predict(unique, cursor, normalZ)
      unique[cursor] = component
      // Zigzag keeps small signed errors close to zero. The sign of a
      // normal's third component is independent of its predicted magnitude.
      const code = (residual << 1) ^ (residual >> 31)
      packed[cursor++] = normalZ ? code * 2 + (bits[i + axis] >>> 31) : code
    }
  }
  bits.set(packed)
  return new Uint8Array(copies.buffer)
}

export async function packModel(file: string, part?: Part) {
  const io = new NodeIO().setVertexLayout(VertexLayout.SEPARATE)
  const document = await io.read(file)
  const root = document.getRoot()
  const fullBody = basename(file) === 'kilala.glb'
  if (part) {
    selectPart(root, part)
  }
  if (fullBody || basename(file) === 'kirara.glb') {
    // All three shaders use the face painted on canvas. Only standalone
    // GLB viewers need the embedded PNG and baked hair colours.
    root.listMaterials().find(material => material.getName() === 'Face')?.getBaseColorTexture()?.dispose()
  }
  for (const mesh of root.listMeshes()) {
    for (const primitive of mesh.listPrimitives()) {
      if (fullBody) {
        primitive.getAttribute('COLOR_0')?.dispose()
      }
      // Shared seams must round to the same coordinates across materials.
      for (const [name, scale] of Object.entries(scales)) {
        const values = primitive.getAttribute(name)?.getArray()
        if (!(values instanceof Float32Array)) {
          throw new Error('Expected floating-point ' + name + ' in ' + file)
        }
        for (let i = 0; i < values.length; i++) {
          values[i] = Math.round(values[i] * scale) / scale
        }
      }
    }
  }
  const data = await io.writeBinary(document)
  // Group matching byte lanes before gzip. Position and normal streams
  // already contain residuals. For other streams take byte deltas here.
  const copies: Uint8Array[] = []
  geometry(data, (bytes, stride, kind) => {
    if (kind) {
      copies.push(compact(bytes, kind))
    }
    const source = Uint8Array.from(bytes)
    let cursor = 0
    for (let channel = 0; channel < stride; channel++) {
      let previous = 0
      for (let i = channel; i < source.length; i += stride) {
        bytes[cursor++] = source[i] - previous
        previous = kind ? 0 : source[i]
      }
    }
  })
  return gzipSync(Buffer.concat([data, ...copies]), { level: 9 })
}

export function modelAssets(): Plugin {
  const body = fileURLToPath(new URL('../kilala-fall/src/art/kilala.glb', import.meta.url))
  const portrait = fileURLToPath(new URL('../kilala-intro/src/art/kirara.glb', import.meta.url))
  const parts = new Map<string, Part>([
    [body + '?upper', 'upper'],
    [body + '?rest', 'rest'],
    [portrait + '?prop', 'prop'],
  ])
  const previews = new Map<string, Uint8Array>()
  return {
    name: 'model-assets',
    enforce: 'pre',
    configureServer(server) {
      // Only serve the three generated assets. Request URLs never select
      // a file on disk or trigger compression.
      server.middlewares.use((request, response, next) => {
        const data = previews.get(request.url?.split('?')[0] ?? '')
        if (!data || (request.method !== 'GET' && request.method !== 'HEAD')) {
          next()
          return
        }
        response.setHeader('Content-Type', 'application/octet-stream')
        response.setHeader('Content-Length', data.byteLength)
        response.setHeader('Cache-Control', 'no-cache')
        response.end(request.method === 'HEAD' ? undefined : data)
      })
    },
    async load(id) {
      const part = parts.get(id)
      const dev = this.environment.mode === 'dev'
      if (!part && (dev || !/\/(kirara|kilala|flask|keystone|anchor|jellyfish)\.glb\?url$/.test(id))) {
        return
      }
      const file = id.split('?')[0]
      this.addWatchFile(file)
      const name = basename(file, '.glb') + (part ? '-' + part : '') + '.bin'
      const source = await packModel(file, part)
      if (dev) {
        const url = '/__kilala/' + name
        previews.set(url, source)
        return 'export default ' + JSON.stringify(url)
      }
      const reference = this.emitFile({ type: 'asset', name, source })
      return 'export default import.meta.ROLLUP_FILE_URL_' + reference
    },
  }
}

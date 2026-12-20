import { strict as assert } from 'node:assert'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { Vector3 } from 'three'

interface Portrait {
  nodes: { name: string; children?: number[]; mesh?: number; skin?: number }[]
  skins: { joints: number[] }[]
  meshes: { primitives: { material: number; indices: number; attributes: Record<string, number> }[] }[]
  materials: { name: string; pbrMetallicRoughness: { baseColorTexture?: { index: number } } }[]
  textures: { source: number }[]
  images: { bufferView: number; mimeType: string }[]
  accessors: { count: number; type: string; componentType: number; bufferView: number; byteOffset?: number }[]
  bufferViews: { byteOffset?: number; byteStride?: number }[]
}

function readPortrait() {
  const glb = readFileSync(new URL('../src/art/kirara.glb', import.meta.url))
  assert.equal(glb.toString('ascii', 0, 4), 'glTF')
  assert.equal(glb.readUInt32LE(4), 2)
  assert.equal(glb.readUInt32LE(8), glb.length)
  const jsonEnd = 20 + glb.readUInt32LE(12)
  assert.equal(glb.toString('ascii', 16, 20), 'JSON')
  assert.equal(glb.toString('ascii', jsonEnd + 4, jsonEnd + 7), 'BIN')
  const data: Portrait = JSON.parse(glb.toString('utf8', 20, jsonEnd))
  return { data, bytes: glb.subarray(jsonEnd + 8) }
}

test('the baked face and all moving parts are embedded in the portrait', () => {
  const { data, bytes } = readPortrait()
  const model = data.nodes.find(node => node.mesh !== undefined)
  assert.ok(model && model.skin !== undefined)
  const bones = data.skins[model.skin].joints.map(i => data.nodes[i])
  function children(name: string) {
    const joint = bones.find(bone => bone.name === name)
    assert.ok(joint?.children)
    return joint.children.map(i => data.nodes[i].name).sort()
  }
  assert.deepEqual(children('Chest'), ['Neck', 'Wrist'])
  assert.deepEqual(children('Neck'), ['Head'])
  assert.deepEqual(children('Head'), ['Crown', 'Fringe', 'LockL', 'LockR', 'Nape', 'TuftL', 'TuftR'])
  const face = data.materials.find(material => material.name === 'Face')
  const slot = face?.pbrMetallicRoughness.baseColorTexture
  assert.ok(slot)
  const image = data.images[data.textures[slot.index].source]
  assert.equal(image.mimeType, 'image/png')
  const start = data.bufferViews[image.bufferView].byteOffset ?? 0
  assert.equal(bytes.toString('ascii', start + 1, start + 4), 'PNG')
  assert.equal(bytes.readUInt32BE(start + 16), 1536)
  assert.equal(bytes.readUInt32BE(start + 20), 1536)
})

test('every vertex has a normal, texture coordinates and normalized skin weights', () => {
  const { data, bytes } = readPortrait()
  const parts = data.meshes.flatMap(mesh => mesh.primitives)
  const names = parts.map(part => data.materials[part.material].name)
  for (const name of ['Hair', 'Butter', 'Honey', 'Fringe', 'Lock', 'Tuft', 'Face',
    'Finger', 'Nail', 'Roast', 'Glaze', 'Lapel', 'Blouse']) {
    assert.ok(names.includes(name), name)
  }
  for (const { attributes } of parts) {
    const count = data.accessors[attributes.POSITION].count
    for (const key of ['NORMAL', 'TEXCOORD_0', 'JOINTS_0', 'WEIGHTS_0']) {
      assert.equal(data.accessors[attributes[key]].count, count)
    }
    const weights = data.accessors[attributes.WEIGHTS_0]
    assert.equal(weights.componentType, 5126) // glTF FLOAT
    assert.equal(weights.type, 'VEC4')
    const view = data.bufferViews[weights.bufferView]
    const base = (view.byteOffset ?? 0) + (weights.byteOffset ?? 0)
    for (let i = 0; i < count; i++) {
      const offset = base + i * (view.byteStride ?? 16)
      let sum = 0
      for (let j = 0; j < 4; j++) {
        const weight = bytes.readFloatLE(offset + j * 4)
        assert.ok(weight >= 0 && weight <= 1)
        sum += weight
      }
      assert.ok(Math.abs(sum - 1) < 1e-5)
    }
  }
})

test('the cel shader receives unit normals and triangles with a nonzero area', () => {
  const { data, bytes } = readPortrait()

  function offsetOf(index: number, packedSize: number) {
    const attribute = data.accessors[index]
    const view = data.bufferViews[attribute.bufferView]
    const base = (view.byteOffset ?? 0) + (attribute.byteOffset ?? 0)
    return (i: number) => base + i * (view.byteStride ?? packedSize)
  }

  function vectors(index: number) {
    const attribute = data.accessors[index]
    assert.equal(attribute.componentType, 5126)
    assert.equal(attribute.type, 'VEC3')
    const offset = offsetOf(index, 12)
    return (i: number, point: Vector3) => {
      const start = offset(i)
      return point.set(bytes.readFloatLE(start), bytes.readFloatLE(start + 4), bytes.readFloatLE(start + 8))
    }
  }

  const origin = new Vector3()
  const u = new Vector3()
  const v = new Vector3()
  for (const part of data.meshes.flatMap(mesh => mesh.primitives)) {
    const name = data.materials[part.material].name
    const position = vectors(part.attributes.POSITION)
    const normal = vectors(part.attributes.NORMAL)
    const vertices = data.accessors[part.attributes.POSITION].count
    for (let i = 0; i < vertices; i++) {
      assert.ok(Math.abs(normal(i, u).lengthSq() - 1) < 1e-4, name)
    }
    const indices = data.accessors[part.indices]
    const size = new Map([[5121, 1], [5123, 2], [5125, 4]]).get(indices.componentType)
    assert.ok(size)
    const offset = offsetOf(part.indices, size)
    const vertex = (i: number) => bytes.readUIntLE(offset(i), size)
    assert.equal(indices.count % 3, 0)
    for (let i = 0; i < indices.count; i += 3) {
      position(vertex(i), origin)
      position(vertex(i + 1), u).sub(origin)
      position(vertex(i + 2), v).sub(origin)
      assert.ok(u.cross(v).lengthSq() > 0, name + ' triangle ' + i / 3)
    }
  }
})

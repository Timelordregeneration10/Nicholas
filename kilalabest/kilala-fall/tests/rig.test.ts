import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { Matrix4, Vector3 } from 'three'
import { faceSize } from '../src/paint'

interface Model {
  nodes: { name: string; children?: number[] }[]
  skins: { joints: number[]; inverseBindMatrices: number }[]
  accessors: { count: number; bufferView: number; byteOffset?: number; componentType: number; type: string }[]
  bufferViews: { byteOffset?: number; byteStride?: number }[]
  materials: {
    name: string
    extras?: { hairColor?: string }
    pbrMetallicRoughness: { baseColorTexture?: { index: number } }
  }[]
  meshes: { primitives: { attributes: Record<string, number>; material: number; indices: number }[] }[]
  textures: { source: number }[]
  images: { bufferView?: number; uri?: string }[]
}

const glb = readFileSync(new URL('../src/art/kilala.glb', import.meta.url))
const length = glb.readUInt32LE(12)
const model: Model = JSON.parse(glb.toString('utf8', 20, 20 + length))
const skin = model.skins[0]
const primitives = model.meshes.flatMap(mesh => mesh.primitives)
const binary = glb.subarray(28 + length)
const hemCount = 12
const floatComponent = 5126
const componentBytes = new Map([[5121, 1], [5123, 2], [5125, 4], [floatComponent, 4]])
const channels = { SCALAR: 1, VEC3: 3, VEC4: 4, MAT4: 16 }

// Read the actual exported attributes, including interleaved buffer views.
function attribute(index: number, type: keyof typeof channels) {
  const accessor = model.accessors[index]
  assert.equal(accessor.type, type)
  const view = model.bufferViews[accessor.bufferView]
  const start = (view.byteOffset ?? 0) + (accessor.byteOffset ?? 0)
  const bytes = componentBytes.get(accessor.componentType)
  assert.ok(bytes)
  const stride = view.byteStride ?? channels[type] * bytes
  return (i: number, channel = 0) => {
    const offset = start + i * stride + channel * bytes
    return accessor.componentType === floatComponent ? binary.readFloatLE(offset) : binary.readUIntLE(offset, bytes)
  }
}

test('the GLB embeds face and plaid maps and all surfaces use the skeleton', () => {
  assert.equal(glb.toString('ascii', 0, 4), 'glTF')
  assert.equal(glb.readUInt32LE(4), 2)
  assert.equal(glb.readUInt32LE(8), glb.length)
  assert.equal(model.images.length, 2)
  assert.ok(model.images.every(image => image.bufferView !== undefined && !image.uri))
  const palette = new Set(primitives.map(part => model.materials[part.material].name))
  for (const name of ['Face', 'Finger', 'Nail', 'Thread', 'Plaid', 'Gold', 'Lapel', 'Shoe']) {
    assert.ok(palette.has(name), name)
  }
  const face = model.materials.find(m => m.name === 'Face')?.pbrMetallicRoughness.baseColorTexture
  assert.ok(face)
  const image = model.images[model.textures[face.index].source]
  assert.ok(image.bufferView !== undefined)
  const png = model.bufferViews[image.bufferView].byteOffset ?? 0
  assert.equal(binary.toString('ascii', png + 1, png + 4), 'PNG')
  assert.equal(binary.readUInt32BE(png + 16), faceSize)
  assert.equal(binary.readUInt32BE(png + 20), faceSize)
  for (const { attributes } of primitives) {
    const size = model.accessors[attributes.POSITION].count
    for (const key of ['JOINTS_0', 'WEIGHTS_0', 'TEXCOORD_0', 'NORMAL', 'COLOR_0']) {
      assert.equal(model.accessors[attributes[key]].count, size)
    }
  }
})

test('the hair carries painted shading for GLB viewers and swatches for the cel shader', () => {
  for (const name of ['Hair', 'Fringe', 'Lock', 'Tuft', 'Nape', 'Butter', 'Honey']) {
    const part = primitives.find(p => model.materials[p.material].name === name)
    assert.ok(part, name)
    assert.match(model.materials[part.material].extras?.hairColor ?? '', /^#[0-9a-f]{6}$/i)
    const index = part.attributes.COLOR_0
    const color = attribute(index, 'VEC3')
    let min = Infinity
    let max = -Infinity
    for (let i = 0; i < model.accessors[index].count; i++) {
      const blue = color(i, 2)
      min = Math.min(min, blue)
      max = Math.max(max, blue)
    }
    assert.ok(max > min, name)
  }
})

test('hair, fingers and skirt folds follow the rig with normalized weights', () => {
  const moving = new Map<string, Set<string>>()
  for (const { attributes, material } of primitives) {
    const name = model.materials[material].name
    const joints = attribute(attributes.JOINTS_0, 'VEC4')
    const weights = attribute(attributes.WEIGHTS_0, 'VEC4')
    const used = new Set<string>()
    for (let i = 0; i < model.accessors[attributes.POSITION].count; i++) {
      let sum = 0
      for (let j = 0; j < 4; j++) {
        const weight = weights(i, j)
        assert.ok(weight >= 0 && weight <= 1, name)
        if (weight > 0) {
          const joint = joints(i, j)
          assert.ok(joint < skin.joints.length, name)
          used.add(model.nodes[skin.joints[joint]].name)
        }
        sum += weight
      }
      assert.ok(Math.abs(sum - 1) < 1e-5, name)
    }
    moving.set(name, used)
  }
  for (const name of ['Fringe', 'Nape', 'Tuft', 'Lock']) {
    assert.ok(moving.get(name)?.has('Head'), name)
  }
  for (const name of ['Fringe', 'Nape']) {
    assert.ok(moving.get(name)?.has(name), name)
  }
  for (const side of ['R', 'L']) {
    for (const name of ['Tuft', 'Lock']) {
      assert.ok(moving.get(name)?.has(name + side), name + side)
    }
    for (const joint of ['Clavicle', 'Deltoid', 'Arm']) {
      assert.ok(moving.get('Ink')?.has(joint + side), joint + side)
    }
    for (const joint of ['Arm', 'Elbow', 'Hand']) {
      assert.ok(moving.get('Skin')?.has(joint + side), joint + side)
    }
    for (let i = 0; i < 4; i++) {
      assert.ok(moving.get('Finger')?.has('Finger' + i + side))
    }
    for (const digit of ['Thumb', 'Tip0', 'Tip1', 'Tip2', 'Tip3']) {
      assert.ok(moving.get('Nail')?.has(digit + side), digit + side)
      assert.ok(moving.get('Finger')?.has(digit + side), digit + side)
    }
  }
  for (let i = 0; i < hemCount; i++) {
    assert.ok(moving.get('Plaid')?.has('Hem' + i))
    assert.ok(moving.get('Blouse')?.has('Hem' + i))
  }
})

test('the sleeve cuffs and finger roots share positions and weights across material seams', () => {
  // Export splits vertices at UVs and material boundaries. Matching a
  // coordinate alone would miss a crack that opens only during animation.
  type Skinning = [joint: number, weight: number][]
  function vertices(name: string, side: number) {
    const part = primitives.find(p => model.materials[p.material].name === name)
    assert.ok(part, name)
    const { POSITION, JOINTS_0, WEIGHTS_0 } = part.attributes
    const position = attribute(POSITION, 'VEC3')
    const joint = attribute(JOINTS_0, 'VEC4')
    const weight = attribute(WEIGHTS_0, 'VEC4')
    const points = new Map<string, Skinning>()
    for (let i = 0; i < model.accessors[POSITION].count; i++) {
      if (position(i) * side <= 0) {
        continue
      }
      const point = [position(i), position(i, 1), position(i, 2)].join('/')
      const skinning: Skinning = []
      for (let k = 0; k < 4; k++) {
        if (weight(i, k) > 0) {
          skinning.push([joint(i, k), weight(i, k)])
        }
      }
      points.set(point, skinning.sort((a, b) => a[0] - b[0]))
    }
    return points
  }
  for (const side of [-1, 1]) {
    for (const [a, b] of [['Ink', 'Lapel'], ['Skin', 'Finger']]) {
      const surface = vertices(a, side)
      const border = vertices(b, side)
      const seam = [...border.keys()].filter(p => surface.has(p))
      assert.ok(seam.length >= 16, a + ' / ' + b)
      for (const point of seam) {
        assert.deepEqual(surface.get(point), border.get(point), a + ' / ' + b + ' at ' + point)
      }
    }
  }
})

test('the cel outline has unit normals and no collapsed triangles', () => {
  const p = new Vector3()
  const a = new Vector3()
  const b = new Vector3()
  for (const { attributes, material, indices } of primitives) {
    const name = model.materials[material].name
    const normal = attribute(attributes.NORMAL, 'VEC3')
    const position = attribute(attributes.POSITION, 'VEC3')
    const vertex = attribute(indices, 'SCALAR')
    const point = (i: number, target: Vector3) => target.set(position(i), position(i, 1), position(i, 2))
    for (let i = 0; i < model.accessors[attributes.NORMAL].count; i++) {
      const n = p.set(normal(i), normal(i, 1), normal(i, 2))
      assert.ok(Math.abs(n.lengthSq() - 1) < 1e-4, name)
    }
    for (let i = 0; i < model.accessors[indices].count; i += 3) {
      point(vertex(i), p)
      point(vertex(i + 1), a).sub(p)
      point(vertex(i + 2), b).sub(p)
      assert.ok(a.cross(b).lengthSq() > 0, name + ' triangle ' + i / 3)
    }
  }
})

test('the exported hierarchy still matches the pose controller', () => {
  const joints = new Map(skin.joints.map(i => [model.nodes[i].name, i]))
  const chain = (...names: string[]) => {
    for (let i = 1; i < names.length; i++) {
      const parent = model.nodes[joints.get(names[i - 1])!]
      assert.ok(parent.children?.includes(joints.get(names[i])!), names[i])
    }
  }
  chain('Hips', 'Spine', 'Chest', 'Neck', 'Head', 'Crown')
  chain('Head', 'Fringe')
  chain('Head', 'Nape')
  for (let i = 0; i < hemCount; i++) {
    chain('Hips', 'Hem' + i)
  }
  for (const side of ['R', 'L']) {
    chain('Head', 'Tuft' + side)
    chain('Head', 'Lock' + side)
    chain('Chest', 'Clavicle' + side, 'Arm' + side, 'Elbow' + side, 'Hand' + side, 'Thumb' + side)
    chain('Clavicle' + side, 'Deltoid' + side)
    chain('Hips', 'Thigh' + side, 'Knee' + side, 'Foot' + side)
    for (let i = 0; i < 4; i++) {
      chain('Hand' + side, 'Finger' + i + side, 'Tip' + i + side)
    }
  }
})

test('inverse bind matrices agree with the offsets used by the ground solver', () => {
  const accessor = model.accessors[skin.inverseBindMatrices]
  const matrix = attribute(skin.inverseBindMatrices, 'MAT4')
  assert.equal(accessor.count, skin.joints.length)
  const check = (name: string, y: number, z: number) => {
    const index = skin.joints.findIndex(i => model.nodes[i].name === name)
    const values = Array.from({ length: channels.MAT4 }, (_, i) => matrix(index, i))
    const bind = new Matrix4().fromArray(values).invert().elements
    assert.ok(Math.abs(bind[13] - y) < 1e-6)
    assert.ok(Math.abs(bind[14] - z) < 1e-6)
  }
  for (const side of ['R', 'L']) {
    check('Thigh' + side, .92, 0)
    check('Knee' + side, .463, .007)
    check('Foot' + side, .081, 0)
  }
})

test('both shoe meshes rest on the ground at the heel and forefoot', () => {
  const sole = primitives.find(p => model.materials[p.material].name === 'Sole')
  assert.ok(sole)
  const index = sole.attributes.POSITION
  const position = attribute(index, 'VEC3')
  const contact = new Set<string>()
  for (let i = 0; i < model.accessors[index].count; i++) {
    const height = position(i, 1)
    assert.ok(height >= 0)
    if (height === 0) {
      const side = position(i) < 0 ? 'R' : 'L'
      const z = position(i, 2)
      if (z < 0) {
        contact.add('heel' + side)
      } else if (z > .09) {
        contact.add('forefoot' + side)
      }
    }
  }
  assert.deepEqual(contact, new Set(['heelR', 'heelL', 'forefootR', 'forefootL']))
})

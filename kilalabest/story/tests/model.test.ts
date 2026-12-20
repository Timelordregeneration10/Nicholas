import assert from 'node:assert/strict'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { NodeIO } from '@gltf-transform/core'
import { packModel } from '../../tools/model-assets'
import { unpackModel } from '../model-data'

const models = [
  'kilala-intro/src/art/kirara.glb', 'kilala-fall/src/art/kilala.glb',
  'story/art/flask.glb', 'story/art/keystone.glb',
  'showreel/src/art/anchor.glb', 'showreel/src/art/jellyfish.glb',
]

for (const file of models) {
  test('packing preserves geometry and sampled textures of ' + file, async () => {
    const path = fileURLToPath(new URL('../../' + file, import.meta.url))
    const io = new NodeIO()
    const source = (await io.read(path)).getRoot()
    const packed = await packModel(path)
    const data = await unpackModel(Uint8Array.from(packed).buffer)
    const result = (await io.readBinary(new Uint8Array(data))).getRoot()
    assert.ok(packed.length < data.byteLength)
    assert.deepEqual(result.listNodes().map(node => node.getName()), source.listNodes().map(node => node.getName()))

    const [skin] = source.listSkins()
    const [decoded] = result.listSkins()
    if (skin) {
      assert.ok(packed.length < data.byteLength / 8)
      assert.deepEqual(decoded.listJoints().map(j => j.getName()), skin.listJoints().map(j => j.getName()))
      assert.deepEqual(decoded.getInverseBindMatrices()?.getArray(), skin.getInverseBindMatrices()?.getArray())
    }
    const parts = result.listMeshes().flatMap(mesh => mesh.listPrimitives())
    const originals = source.listMeshes().flatMap(mesh => mesh.listPrimitives())
    assert.equal(parts.length, originals.length)
    for (const [i, part] of parts.entries()) {
      const original = originals[i]
      const name = original.getMaterial()?.getName()
      assert.equal(part.getMaterial()?.getName(), name)
      assert.deepEqual(part.getMaterial()?.getExtras(), original.getMaterial()?.getExtras())
      const map = part.getMaterial()?.getBaseColorTexture()
      if (name === 'Face') {
        assert.equal(map, null)
      } else {
        assert.deepEqual(map?.getImage(), original.getMaterial()?.getBaseColorTexture()?.getImage())
      }
      assert.deepEqual(part.getIndices()?.getArray(), original.getIndices()?.getArray())
      for (const key of ['TEXCOORD_0', 'JOINTS_0', 'WEIGHTS_0']) {
        assert.deepEqual(part.getAttribute(key)?.getArray(), original.getAttribute(key)?.getArray())
      }
      // Compare every component, including the sign of zero, to the original
      // export rounded only once. Prediction and mirroring must be lossless.
      for (const [key, scale] of Object.entries({ POSITION: 2 ** 20, NORMAL: 2 ** 15 })) {
        const before = original.getAttribute(key)?.getArray()
        const after = part.getAttribute(key)?.getArray()
        assert.ok(before && after && before.length === after.length)
        const exact = after.every((value, j) => Object.is(value, Math.round(before[j] * scale) / scale))
        assert.ok(exact, name + ' ' + key)
      }
    }
  })
}

test('the portrait and fall share the upper body without changing the rig or duplicating surfaces', async () => {
  const io = new NodeIO()
  async function section(part: 'upper' | 'rest' | 'prop') {
    const file = part === 'prop' ? 'kilala-intro/src/art/kirara.glb' : 'kilala-fall/src/art/kilala.glb'
    const path = fileURLToPath(new URL('../../' + file, import.meta.url))
    const source = (await io.read(path)).getRoot()
    const packed = await packModel(path, part)
    const bytes = await unpackModel(Uint8Array.from(packed).buffer)
    const result = (await io.readBinary(new Uint8Array(bytes))).getRoot()
    const nodes = result.listNodes()
    assert.deepEqual(nodes.map(n => n.getName()), source.listNodes().map(n => n.getName()))
    const [skin] = result.listSkins()
    const [original] = source.listSkins()
    assert.deepEqual(skin.listJoints().map(j => j.getName()), original.listJoints().map(j => j.getName()))
    assert.deepEqual(skin.getInverseBindMatrices()?.getArray(), original.getInverseBindMatrices()?.getArray())

    const names = result.listMeshes().flatMap(mesh => mesh.listPrimitives().map(p => p.getMaterial()?.getName()))
    assert.deepEqual(result.listMaterials().map(m => m.getName()), names)
    assert.deepEqual(result.listTextures().map(t => t.getName()), part === 'rest' ? ['tartan'] : [])
    assert.ok(result.listAccessors().every(a => a.listParents().some(parent => parent !== result)))
    return {
      names, size: packed.length,
      pose: nodes.map(node => node.getWorldMatrix()),
      original: source.listMaterials().map(m => m.getName()),
    }
  }

  const upper = await section('upper')
  const rest = await section('rest')
  const prop = await section('prop')
  assert.deepEqual(upper.pose, rest.pose)
  assert.deepEqual([...upper.names, ...rest.names].sort(), upper.original.sort())
  assert.deepEqual(rest.names, ['Skin', 'Finger', 'Nail', 'Crease', 'Stocking', 'Sole', 'Shoe', 'Indigo', 'Plaid'])
  assert.deepEqual(prop.names, ['Skin', 'Finger', 'Nail', 'Crease', 'Bone', 'Roast', 'Glaze'])
  assert.ok(upper.size + prop.size < 550_000)
  assert.ok(upper.size + rest.size < 700_000)
})

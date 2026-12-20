import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { Box3, Group, Quaternion, SkinnedMesh, Texture, Vector3 } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { createRig } from '../src/character/rig'
import { ambience, positionBook } from '../src/motion'
import { timeline } from '../src/timeline'

async function loadRig() {
  // Decode the real joints, meshes and weights. Node has no DOM to decode
  // the two embedded images and this test never samples their colours.
  const loader = new GLTFLoader().register(() => ({
    name: 'geometry-only',
    loadTexture: async () => new Texture(),
  }))
  const file = await readFile(new URL('../../kilala-fall/src/art/kilala.glb', import.meta.url))
  const { scene } = await loader.parseAsync(new Uint8Array(file).buffer, '')
  const pose = createRig(scene)
  const book = new Group()
  const meshes = scene.getObjectsByProperty('isSkinnedMesh', true)

  function surface(name: string) {
    const mesh = meshes.find(m => m instanceof SkinnedMesh && m.material.name === name)
    assert.ok(mesh instanceof SkinnedMesh)
    return mesh
  }

  function seek(t: number, aspect: number, seconds: number) {
    const shot = timeline(t, aspect)
    const motion = ambience(seconds)
    const center = positionBook(book, shot, motion)
    const { anchor, source } = pose(shot, book, motion)
    scene.updateMatrixWorld(true)
    return { center, anchor, source, shot }
  }

  return { scene, book, surface, seek }
}

test('the fingertips stay on the moving cover and the thumb opposes them', async () => {
  const { book, seek, surface } = await loadRig()
  const fingers = surface('Finger')
  const { position, skinIndex } = fingers.geometry.attributes
  const point = new Vector3()
  for (const t of [.736, .745, .755, .78, .81, .88, .92, 1]) {
    for (const time of [0, 1, 3.2]) {
      const { shot } = seek(t, 1.6, time)
      const toBook = book.matrixWorld.clone().invert().multiply(fingers.matrixWorld)
      const toCover = new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), Math.PI * (1 - shot.close))
      const gaps = Array<number>(5).fill(Infinity)
      for (let i = 0; i < position.count; i++) {
        const joint = fingers.skeleton.bones[skinIndex.getX(i)].name
        const tip = /^Tip([0-3])R$/.exec(joint)
        if (!tip && joint !== 'ThumbR') {
          continue
        }
        fingers.getVertexPosition(i, point).applyMatrix4(toBook)
        if (tip) {
          point.applyQuaternion(toCover)
        }
        if (point.x > 0) {
          const index = tip ? Number(tip[1]) : 4
          const gap = tip ? point.z - .0192 : -.019 - point.z
          gaps[index] = Math.min(gaps[index], gap)
        }
      }
      for (const gap of gaps) {
        assert.ok(gap >= -.0002 && gap < .001, 'grip lost contact at ' + t + ': ' + gaps.join(', '))
      }
    }
  }
})

test('raising the palm preserves elbow volume in both layouts', async () => {
  const { scene, surface, seek } = await loadRig()
  const skin = surface('Skin')
  const elbow = scene.getObjectByName('ElbowL')!
  const height = elbow.getWorldPosition(new Vector3()).y
  const { position } = skin.geometry.attributes
  const ring = Array.from({ length: position.count }, (_, i) => i)
    .filter(i => position.getX(i) > 0 && Math.abs(position.getY(i) - height) < .0001)
  assert.ok(ring.length > 12)
  const vertices = ring.map(() => new Vector3())
  for (const aspect of [16 / 9, 390 / 844]) {
    for (let i = 0; i <= 90; i++) {
      seek(.82 + i * .002, aspect, i / 24)
      ring.forEach((id, j) => skin.getVertexPosition(id, vertices[j]))
      const center = new Box3().setFromPoints(vertices).getCenter(new Vector3())
      // This ring is 54 × 56 mm in the model's rest pose.
      for (const vertex of vertices) {
        const radius = vertex.distanceTo(center)
        assert.ok(radius > .025 && radius < .03, 'collapsed or stretched elbow at frame ' + i)
      }
    }
  }
})

test('breathing moves the book and palm without moving the camera or email link', async () => {
  const { book, seek } = await loadRig()
  const start = seek(.955, 1.6, 0)
  const position = book.position.clone()
  const inhale = seek(.955, 1.6, 1)
  assert.deepEqual(inhale.center, start.center)
  assert.deepEqual(inhale.anchor, start.anchor)
  assert.ok(inhale.source.distanceTo(start.source) > .001)
  assert.ok(position.distanceTo(book.position) > .001)
  seek(.78, 1.6, 5)
  assert.deepEqual(seek(.955, 1.6, 0), start)
})

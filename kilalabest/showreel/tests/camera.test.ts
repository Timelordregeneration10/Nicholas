import { strict as assert } from 'node:assert'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { Mesh, PerspectiveCamera, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { Journey } from '../src/motion'
import { anchorZoom, centreZ, diveCamera, fieldOfView, mooring, span } from '../src/scene/camera'

function cameraView(journey: Journey, aspect: number) {
  const pose = diveCamera(journey)
  const camera = new PerspectiveCamera(fieldOfView, aspect, 0.08, 95)
  camera.zoom = anchorZoom(aspect, pose.anchor)
  camera.updateProjectionMatrix()
  camera.position.set(pose.x, pose.y, pose.z)
  camera.rotation.set(pose.pitch, pose.yaw, pose.roll, 'YXZ')
  camera.updateMatrixWorld()
  return camera
}

test('the full anchor fits in the pause before turning to the lake bed', async () => {
  const source = await readFile(new URL('../src/art/anchor.glb', import.meta.url))
  const { scene } = await new GLTFLoader().parseAsync(Uint8Array.from(source).buffer, '')
  const journey = new Journey(6)
  journey.seek(journey.last + (journey.floor - journey.last) * mooring.sink, true)
  const pose = diveCamera(journey)
  assert.equal(pose.anchor, 1)
  assert.deepEqual(scene.children.map(child => child.name).sort(), ['Cable', 'Iron', 'Scale'])
  const cable = scene.getObjectByName('Cable')
  assert.ok(cable instanceof Mesh)
  const bar = cable.geometry.getAttribute('position')
  const link = new Vector3()
  let left = Infinity
  let right = -Infinity
  for (let i = 0; i < bar.count; i++) {
    link.fromBufferAttribute(bar, i)
    const x = (link.x + link.z) / Math.SQRT2
    left = Math.min(left, x)
    right = Math.max(right, x)
  }
  assert.ok(Math.abs(right - left - 2.83) < .06)
  scene.position.y = pose.floorY + mooring.offset
  scene.rotation.set(...mooring.rotation)
  scene.updateMatrixWorld()
  const p = new Vector3()
  for (const aspect of [9 / 22, 390 / 844, .75, 1, 1.6, 2.45]) {
    const camera = cameraView(journey, aspect)
    let extent = 0
    for (const name of ['Iron', 'Scale']) {
      const part = scene.getObjectByName(name)
      assert.ok(part instanceof Mesh)
      const points = part.geometry.getAttribute('position')
      for (let i = 0; i < points.count; i++) {
        p.fromBufferAttribute(points, i).applyMatrix4(part.matrixWorld).project(camera)
        extent = Math.max(extent, Math.abs(p.x), Math.abs(p.y))
        assert.ok(p.z > -1 && p.z < 1)
      }
    }
    assert.ok(extent > .6 && extent < .95)
  }
})

test('one continuous camera descends past the fixed foot of the anchor and looks down', () => {
  const journey = new Journey(6)
  journey.seek(journey.last, true)
  const start = diveCamera(journey)
  const foot = new Vector3(0, start.floorY, 0)
  assert.equal(Math.abs(start.pitch), 0)
  assert.ok(foot.clone().project(cameraView(journey, 1.6)).y < -1)
  let last = start
  for (let i = 1; i <= 200; i++) {
    journey.seek(journey.last + (journey.floor - journey.last) * i / 200, true)
    const pose = diveCamera(journey)
    assert.equal(pose.floorY, start.floorY)
    assert.ok(pose.height <= last.height && pose.pitch <= last.pitch)
    assert.ok(Math.abs(pose.pitch - last.pitch) < 0.015)
    assert.ok(Math.hypot(pose.y - last.y, pose.z - last.z) < 0.06)
    if (i === 100) {
      const projected = foot.clone().project(cameraView(journey, 1.6))
      assert.ok(Math.abs(projected.x) < 1 && Math.abs(projected.y) < 1)
    }
    last = pose
  }
  assert.equal(last.pitch, -Math.PI / 2)
  assert.ok(foot.clone().project(cameraView(journey, 1.6)).y > 1)
  journey.seek(journey.last, true)
  assert.deepEqual(diveCamera(journey), start)
})

test('a brush position and the projected silt coincide at every screen shape', () => {
  const journey = new Journey(6)
  journey.seek(journey.floor, true)
  const { floorY } = diveCamera(journey)
  for (const aspect of [390 / 844, 1, 1.6, 2.45]) {
    const camera = cameraView(journey, aspect)
    for (const [u, v] of [[0, 0], [0.5, 0.5], [0.35, 0.82], [1, 1]]) {
      const p = new Vector3((u - 0.5) * aspect * span, floorY, centreZ - (v - 0.5) * span)
      p.project(camera)
      assert.ok(Math.abs(p.x - (u * 2 - 1)) < 1e-8)
      assert.ok(Math.abs(p.y - (v * 2 - 1)) < 1e-8)
    }
  }
})

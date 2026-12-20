import assert from 'node:assert/strict'
import test from 'node:test'
import { Vector3 } from 'three'
import { library } from '../src/data/library'
import { makeStar } from '../src/sky/stars'
import { MAX_ZOOM, MIN_ZOOM, View } from '../src/sky/view'

function start(width = 1440, height = 900) {
  const view = new View(library.map(makeStar))
  view.resize(width, height, 2)
  view.reduced = true
  view.update(1, false)
  return view
}

function near(a: number, b: number) {
  assert.ok(Math.abs(a - b) < 1e-6, `${a} ≠ ${b}`)
}

function verifyProjection(view: View) {
  const indices = new Set(library.map((_, i) => i))
  for (const [i, star] of view.stars.entries()) {
    const gpu = new Vector3(star.x, star.y, star.z).applyMatrix4(view.rotation).project(view.camera)
    const point = view.points[i]
    near(point.x, (gpu.x + 1) * view.width / 2)
    near(point.y, (1 - gpu.y) * view.height / 2)
    assert.equal(view.nearest(point.x, point.y, indices, 1), i)
  }
}

test('screen labels and picking match the perspective projection at all orientations', () => {
  const view = start()
  verifyProjection(view)
  view.drag(844, -100, false)
  view.zoom(2.6, 331, 506)
  view.drag(250, 300, true)
  view.update(1, false)
  verifyProjection(view)
  view.resize(390, 844, 3)
  view.update(1, false)
  verifyProjection(view)
})

test('wheel zoom keeps the cursor anchor and reset restores all projected positions', () => {
  const view = start()
  const original = view.points.map(point => ({ ...point }))
  view.zoom(1.5, original[5].x, original[5].y)
  view.update(1, false)
  near(view.points[5].x, original[5].x)
  near(view.points[5].y, original[5].y)
  view.zoom(100)
  assert.equal(view.target.zoom, MAX_ZOOM)
  view.zoom(0.001)
  assert.equal(view.target.zoom, MIN_ZOOM)
  view.drag(2300, 70, false)
  view.update(1, false)
  view.reset()
  view.update(1, false)
  for (const [i, point] of view.points.entries()) {
    near(point.x, original[i].x)
    near(point.y, original[i].y)
  }
})

test('selection respects filtered IDs and keeps the focused star clear of the detail panel', () => {
  for (const [width, height] of [[390, 844], [1280, 720], [1024, 768], [844, 390]]) {
    const view = start(width, height)
    const primary = library.findIndex(item => item.id === 154587)
    const sequel = library.findIndex(item => item.id === 182255)
    const point = view.points[primary]
    assert.equal(view.nearest(point.x, point.y, new Set([sequel]), 10), null)
    view.select(primary, [sequel])
    view.update(1, false)
    for (const i of [primary, sequel]) {
      const { x, y } = view.points[i]
      assert.ok(x > 0 && x < (view.mobile ? width : width - 350))
      assert.ok(y > 40 && y < (view.mobile ? height * 0.43 : height))
    }
    view.select(null)
    view.update(1, false)
    near(view.pose.zoom, 1)
  }
})

test('a narrow filtered view keeps the outermost stars on a phone until manual zoom or pan', () => {
  const view = start(375, 667)
  const byX = view.points.map((_, index) => index).sort((a, b) => view.points[a].x - view.points[b].x)
  const extremes = new Set([byX[0], byX[byX.length - 1]])
  assert.ok(view.points[byX[0]].x < 0)
  view.reset(extremes)
  view.update(1, false)
  for (const index of extremes) {
    const { x, y } = view.points[index]
    assert.ok(x > 0 && x < view.width && y > 0 && y < view.height)
  }
  const fit = view.pose.zoom
  view.zoom(1.5)
  view.update(1, false)
  near(view.pose.zoom, fit * 1.5)
  view.reset(extremes)
  view.update(1, false)
  const previous = view.originX
  view.drag(32, 0, true)
  view.update(1, false)
  near(view.originX, previous + 32)
})

test('orbit keeps advancing across filters, camera gestures and a focused title', () => {
  const view = start()
  view.reduced = false
  const checkMotion = () => {
    const before = view.pose.spin
    for (let frame = 0; frame < 30; frame++) {
      view.update(1 / 60, true)
    }
    assert.ok(view.pose.spin > before + 0.002)
  }
  checkMotion()
  const spin = view.target.spin
  view.reset(new Set([7, 11]), true)
  near(view.target.spin, spin)
  checkMotion()
  view.zoom(1.5)
  checkMotion()
  view.select(7, [11])
  checkMotion()
  view.select(null)
  checkMotion()
  verifyProjection(view)
})

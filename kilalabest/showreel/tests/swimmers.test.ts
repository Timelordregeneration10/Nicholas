import { strict as assert } from 'node:assert'
import test from 'node:test'
import { Shoal } from '../src/scene/swimmers'
import type { Sample } from '../src/pointer'

function run(fps: number) {
  const shoal = new Shoal()
  shoal.reset(0)
  const samples: Sample[] = Array.from({ length: 40 }, (_, i) => ({
    x: -0.9 + 0.045 * i,
    y: 0.1 * Math.sin(i * 0.2),
    time: (i + 1) / 60,
    begin: i === 0,
    tap: false,
  }))
  for (let i = 1; i <= fps; i++) {
    const time = i / fps
    const points = samples.filter(point => point.time > (i - 1) / fps && point.time <= time)
    shoal.update(time, 1.6, points)
  }
  return shoal
}

test('a moving cursor emits pairs with jointed tails at the same rate on 30–120 Hz displays', () => {
  const baseline = run(60)
  assert.ok(baseline.count > 0)
  assert.equal(baseline.count % 2, 0)
  const head = baseline.pool[0].position
  assert.notEqual(head[0], head[head.length - 3])
  for (const fps of [30, 120]) {
    const shoal = run(fps)
    assert.equal(shoal.count, baseline.count)
    assert.deepEqual(shoal.pool.slice(0, shoal.count), baseline.pool.slice(0, baseline.count))
  }
})

test('resting emits nothing, a tap spawns a pair and all trails fade without further input', () => {
  const shoal = new Shoal()
  shoal.reset(0)
  const point = { x: 0.42, y: 0.05, time: 0.01, begin: true, tap: false }
  shoal.update(0.1, 1, [point])
  assert.equal(shoal.count, 0)
  shoal.update(0.2, 1, [{ ...point, time: 0.15, begin: false, tap: true }])
  assert.equal(shoal.count, 2)
  for (let i = 3; i <= 21; i++) {
    shoal.update(i / 10, 1, [])
  }
  assert.equal(shoal.count, 0)
})

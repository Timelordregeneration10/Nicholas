import assert from 'node:assert/strict'
import test from 'node:test'
import { thinCloud } from '../../tools/scene-assets'
import { slowLink } from '../network'

function transfer(startTime: number, responseEnd: number, encodedBodySize: number) {
  return { startTime, responseEnd, encodedBodySize, transferSize: encodedBodySize + 300 }
}

test('the intro measures shared bandwidth across simultaneous downloads', () => {
  const script = transfer(100, 1100, 150_000)
  const model = transfer(100, 1100, 140_000)
  assert.equal(slowLink([script, model]), false)
  assert.equal(slowLink([script, transfer(1100, 3100, 150_000)]), true)
  assert.equal(slowLink([script, model], { saveData: true }), true)
})

test('cached bytes and small samples cannot mask a slow connection', () => {
  const cache = { ...transfer(0, 5, 1_000_000), transferSize: 0 }
  assert.equal(slowLink([cache, transfer(10, 3010, 300_000)]), true)
  assert.equal(slowLink([cache], { downlink: .8 }), true)
  assert.equal(slowLink([transfer(0, 50, 10_000)], { downlink: 5 }), false)
  assert.equal(slowLink([]), false)
})

test('a warm portrait keeps the compact paintings until a new measurement', () => {
  const cache = { ...transfer(0, 5, 1_000_000), transferSize: 0 }
  const hint = { downlink: 10 }
  assert.equal(slowLink([cache], hint, true), true)
  assert.equal(slowLink([cache, transfer(10, 310, 300_000)], hint, true), false)
})

test('the compact flower cloud samples complete records throughout the column', () => {
  const points = Uint8Array.from({ length: 130 }, (_, i) => i)
  assert.deepEqual(thinCloud(points), Uint8Array.from([
    ...points.slice(0, 10), ...points.slice(60, 70), ...points.slice(120),
  ]))
  assert.throws(() => thinCloud(points.subarray(1)), /点云数据不完整/)
})

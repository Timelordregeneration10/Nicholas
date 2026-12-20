import assert from 'node:assert/strict'
import test from 'node:test'
import { thinCloud } from '../../tools/scene-assets'
import { cdnBase } from '../cdn'
import { assetTransfers, slowLink } from '../network'

function transfer(startTime: number, responseEnd: number, encodedBodySize: number) {
  return { startTime, responseEnd, encodedBodySize, transferSize: encodedBodySize + 300 }
}

const origin = 'https://example.github.io'
const slowScript = { name: origin + '/kilalabest/assets/index.js', ...transfer(0, 3000, 300_000) }
const portrait = cdnBase + 'kilalabest-upper.bin'

test('scene quality follows CDN transfers independently of the site scripts', () => {
  const fastAsset = { name: portrait, ...transfer(3000, 3300, 300_000) }
  const cdn = assetTransfers([slowScript, fastAsset], origin)
  assert.equal(slowLink(cdn, { downlink: .8 }, true), false)
  assert.equal(slowLink(cdn, { saveData: true }), true)
  const fastScript = { name: slowScript.name, ...transfer(0, 300, 600_000) }
  const slowAsset = { name: portrait, ...transfer(300, 3300, 300_000) }
  const throttled = assetTransfers([fastScript, slowAsset], origin)
  assert.equal(slowLink(throttled, { downlink: 10 }), true)
})

test('waiting for the site script between two CDN batches does not lower the quality', () => {
  const preloaded = transfer(0, 500, 150_000)
  const firstModel = transfer(10_000, 11_000, 250_000)
  assert.equal(slowLink([firstModel, preloaded]), false)
})

test('cached and timing-restricted CDN resources use the tab or browser hint', () => {
  const cached = { name: portrait, ...transfer(3000, 3001, 300_000), transferSize: 0 }
  const opaque = { ...cached, encodedBodySize: 0, responseEnd: 6000 }
  for (const entry of [cached, opaque]) {
    const assets = assetTransfers([slowScript, entry], origin)
    assert.equal(slowLink(assets, { downlink: 10 }), false)
    assert.equal(slowLink(assets, { downlink: 10 }, true), true)
    assert.equal(slowLink(assets, { downlink: .8 }), true)
  }
})

test('local assets still determine quality without a CDN deployment', () => {
  const unrelated = { name: 'https://cdn.jsdelivr.net/other.webp', ...transfer(0, 100, 900_000) }
  assert.equal(slowLink(assetTransfers([slowScript, unrelated], origin)), true)
})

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

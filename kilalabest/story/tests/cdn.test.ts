import assert from 'node:assert/strict'
import test from 'node:test'
import { cdnUrl, isUpload } from '../../tools/cdn-assets'
import { cdnBase, localAsset, withLocal } from '../cdn'

const file = 'kilalabest-kilala-upper-abc123.bin'
const url = cdnBase + file

test('the upload name matches the CDN URL and its site fallback', () => {
  assert.equal(isUpload(file), true)
  assert.equal(cdnUrl('assets/' + file), url)
  assert.equal(localAsset(url), './assets/' + file)
  assert.equal(cdnUrl('assets/kilalabest-text-abc123.woff2?local'), undefined)
  assert.equal(cdnUrl('assets/index-abc123.js'), undefined)
  assert.equal(localAsset(cdnBase + 'other.png'), undefined)
  assert.equal(localAsset(cdnBase + 'kilalabest-../other.png'), undefined)
})

test('cancelling a CDN request does not trigger a local download', async () => {
  const controller = new AbortController()
  const attempts: string[] = []
  const failure = new Error('cancelled')
  await assert.rejects(withLocal(url, async source => {
    attempts.push(source)
    controller.abort()
    throw failure
  }, controller.signal), error => error === failure)
  assert.deepEqual(attempts, [url])
})

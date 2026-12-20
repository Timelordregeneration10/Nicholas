import assert from 'node:assert/strict'
import test from 'node:test'
import { timeline, turns } from '../src/timeline'
import { paintings } from '../src/prints'

test('the camera starts on paper, then frames all spreads before closing', () => {
  assert.equal((turns.length + 1) * 2, paintings.length + 1)
  const start = timeline(0, 16 / 9)
  assert.equal(start.white, 1)
  assert.equal(start.actor, 0)
  assert.equal(start.magic, 0)
  assert.equal(timeline(.095, 16 / 9).pull, 0)
  for (const aspect of [.45, .75, 1, 16 / 9, 2.4]) {
    for (const [i, [begin, end]] of turns.entries()) {
      const shot = timeline((begin + end) / 2, aspect)
      assert.equal(shot.pull, 1)
      assert.equal(shot.close, 0)
      assert.equal(shot.actor, 0)
      assert.ok(shot.height * aspect > .448)
      assert.ok(Math.abs(shot.pages[i] - .5) < 1e-8)
      assert.ok(shot.pages.slice(0, i).every(value => value === 1))
      assert.ok(shot.pages.slice(i + 1).every(value => value === 0))
    }
    const last = timeline(1, aspect)
    assert.equal(last.white, 0)
    assert.equal(last.actor, 1)
    assert.equal(last.close, 1)
    assert.equal(last.gesture, 1)
    assert.equal(last.magic, 1)
  }
})

test('progress is reversible and the cover follows the final spread', () => {
  const frames = Array.from({ length: 1001 }, (_, i) => timeline(i / 1000, 1.6))
  for (let i = frames.length - 1; i >= 0; i--) {
    const s = timeline(i / 1000, 1.6)
    assert.deepEqual(s, frames[i])
    if (s.close > 0) {
      assert.ok(s.pages.every(value => value === 1))
    }
    if (s.magic > 0) {
      assert.equal(s.actor, 1)
      assert.ok(s.gesture > 0)
    }
    if (i > 0) {
      const previous = frames[i - 1]
      assert.ok(s.close >= previous.close)
      assert.ok(s.magic >= previous.magic)
      assert.ok(s.pages.every((value, k) => value >= previous.pages[k]))
    }
  }
})

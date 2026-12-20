import assert from 'node:assert/strict'
import test from 'node:test'
import { timeline } from '../../drawing/src/timeline'
import { scoreTime } from '../../kilala-fall/src/music'
import { END, LAND } from '../../kilala-fall/src/timeline'
import { Autoplay, fallSequence, sequences } from '../autoplay'
import { lock, sample, stops } from '../timeline'

function finish(playback: Autoplay, from: number, direction: number, fps = 60) {
  let x = from
  for (let i = 0; i < fps * 25 && playback.playing; i++) {
    const next = playback.advance(x, 1 / fps)
    assert.ok((next - x) * direction > 0)
    x = next
  }
  assert.equal(playback.playing, false)
  return x
}

test('one gesture reaching either end immediately plays the whole shot, even on an exact hit', () => {
  for (const { start, end } of sequences) {
    for (const distance of [.25, .6]) {
      const playback = new Autoplay()
      if (start !== stops.stars) {
        assert.equal(playback.input(start - .25, distance, true), start)
      } else {
        assert.equal(playback.input(start, distance, true), start)
      }
      assert.equal(playback.playing, true)
      assert.equal(playback.input(start, .18, false), start)
      assert.equal(finish(playback, start, 1), end)
      assert.equal(playback.input(end, .11, false), end)
      assert.equal(playback.playing, false)
      if (end !== stops.stars && end !== stops.contact) {
        assert.equal(playback.input(end + .25, -distance, true), end)
      } else {
        assert.equal(playback.input(end, -distance, true), end)
      }
      assert.equal(playback.playing, true)
      assert.equal(finish(playback, end, -1), start)
      assert.equal(playback.input(start, -.31, false), start)
      assert.equal(playback.playing, false)
    }
  }
})

test('the galaxy is a two-way stop and even a long fling selects the nearest shot', () => {
  const playback = new Autoplay()
  assert.equal(playback.input(stops.floor, 12, true), lock.seat)
  assert.equal(finish(playback, lock.seat, 1), stops.stars)
  assert.equal(playback.input(stops.stars, 1, false), stops.stars)
  assert.equal(playback.playing, false)
  playback.input(stops.stars, .01, true)
  assert.equal(finish(playback, stops.stars, 1), stops.face)
  assert.equal(playback.input(stops.games, -12, true), stops.face)
  assert.equal(finish(playback, stops.face, -1), stops.stars)
  playback.input(stops.stars, -.01, true)
  assert.equal(finish(playback, stops.stars, -1), lock.seat)
  assert.equal(playback.input(lock.seat, -.05, true), undefined)
})

test('rounded native arrivals can trigger an edge without bouncing off a resting frame', () => {
  const playback = new Autoplay()
  playback.arrive(stops.bloom, 1)
  assert.equal(finish(playback, stops.bloom, 1), stops.landing)
  playback.arrive(stops.landing, 1)
  playback.arrive(stops.stars, 1)
  playback.arrive(stops.stars, -1)
  assert.equal(playback.playing, false)
  playback.arrive(stops.drawings, -1)
  assert.equal(finish(playback, stops.drawings, -1), stops.waves)
})

test('reversals discard previous inertia and the last gesture decides the endpoint', () => {
  for (const { start, end } of sequences) {
    for (const fps of [24, 60, 120]) {
      const playback = new Autoplay()
      const halfway = (end + start) / 2
      playback.input(halfway, .1, true)
      playback.input(halfway, 8, false)
      const pushed = playback.advance(halfway, 1 / fps)
      assert.ok(pushed > halfway && pushed < halfway + .25)
      playback.input(pushed, -.001, false)
      const reversed = playback.advance(pushed, 1 / fps)
      assert.ok(reversed < pushed)
      playback.input(reversed, .1, true)
      assert.equal(finish(playback, reversed, 1, fps), end)
      playback.input(halfway, -.3, true)
      assert.equal(finish(playback, halfway, -1, fps), start)
    }
  }
})

test('a continuous deliberate push accelerates the shot once the opening gesture has settled', () => {
  const player = new Autoplay()
  let position = stops.bloom
  player.input(position, .1, true)
  for (let i = 0; i < 18; i++) {
    position = player.advance(position, 1 / 60)
  }
  player.input(position, .19, false)
  const pushed = player.advance(position, 1 / 60)
  assert.ok(pushed - position > .02)
  player.input(pushed, -.015, false)
  assert.equal(finish(player, pushed, -1), stops.bloom)
})

test('direct navigation cancels a sequence and ordinary chapters keep native scrolling', () => {
  const playback = new Autoplay()
  playback.input(stops.bloom, .2, true)
  playback.cancel()
  assert.equal(playback.advance(stops.games, .05), stops.games)
  for (const position of [stops.profile, stops.garden, stops.floor, stops.games, 54]) {
    assert.equal(playback.input(position, .15, true), undefined)
    assert.equal(playback.input(position, -.15, true), undefined)
  }
})

test('the score follows elapsed seconds through every change in falling speed', () => {
  const { start, end, seconds } = fallSequence
  const beat = 1 / 44100
  for (let i = 0; i <= 240; i++) {
    const u = i / 240
    const frame = sample(start + (end - start) * u)
    assert.ok(Math.abs(scoreTime(frame.fall) - u * seconds) < beat)
  }
  assert.ok(scoreTime(END) > seconds)
  assert.equal(scoreTime(0), 0)
})

test('the landing finishes with planted feet and the book stops before its first turn', () => {
  const landing = sample(stops.landing)
  assert.ok(landing.fall > LAND + 1.6)
  assert.equal(landing.follow, 0)
  for (const aspect of [390 / 844, 1.6]) {
    const first = timeline(sample(stops.drawings).book, aspect)
    assert.equal(first.white, 0)
    assert.equal(first.pull, 1)
    assert.ok(first.pages.every(sheet => sheet === 0))
  }
})

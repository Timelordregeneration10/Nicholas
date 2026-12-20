import assert from 'node:assert/strict'
import test from 'node:test'
import { games } from '../../game-hollowWurthering/src/games'
import { END, FACE, poseAt, storyAt } from '../../game-hollowWurthering/src/story'
import { END as fallEnd } from '../../kilala-fall/src/timeline'
import { timeline } from '../../drawing/src/timeline'
import { keyboardStop, opacity, sample, scenes, scrollPosition, spans, stops } from '../timeline'

test('the profile opens before freefall and Rem leaves before immersion', () => {
  assert.equal(sample(stops.profile).expand, 0)
  assert.equal(sample(stops.bloom).expand, 1)
  assert.equal(sample(stops.bloom).fall, 0)
  assert.equal(sample(stops.garden).fall, fallEnd)
  assert.equal(sample(stops.garden).garden, 0)
  assert.equal(sample(stops.lake).garden, .79)
  assert.equal(sample(stops.rem).garden, 1)
  assert.equal(sample(stops.rem).vanish, 0)
  assert.equal(sample(stops.dive).vanish, 1)
  assert.equal(sample(stops.works).dive, 1)
})

test('every cut has an opaque backing layer in both directions', () => {
  const poses = Array.from({ length: 6001 }, (_, index) => sample(index / 100))
  for (const pose of poses.reverse()) {
    const { x } = pose
    assert.deepEqual(pose, sample(x))
    const visible = scenes.filter(scene => opacity(scene, x) > 0)
    assert.ok(visible.length <= 2)
    if (x >= stops.bloom) {
      assert.ok(visible.some(scene => opacity(scene, x) === 1))
    }
  }
  assert.equal(sample(stops.stars).ui, 1)
  assert.equal(sample(stops.eye).ui, 0)
  assert.equal(spans.stars[1], stops.eye)
})

test('six covers precede the live Wuthering Waves plate and white frame', () => {
  assert.deepEqual(games.map(game => game.title), [
    '空洞骑士', '终焉的莉莉丝', '泰拉瑞亚', '神之天平', '小骨', '苍翼混沌效应',
  ])
  for (let i = 0; i <= games.length; i++) {
    const x = stops.games + (stops.waves - stops.games) * i / games.length
    assert.ok(Math.abs(storyAt(sample(x).game).slide - i) < 1e-8)
  }
  const flash = sample(stops.book)
  assert.equal(flash.game, END)
  assert.equal(timeline(flash.book, 1.5).white, 1)
  const last = timeline(sample(stops.contact).book, .45)
  assert.equal(last.close, 1)
  assert.equal(last.lettering, 1)
})

test('keyboard travel settles on every cover, open spread and the original poses on return', () => {
  const route = [stops.home]
  while (route.at(-1)! < stops.contact) {
    const last = route.at(-1)!
    const next = keyboardStop(last, 1)
    assert.ok(next > last)
    assert.equal(keyboardStop(Math.round(next * 768) / 768, -1), last)
    route.push(next)
  }
  const covers = route.filter(x => x >= stops.games && x <= stops.waves)
  assert.equal(covers.length, games.length + 1)
  covers.forEach((x, i) => assert.ok(Math.abs(storyAt(sample(x).game).slide - i) < 1e-8))
  assert.ok(route.includes(stops.face))
  const front = sample(stops.face).game
  assert.ok(Math.abs(front - FACE) < 1e-8)
  assert.ok(poseAt(front).turn < 1e-8)
  assert.equal(poseAt(front).reach, 0)
  assert.ok(route.includes(stops.closing))
  const spreads = route.filter(x => x < stops.closing)
    .map(x => timeline(sample(x).book, 1.5))
    .filter(pose => pose.pull === 1 && pose.close === 0)
  assert.equal(spreads.length, 4)
  for (const pose of spreads) {
    assert.ok(pose.pages.every(turn => turn === 0 || turn === 1))
  }
})

test('fractional mobile scroll offsets still finish the card expansion and white cut', () => {
  for (const height of [568, 667, 768, 844, 899]) {
    for (const stop of Object.values(stops)) {
      assert.equal(scrollPosition(Math.round(height * stop), height), stop)
    }
  }
})

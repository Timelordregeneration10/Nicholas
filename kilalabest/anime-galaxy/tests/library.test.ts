import assert from 'node:assert/strict'
import test from 'node:test'
import {
  byScore, direct, displayScore, HIGH_SCORE, isHigh, library, matches, search, series,
  summary, topicFor, topics, user,
} from '../src/data/library'
import { isStatus, type Anime } from '../src/data/media'
import { episodeScale, luminosity, makeStar } from '../src/sky/stars'

function rated(score: number | null): Anime {
  return { ...library[0], score }
}

test('the AniList snapshot contains one usable record for each media ID', () => {
  assert.equal(user.name, 'NicholasBurkhardt')
  assert.ok(library.length > 0)
  assert.equal(new Set(library.map(item => item.id)).size, library.length)
  for (const item of library) {
    assert.ok(Number.isSafeInteger(item.id) && item.id > 0)
    assert.ok(item.title && item.native && item.romaji)
    assert.match(item.cover, /^[\w-]+\.(jpg|webp|png)$/i)
    assert.ok(isStatus(item.status))
    assert.ok(item.score === null || item.score > 0 && item.score <= 10)
    assert.ok(topics.includes(topicFor(item)))
    assert.equal(matches(item, { status: item.status, topic: topicFor(item) }), true)
    assert.equal(isHigh(item), matches(item, { rating: 'high' }))
  }
})

test('9.5 is ordinary, 9.6 is high, unrated is distinct and excluded from averages', () => {
  assert.equal(HIGH_SCORE, 9.6)
  const items = [rated(null), rated(9.5), rated(9.6), rated(10)]
  const scores = (group: Anime[]) => group.map(item => item.score)
  assert.deepEqual(scores(items.filter(isHigh)), [9.6, 10])
  assert.deepEqual(scores(items.filter(item => matches(item, { rating: 'ordinary' }))), [9.5])
  assert.deepEqual(scores(items.filter(item => matches(item, { rating: 'perfect' }))), [10])
  assert.deepEqual(scores(items.filter(item => matches(item, { rating: 'unrated' }))), [null])
  assert.deepEqual(scores(items.slice().sort(byScore)), [10, 9.6, 9.5, null])
  assert.equal(summary(items).average, '9.70')
  assert.equal(summary(items).rated, 3)
  assert.equal(summary(items).high, 2)
  assert.equal(summary([rated(null)]).average, '—')
  assert.equal(displayScore(null), '未评分')
  assert.equal(displayScore(10), '10.0')
})

test('brightness is monotonic with a visible step at the personal high-score threshold', () => {
  let prior = luminosity(null)
  for (let i = 1; i <= 100; i++) {
    const current = luminosity(i / 10)
    assert.ok(current > prior && current <= 1)
    prior = current
  }
  assert.ok(luminosity(9.6) > luminosity(9.5) * 1.5)
  assert.equal(episodeScale(null), episodeScale(12))
  assert.ok(episodeScale(1) < episodeScale(12) && episodeScale(12) < episodeScale(50))
  assert.ok(episodeScale(10000) < 1.3)
})

test('filters intersect and retain the IDs, ratings and original metadata', () => {
  const item: Anime = { ...rated(9.6), year: 2024, repeat: 1, status: 'COMPLETED', format: 'TV' }
  const filters = { repeated: true, rating: 'high', year: 2024, status: 'COMPLETED', format: 'TV' } as const
  assert.ok(matches(item, filters))
  assert.ok(!matches({ ...item, score: 9.5 }, filters))
  assert.ok(!matches({ ...item, year: null }, filters))
  assert.ok(!matches({ ...item, format: null }, filters))
  assert.ok(!matches({ ...item, repeat: 0 }, filters))
  assert.ok(!matches({ ...item, status: 'CURRENT' }, filters))
  assert.ok(!matches(item, { topic: topics.find(topic => topic !== topicFor(item)) }))
})

test('series links stay inside the list and search handles aliases, punctuation and original titles', () => {
  const ids = new Set(library.map(item => item.id))
  for (const [item, relations] of direct) {
    for (const { item: linked } of relations) {
      assert.ok(ids.has(linked.id) && linked !== item)
      assert.equal(series.get(item), series.get(linked))
    }
  }
  const frieren = library.find(item => item.id === 154587)!
  assert.equal(search('芙莉莲')[0], frieren)
  assert.ok(search('芙莉莲').some(item => item.id === 182255))
  assert.equal(search('葬送のフリーレン')[0], frieren)
  assert.equal(search('frieren: beyond journey’s end')[0], frieren)
  assert.equal(search('Sousou no Frieren')[0], frieren)
  assert.equal(search('Re：Zero')[0].id, 21355)
  assert.deepEqual(search('9.5'), library.filter(item => item.score === 9.5))
  assert.deepEqual(search('芙莉莲', [frieren]), [frieren])
  assert.deepEqual(search('nonexistent title 20442207'), [])
})

test('the same anime keeps its position when list order, progress or score changes', () => {
  const positions = new Set()
  for (const item of library) {
    const star = makeStar(item)
    const changed = makeStar({ ...item, score: null, progress: 0 })
    assert.equal(star.anime, item)
    assert.deepEqual([star.x, star.y, star.z], [changed.x, changed.y, changed.z])
    assert.ok(Math.hypot(star.x, star.y, star.z) < 1.15)
    positions.add([star.x, star.y, star.z].join('/'))
  }
  assert.equal(positions.size, library.length)
})

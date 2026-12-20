import assert from 'node:assert/strict'
import test from 'node:test'
import { chapters, compose, crossings, entry, gates, shore, waterStart } from '../../gardenGoddess/src/story'
import { gesture } from '../../kilala-fall/src/choreography'
import { shot } from '../../kilala-fall/src/shot'
import { LAND } from '../../kilala-fall/src/timeline'
import { sample, stops } from '../timeline'

function at(progress: number, aspect: number) {
  return compose({ progress, time: 0, speed: 0, panX: 0, panY: 0, reduced: false }, aspect)
}

test('the title clears before the rose arch, followed by Flora, her greeting and her star', () => {
  for (const aspect of [390 / 844, 1, 1.6, 21 / 9]) {
    const start = at(0, aspect)
    assert.equal(start.intro, 1)
    const gate = at(entry.crossing, aspect)
    assert.equal(gate.path.distance, entry.distance)
    crossings.forEach((crossing, i) => {
      assert.equal(at(crossing, aspect).path.distance, gates[i])
    })
    let endOfTitle = 0
    let distance = 0
    for (let i = 0; i <= 1000; i++) {
      const x = stops.garden + (stops.lake - stops.garden) * i / 1000
      const s = at(sample(x).garden, aspect)
      assert.ok(s.path.distance >= distance)
      if (s.intro > 0) {
        endOfTitle = s.path.distance
      }
      if (s.path.distance <= entry.distance) {
        assert.equal(s.actor.presence, 0)
        assert.equal(s.actor.gift, 0)
        assert.equal(s.message, 0)
      }
      distance = s.path.distance
    }
    assert.ok(entry.distance - endOfTitle > 3)
    assert.equal(distance, shore)
    for (let id = 0; id < 3; id++) {
      const encounter = at(chapters[id].at, aspect)
      assert.equal(encounter.actor.id, id)
      assert.equal(encounter.actor.presence, 1)
      assert.equal(encounter.message, 1)
      assert.equal(encounter.actor.gift, 0)
      assert.ok(encounter.path.distance > (id ? gates[id - 1] : entry.distance))
    }
    assert.equal(at(.184, aspect).flask, 1)
    assert.ok(at(.184, aspect).actor.gift > .35)
    assert.equal(at(waterStart, aspect).path.distance, shore)
  }
})

test('the independent clock moves her face, sleeves and free arm without sliding the feet', () => {
  for (const t of [8.6, 20.9, LAND, sample(stops.landing).fall, 25.6]) {
    const before = shot(t, 1.6, 0)
    const after = shot(t, 1.6, .92)
    const a = gesture(before)
    const b = gesture(after)
    assert.notDeepEqual(a.head, b.head)
    assert.notEqual(a.roll, b.roll)
    assert.notDeepEqual(a.arms, b.arms)
    if (t >= LAND) {
      assert.deepEqual(a.root, b.root)
      assert.deepEqual(a.legs, b.legs)
      assert.equal(before.worldX, after.worldX)
      assert.equal(before.worldY, after.worldY)
    }
  }
})

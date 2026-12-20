import { strict as assert } from 'node:assert'
import test from 'node:test'
import { Journey, cardPose, type Frame } from '../src/motion'

const center = { x: 0.5, y: 0.5 }
const hover = { x: 0.3, y: -0.1, strength: 0.66 }

function tick(journey: Journey, ticks: number) {
  for (let i = 0; i < ticks; i++) {
    journey.update(1 / 60, false)
  }
}

test('scrolling stops at the sediment without storing excess wheel distance', () => {
  const journey = new Journey(6)
  journey.seek(1000)
  tick(journey, 60)
  assert.ok(journey.position < journey.last)
  tick(journey, 240)
  assert.equal(journey.position, journey.floor)
  assert.equal(journey.flight, 0)
  journey.exposed = true
  tick(journey, 5)
  assert.equal(journey.position, journey.floor)
  journey.seek(1000)
  tick(journey, 60)
  // Even a full-page scroll should leave time to see the stones moving.
  assert.ok(journey.flight > 0.5 && journey.flight < 0.8)
  tick(journey, 120)
  assert.equal(journey.flight, 1)
  journey.seek(-100)
  tick(journey, 360)
  assert.equal(journey.position, 0)
})

test('opening a neighbour in mid-scroll cancels inertia and restores the visible pose', () => {
  const journey = new Journey(6)
  journey.seek(4)
  tick(journey, 19)
  const anchor = journey.position
  assert.ok(anchor > 1 && anchor < 1.5)
  journey.open(2, center)
  journey.step(1)
  journey.seek(0, true)
  tick(journey, 80)
  assert.equal(journey.dive, 1)
  assert.equal(journey.position, anchor)
  journey.close()
  tick(journey, 90)
  assert.equal(journey.inProject, false)
  assert.equal(journey.position, anchor)
  assert.equal(journey.target, anchor)
})

test('the card can reverse during entry or be reopened from history during exit', () => {
  const journey = new Journey(2)
  journey.open(1, center)
  tick(journey, 22)
  const partial = journey.phase
  journey.close()
  tick(journey, 5)
  assert.ok(journey.phase < partial && journey.phase > 0)
  journey.open(1, center)
  tick(journey, 8)
  assert.ok(journey.phase > partial)
  journey.close()
  tick(journey, 40)
  assert.equal(journey.phase, 0)
  assert.equal(journey.selected, -1)
})

test('keyboard steps visit the floor, scrub the launch and return to the last card', () => {
  const journey = new Journey(6)
  journey.seek(journey.last, true)
  journey.step(1)
  journey.update(0, true)
  assert.equal(journey.position, journey.floor)
  journey.exposed = true
  for (let i = 1; i <= 4; i++) {
    journey.step(1)
    journey.update(0, true)
    assert.ok(Math.abs(journey.flight - i / 4) < 1e-8)
  }
  for (let i = 0; i < 5; i++) {
    journey.step(-1)
    journey.update(0, true)
  }
  assert.equal(journey.position, journey.last)
})

test('a clicked plate crosses the whole near plane and settles inside each aspect ratio', () => {
  for (const [width, height] of [[2560, 900], [1440, 900], [768, 1024], [390, 844], [844, 390]]) {
    const journey = new Journey(6)
    const frame: Frame = {
      width, height, journey, dt: 1 / 60, time: 3, pointer: { x: 0.72, y: -0.6 }, reduced: false,
    }
    journey.seek(1.29, true)
    const start = cardPose(frame, 2, hover).pose
    journey.open(2, { x: 0.08, y: 0.88 })
    assert.deepEqual(cardPose(frame, 2, hover).pose, start)
    journey.phase = 0.45
    const near = cardPose(frame, 2, hover).pose
    assert.ok(near.width >= width && near.height >= height)
    assert.ok(Math.abs(near.x) < 0.001 && Math.abs(near.y) < 0.001)
    journey.update(0, true)
    const end = cardPose(frame, 2, hover)
    assert.equal(end.lettering, 0)
    assert.equal(end.reveal, 1)
    assert.ok(end.pose.width < width && end.pose.height < height)
    assert.equal(cardPose(frame, 1, hover).alpha, 0)
    journey.close()
    journey.update(0, true)
    assert.deepEqual(cardPose(frame, 2, hover).pose, start)
  }
})

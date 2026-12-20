import { strict as assert } from 'node:assert'
import test from 'node:test'
import { games } from '../src/games'
import { scoreAt, SOURCE_COUNT } from '../src/resonance/score'
import {
  END, FLOOR, FRAME_SPAN, framing, IGNITION, LAST_STOP, MAP_START, poseAt, SOURCE_END,
  stepFrom, STOP_SPAN, storyAt, timeAt, WHITE_FRAME,
} from '../src/story'

function near(value: number, wanted: number) {
  assert.ok(Math.abs(value - wanted) < 1e-8, `got ${value}, expected ${wanted}`)
}

test('the galaxy begins in the actual right eye at every screen ratio', () => {
  const pose = poseAt(0)
  for (const aspect of [0.43, 0.75, 1, 1.6, 16 / 9, 21 / 9, 32 / 9]) {
    const opening = framing(0, aspect)
    assert.equal(opening.x, pose.x + pose.eyeX)
    assert.equal(opening.y, pose.y - pose.eyeY)
    let previous = 0
    for (let i = 0; i <= 590; i++) {
      const view = framing(i / 100, aspect)
      assert.ok(view.height >= previous)
      previous = view.height
    }
    const knight = framing(3.85, aspect)
    assert.ok(knight.y + knight.height / 2 > FLOOR)
    assert.ok(knight.y - knight.height / 2 < 50)
  }
})

test('the Knight bows, takes out the folded map and opens it before the atlas appears', () => {
  const side = poseAt(3.85)
  assert.equal(side.turn, 1)
  assert.equal(side.nod, 0)
  assert.equal(side.reach, 0)
  const folded = poseAt(4.37)
  assert.ok(folded.nod > 0.95 && folded.reach > 0.95)
  assert.equal(folded.unfurl, 0)
  assert.equal(folded.lift, 0)
  const open = poseAt(4.89)
  assert.equal(open.lift, 1)
  assert.equal(open.unfurl, 1)
  assert.equal(storyAt(4.89).opening, 0)
  assert.equal(storyAt(MAP_START).opening, 1)
})

test('covers have distinct stops and all horizontal travel ends before zooming', () => {
  for (let i = 0; i <= games.length; i++) {
    const story = storyAt(MAP_START + i * STOP_SPAN)
    near(story.slide, i)
    assert.equal(story.zoom, 0)
  }
  let previous = storyAt(-2)
  for (let i = 0; i <= 2000; i++) {
    const story = storyAt(END * i / 2000)
    assert.ok(story.slide >= previous.slide && story.zoom >= previous.zoom)
    assert.ok(story.frame >= previous.frame)
    if (story.t >= LAST_STOP) {
      near(story.slide, games.length)
    }
    if (story.frame >= 0) {
      assert.equal(story.zoom, 1)
    }
    previous = story
  }
  assert.deepEqual(storyAt(-10), storyAt(0))
  assert.deepEqual(storyAt(END + 10), storyAt(END))
})

test('keyboard visits all reference frames then retraces them, including on a rounded scroll axis', () => {
  assert.equal(SOURCE_COUNT, 47)
  assert.equal(SOURCE_COUNT, SOURCE_END + 1)
  assert.equal(timeAt(137, 0), 0)
  for (const height of [670, 812, 1080]) {
    const length = Math.round(END * height)
    const roundTrip = (t: number) => timeAt(Math.round(t / END * length), length)
    let t = roundTrip(IGNITION)
    for (let frame = 0; frame <= WHITE_FRAME; frame++) {
      near(storyAt(t).frame, frame)
      t = roundTrip(stepFrom(t, 1))
    }
    assert.equal(t, END)
    for (let frame = WHITE_FRAME; frame >= 0; frame--) {
      near(storyAt(t).frame, frame)
      t = roundTrip(stepFrom(t, -1))
    }
    assert.ok(t < IGNITION)
  }
  assert.equal(stepFrom(0, -1), 0)
  const between = IGNITION + 12.6 * FRAME_SPAN
  near(storyAt(stepFrom(between, -1)).frame, 12)
  near(storyAt(stepFrom(between, 1)).frame, 13)
})

test('the moving light follows measured sword positions, interpolates and dissolves to white', () => {
  const at = (frame: number) => scoreAt(frame, 16 / 9)
  near(at(0).x, 645 - 640)
  near(at(0).y, 360 - 485)
  near(at(14).x, 660 - 640)
  near(at(33).y, 360 - 335)
  near(at(46).y, 360 - 660)
  near(at(33.5).x, (at(33).x + at(34).x) / 2)
  for (const held of [0, 15, 44]) {
    assert.deepEqual(at(held), at(held + 1))
  }
  assert.equal(at(SOURCE_END).white, 0)
  assert.equal(at(WHITE_FRAME).white, 1)
  for (const ratio of [0.45, 1, 16 / 9, 2.4]) {
    let previous = 0
    for (let frame = -18; frame <= WHITE_FRAME; frame += 0.25) {
      const score = scoreAt(frame, ratio)
      assert.ok(Object.values(score).every(Number.isFinite))
      assert.ok(score.white >= previous)
      previous = score.white
    }
  }
})

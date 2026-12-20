import assert from 'node:assert/strict'
import test from 'node:test'
import { gesture, landingYaw } from '../src/choreography'
import { footPlant, shot } from '../src/shot'
import { chapters, END, LAND, Playhead, THRESHOLD, titles, track } from '../src/timeline'

function close(actual: number, expected: number, tolerance = 1e-8) {
  assert.ok(Math.abs(actual - expected) < tolerance, `${actual} differs from ${expected}`)
}

test('uneven tracks stop at the ends and never overshoot a reversal', () => {
  const position = track([0, 0], [.15, 3], [2.4, 5], [2.73, -2], [3.2, -2])
  close(position(-1), 0)
  close(position(.15), 3)
  close(position(2.4), 5)
  close(position(10), -2)
  for (let i = 1; i <= 320; i++) {
    const delta = position(i / 100) - position((i - 1) / 100)
    assert.ok(i <= 240 ? delta >= 0 : delta <= 0)
  }
})

test('wheel impulse has the same integral at 30 Hz and 120 Hz', () => {
  function run(fps: number) {
    const head = new Playhead()
    head.play(1, 2)
    for (let i = 0; i < 3 * fps; i++) {
      head.advance(1 / fps)
    }
    return head.time
  }
  close(run(30), run(120))
  assert.ok(run(60) > 3.5)
})

test('pause, reverse, bounds and replay preserve the intended direction', () => {
  const head = new Playhead()
  head.play(-1)
  assert.equal(head.playing, false)
  head.play(1, 2)
  head.advance(.15)
  const before = head.time
  head.play(-1)
  head.advance(.1)
  close(head.time, before - .1)
  head.toggle()
  head.advance(10)
  close(head.time, before - .1)
  head.toggle()
  assert.equal(head.direction, -1)
  head.advance(100)
  close(head.time, 0)
  assert.equal(head.playing, false)
  head.seek(END + 1)
  close(head.time, END)
  head.toggle()
  assert.equal(head.direction, 1)
  close(head.time, 0)
  head.advance(END + 1)
  close(head.time, END)
  assert.equal(head.playing, false)
})

test('chapter markers and titles line up at both ends', () => {
  close(chapters[0].time, 0)
  close(chapters[chapters.length - 1].time, END)
  for (let i = 1; i < chapters.length; i++) {
    assert.ok(chapters[i].time > chapters[i - 1].time)
  }
  assert.deepEqual(titles(0), { intro: 1, end: 0 })
  assert.deepEqual(titles(LAND), { intro: 0, end: 0 })
  assert.deepEqual(titles(END), { intro: 0, end: 1 })
})

test('tunnel, doorway and garden overlap, and reverse seeks reproduce the same shot', () => {
  const aspect = 16 / 9
  const sample = shot(11.56, aspect)
  assert.equal(sample.tunnel, 1)
  assert.equal(sample.gate, 0)
  const before = shot(19.8, aspect)
  assert.equal(before.gate, 1)
  assert.ok(before.gateDepth > 0)
  close(shot(THRESHOLD, aspect).gateDepth, 0)
  assert.ok(shot(21, aspect).gateDepth < 0)
  assert.equal(shot(LAND, aspect).ground, 1)
  assert.deepEqual(shot(11.56, aspect), sample)
})

test('no position jumps, lens cuts or reverse jumps in the tracked gestures', () => {
  for (const aspect of [9 / 21, 3 / 4, 1, 4 / 3, 16 / 9, 21 / 9]) {
    const fps = 120
    let previous = shot(0, aspect)
    let pose = gesture(previous)
    for (let n = 1; n <= END * fps; n++) {
      const s = shot(n / fps, aspect)
      const next = gesture(s)
      assert.ok(s.travel >= previous.travel)
      assert.ok(s.focal > .22 && s.distance > 1)
      assert.ok(Math.abs(previous.focal - s.focal) < .024)
      assert.ok(Math.abs(previous.worldX - s.worldX) < .057)
      assert.ok(Math.abs(previous.worldY - s.worldY) < .06)
      for (const [i, joint] of [pose.root, pose.head, ...pose.arms].entries()) {
        const current = [next.root, next.head, ...next.arms][i]
        assert.ok(joint.every((angle, j) => Math.abs(angle - current[j]) < 3))
      }
      previous = s
      pose = next
    }
  }
})

test('the petal current catches her in the air and the descent slows to a stop', () => {
  const fps = 60
  for (const aspect of [9 / 16, 16 / 9]) {
    let previous = shot(LAND - 1, aspect)
    assert.ok(previous.updraft > .9 && previous.lift > .5)
    let speed = Infinity
    for (let i = 1; i <= fps; i++) {
      const s = shot(LAND - 1 + i / fps, aspect)
      const fall = (previous.worldY - s.worldY) * fps
      assert.ok(fall >= 0 && fall < speed)
      assert.ok(s.updraft > .9)
      previous = s
      speed = fall
    }
    assert.ok(speed < .04)
    close(previous.lift, 0)
    assert.ok(shot(LAND + .5, aspect).updraft > .5)
    close(shot(LAND + 2, aspect).updraft, 0)
  }
})

test('both soles stay planted through a small, gradual transfer of weight', () => {
  const contact = footPlant(LAND).height
  let give = 0
  for (let i = 0; i <= 500; i++) {
    const s = shot(LAND + i / 100, 1.6)
    give = Math.max(give, contact - s.worldY)
    const { hip, knee, ankle } = s.plant
    const body = gesture(s)
    const shin = hip + knee
    const y = -.457 * Math.cos(hip) - .007 * Math.sin(hip)
      - .382 * Math.cos(shin) + .007 * Math.sin(shin)
    const z = -.457 * Math.sin(hip) + .007 * Math.cos(hip)
      - .382 * Math.sin(shin) - .007 * Math.cos(shin)
    close(s.worldY + y, .081)
    close(z, 0)
    close(hip + knee + ankle, 0)
    close(s.worldX, 0)
    close(body.root[1] % 360, landingYaw)
    for (const leg of body.legs) {
      close(leg.spread, 0)
      close(leg.hip + leg.knee + leg.ankle, 0)
    }
  }
  assert.ok(give > .01 && give < .025)
  close(footPlant(END).height, .92)
})

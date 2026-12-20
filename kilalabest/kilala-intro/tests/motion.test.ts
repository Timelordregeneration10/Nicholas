import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import {
  CARD_START, OPENING_END, PRINT_END, SPRITE_LAST, STORY_LENGTH, TITLE_AT,
  blinkFrame, damp, framing, isStacked, opening, portraitPose, projectReveal, transition,
} from '../src/motion'

function close(actual: number, expected: number) {
  assert.ok(Math.abs(actual - expected) < 1e-8, actual + ' should be close to ' + expected)
}

test('the ink arrives before the portrait and is fully erased after the title', () => {
  assert.equal(opening(-1).sprite, 0)
  assert.ok(opening(0).ink < 0)
  const printed = opening(2.9)
  close(printed.ink, 1)
  assert.equal(printed.turn, 0)
  close(opening(4.4).turn, 0.5)
  close(opening(4.4).drop, 0.5)
  assert.equal(opening(TITLE_AT).light, 0)
  assert.ok(opening(TITLE_AT).erase < 1)
  assert.equal(opening(PRINT_END).erase, 1)
  assert.deepEqual(opening(OPENING_END), opening(PRINT_END))
  assert.equal(opening(OPENING_END).sprite, SPRITE_LAST)
})

test('the portrait tilts into the light, then docks while the poster turns forward', () => {
  const center = { x: 0, y: 0 }
  const intro = opening(OPENING_END)
  const initial = portraitPose(intro, transition(0), center)
  close(initial.modelScale, 1)
  close(initial.maskAngle, 0)
  const half = transition(0.5)
  close(half.angle, -Math.PI / 6)
  close(half.glow, 1)
  close(half.dock, 0)
  assert.equal(half.heroText, 0)
  const end = transition(1)
  const card = portraitPose(intro, end, center)
  close(card.modelScale, 1)
  close(card.maskAngle, 0)
  close(end.posterAngle, 0)
  close(end.glow, 0)
  close(end.dock, 1)
  assert.deepEqual(transition(STORY_LENGTH), end)
  assert.equal(projectReveal(CARD_START, CARD_START), 0)
  close(projectReveal(1, 0.8), 0.875)
  close(projectReveal(STORY_LENGTH, 0.8), 1)
})

test('pointer parallax never exposes the aperture edge on the landing screen', () => {
  const pointer = { x: -1, y: 1 }
  const first = portraitPose(opening(OPENING_END), transition(0), pointer)
  close(first.yaw, -Math.PI / 18)
  close(first.maskYaw, 0)
  close(first.maskPitch, 0)
  const second = portraitPose(opening(OPENING_END), transition(1), pointer)
  close(second.maskPitch, 0.25)
  close(second.maskYaw, -0.25)
})

test('damping is refresh-rate independent and settles after a reversal', () => {
  function advance(fps: number) {
    let position = 0
    for (let step = 0; step < fps; step++) {
      position = damp(position, 1, 6.8, 1 / fps)
    }
    return position
  }
  close(advance(30), advance(120))
  let position = advance(60)
  for (let step = 0; step < 150; step++) {
    const next = damp(position, 0, 6.8, 1 / 60)
    assert.ok(next >= 0 && next <= position)
    position = next
  }
  assert.equal(position, 0)
})

test('the camera switches with the CSS portrait orientation query', () => {
  assert.ok(isStacked(390, 844))
  assert.ok(isStacked(768, 1024))
  assert.ok(isStacked(1024, 1366))
  assert.ok(isStacked(640, 640))
  assert.ok(!isStacked(844, 390))
  assert.ok(!isStacked(1462, 839))
})

test('the eye atlas has a complete blink, a double blink and an invisible loop', () => {
  assert.equal(blinkFrame(0), 0)
  assert.equal(blinkFrame(2.68), 8)
  assert.equal(blinkFrame(2.82), 0)
  assert.equal(blinkFrame(6.60), 8)
  assert.equal(blinkFrame(6.77), 0)
  assert.equal(blinkFrame(7), 8)
  for (let n = 0; n < 1300; n++) {
    const frame = blinkFrame(n / 100)
    assert.ok(Number.isInteger(frame) && frame >= 0 && frame < 9)
  }
  assert.equal(blinkFrame(12.99), blinkFrame(13))
  assert.equal(blinkFrame(15.68), 8)
})

test('the projected width of the portrait follows the actual card at every aspect', () => {
  for (const [width, height, card] of [
    [1462, 839, 307], [390, 844, 166], [768, 1024, 328], [844, 390, 177], [2560, 1080, 537],
  ]) {
    const aperture = Math.max(1.2 * width, 1.1 * height)
    for (const pointer of [{ x: 0, y: 0 }, { x: 1, y: -1 }]) {
      const start = framing(width, height, aperture, card, 0, pointer)
      const end = framing(width, height, card, card, 1, pointer)
      assert.ok(start.span < end.span)
      close(end.span * card / height, .614)
      close(end.x, -.009)
      close(end.y, -.052)
      // Include both the flyaway above the crown and the bottom of the grip.
      const half = end.span * card / height / 2
      assert.ok(end.y + half > .23)
      assert.ok(end.y - half < -.33)
    }
  }
})

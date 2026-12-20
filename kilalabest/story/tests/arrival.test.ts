import assert from 'node:assert/strict'
import test from 'node:test'
import { compose } from '../../gardenGoddess/src/story'
import { crossThreshold, threshold } from '../../kilala-fall/src/arrival'
import { gesture } from '../../kilala-fall/src/choreography'
import { medallion, shot } from '../../kilala-fall/src/shot'
import { END, LAND } from '../../kilala-fall/src/timeline'
import { liftStart, masonry, socketAt, stonePose } from '../../showreel/src/lake/stones'
import { keyPose } from '../key-path'
import { lock, releaseProgress, sample, stops, waterCamera } from '../timeline'

const aspects = [390 / 844, 1, 4 / 3, 16 / 9, 21 / 9]

function close(a: number, b: number) {
  assert.ok(Math.abs(a - b) < 1e-8, a + ' ≠ ' + b)
}

test('Kilala catches the flask in mid-air, then looks back before turning away', () => {
  const midair = shot(sample(8.14).fall, 1.6)
  assert.ok(midair.t < LAND && midair.lift > 0)
  assert.equal(gesture(midair).catchLight, 1)
  assert.equal(gesture(shot(LAND, 1.6)).elbows[0], -67)
  const s = shot(sample(9.83).fall, 1.6)
  const forward = gesture(s)
  crossThreshold(s, sample(9.83).follow, 0, false)
  const glance = gesture(s)
  assert.ok(glance.head[1] - forward.head[1] > 45)
  const turned = shot(END, 1.6)
  crossThreshold(turned, 1, 0, false)
  assert.ok(gesture(turned).root[1] < glance.root[1] - 30)
})

test('lens and camera coordinates coincide at the garden threshold', () => {
  for (const aspect of aspects) {
    for (const reduced of [false, true]) {
      const motion = { progress: 0, time: 3.14, panX: -.68, panY: .72, speed: 0, reduced }
      const { path } = compose(motion, aspect)
      const s = shot(END, aspect, 0, motion.panX, motion.panY)
      crossThreshold(s, 1, motion.time, reduced)
      close(s.focal, path.focal)
      close(s.axisX, path.yaw)
      close(.5 - s.axisY, path.horizon)
      close(s.eye, path.eye)
      close(s.shift, path.shift)
      close(s.distance - medallion + threshold, -path.distance)
    }
  }
})

test('the crystal touches the same point as the ripples, including in portrait framing', () => {
  for (const aspect of aspects) {
    for (const panX of [-1, 0, 1]) {
      const motion = { progress: 1, time: 3.14, panX, panY: .87, speed: 0, reduced: false }
      const { lake } = compose(motion, aspect)
      const camera = waterCamera(lake.horizon, lake.eye, sample(stops.dive).dive)
      const key = keyPose(stops.dive, aspect, motion.time, panX, motion.panY)
      close(key.u, .5 - lake.x * lake.size / aspect)
      close(key.v, camera.horizon + camera.eye * lake.size)
      close(key.u, key.waterX)
      close(key.v, key.waterY)
    }
  }
})

test('the gem fully seats and charges the stonework before the first block rises', () => {
  close(releaseProgress(lock.seat), socketAt)
  close(releaseProgress(lock.lift), liftStart)
  for (const aspect of aspects) {
    const { cells } = masonry(aspect)
    for (const x of [lock.seat, lock.lift]) {
      const key = keyPose(x, aspect, 17, 1, -1)
      close(key.u, .5)
      close(key.v, .5)
      close(key.seated, 1)
      for (const cell of cells) {
        assert.equal(stonePose(cell, releaseProgress(x), false).phase, 0)
      }
    }
    assert.ok(stonePose(cells[0], releaseProgress(lock.lift + .02), false).z > 0)
  }
})

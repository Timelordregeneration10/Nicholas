import { strict as assert } from 'node:assert'
import test from 'node:test'
import { SandBed, revealFraction } from '../src/lake/sand'
import { liftStart, masonry, outline, stonePose, washEnd } from '../src/lake/stones'

function assertMass(bed: SandBed) {
  let total = bed.heights.reduce((sum, height) => sum + height, 0)
  for (let i = 0; i < bed.count; i++) {
    total += bed.grains[i].mass
  }
  assert.ok(Math.abs(total - bed.heights.length) < 0.003)
  assert.ok(bed.heights.every(height => height >= 0))
}

function sweep(aspect: number, steps: number) {
  const bed = new SandBed(aspect)
  for (let i = 0; i <= steps; i++) {
    bed.stroke({ x: 0.09 + 0.82 * i / steps, y: 0.5 })
  }
  bed.update(1 / 60)
  return bed
}

test('a sparse mouse swipe and dense pointer samples both uncover a continuous trench', () => {
  for (const n of [1, 32, 180]) {
    const bed = sweep(16 / 9, n)
    assertMass(bed)
    assert.ok(bed.cleared >= revealFraction)
    assert.ok(bed.count > 0)
    const offset = (bed.rows / 2) * bed.columns
    const line = bed.heights.slice(offset + Math.floor(bed.columns * 0.15), offset + Math.floor(bed.columns * 0.85))
    assert.ok(line.every(height => height < 0.26))
    assert.ok(bed.heights.some(height => height > 1.3))
    const before = bed.heights.slice()
    bed.update(1 / 60)
    assert.notDeepEqual(before, bed.heights)
    for (let i = 0; i < 90; i++) {
      bed.update(1 / 60)
    }
    assert.equal(bed.count, 0)
    assert.ok(bed.cleared >= revealFraction)
    assertMass(bed)
  }
})

test('edge strokes conserve sand through rotation, settling and a fresh replay', () => {
  const bed = new SandBed(390 / 844)
  const baseline = bed.field.slice()
  bed.stroke({ x: 0, y: 1 }, true)
  bed.stroke({ x: 1, y: 0 })
  bed.stroke({ x: 1, y: 1 })
  bed.release()
  bed.resize(844 / 390)
  bed.stroke({ x: 0.9, y: 0.1 }, true)
  bed.update(0.08)
  assertMass(bed)
  assert.notDeepEqual(bed.field, baseline)
  for (let i = 0; i < 80; i++) {
    bed.update(1 / 60)
  }
  assertMass(bed)
  bed.reset()
  assert.equal(bed.cleared, 0)
  assert.equal(bed.count, 0)
  assert.deepEqual(bed.field, baseline)
})

test('resting or moving between independent strokes cannot dig a line', () => {
  const bed = new SandBed(1)
  const version = bed.version
  for (let i = 0; i < 10; i++) {
    bed.stroke({ x: 0.12, y: 0.8 })
  }
  bed.release()
  bed.stroke({ x: 0.88, y: 0.2 })
  bed.update(1 / 60)
  assert.equal(bed.version, version)
  bed.stroke({ x: 0.88, y: 0.2 }, true)
  bed.update(1 / 60)
  assert.ok(bed.cleared > 0 && bed.cleared < revealFraction)
})

test('interlocking stone courses cover the corners of portrait and ultrawide screens', () => {
  for (const aspect of [0.45, 0.75, 1, 16 / 9, 21 / 9, 3.2]) {
    const { cells } = masonry(aspect)
    for (let i = -20; i <= 20; i++) {
      for (let j = -10; j <= 10; j++) {
        const x = i / 40 * aspect
        const y = j / 20
        const r = Math.hypot(x, y)
        const covered = cells.some(cell => {
          const circle = 2 * Math.PI
          const angle = (Math.atan2(y, x) - cell.from + 3 * circle) % circle
          return r >= cell.inner && r <= cell.outer && angle <= cell.to - cell.from
        })
        assert.ok(covered, `uncovered point ${x}, ${y} at aspect ${aspect}`)
      }
    }
  }
})

test('stone flight is seeded, reversible, starts centrally and ends with a clear sky', () => {
  const { cells } = masonry(1.6)
  assert.deepEqual(cells, masonry(1.6).cells)
  assert.equal(Math.min(...cells.map(cell => cell.start)), liftStart)
  assert.ok(liftStart > washEnd)
  const center = cells.find(cell => cell.x === 0 && cell.y === 0)!
  assert.equal(center.start, liftStart)
  for (const cell of cells) {
    assert.ok(outline(cell).every(p => Number.isFinite(p.x) && Number.isFinite(p.y)))
    assert.equal(stonePose(cell, 0, false).phase, 0)
    const middle = cell.start + cell.span / 2
    const moving = stonePose(cell, middle, false)
    assert.ok(moving.z > 0 && Math.abs(moving.rx) + Math.abs(moving.ry) > 0)
    assert.equal(stonePose(cell, 1, false).scale, 0)
    assert.deepEqual(stonePose(cell, middle, false), moving)
    const quiet = stonePose(cell, middle, true)
    assert.equal(quiet.x, cell.x)
    assert.equal(quiet.y, cell.y)
    assert.equal(quiet.z, 0)
    assert.ok(quiet.scale > 0 && quiet.scale < 1)
  }
})

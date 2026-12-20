import { Vector3 } from 'three'

// The three cyclic vector potentials share four waves per axis. Evaluate
// each cosine once and form the curl directly.
function current(out: Vector3, x: number, y: number, z: number) {
  const cosine = Math.cos
  const a = cosine(-0.48 * y + 5.4 * z)
  const b = cosine(2.56 * y + 5.4 * z)
  const c = cosine(4.16 * y + 2.4 * z)
  const d = cosine(-4.16 * y + 1.35 * z)
  const p1y = -0.48 * a + 2.56 * b + 4.16 * (c - d)
  const p1z =
    3 * cosine(1.8 * x + 3 * z) +
    4.5 * cosine(4.8 * x + 4.5 * z) +
    1.2 * cosine(-7 * x + 1.2 * z) +
    2.13 * cosine(-5 * x + 2.13 * z) +
    5.4 * (a + b) +
    2.4 * c +
    1.35 * d

  const e = cosine(-0.48 * z + 5.4 * x - 125.796)
  const f = cosine(2.56 * z + 5.4 * x + 17.692)
  const g = cosine(4.16 * z + 2.4 * x + 150.512)
  const h = cosine(-4.16 * z + 1.35 * x - 222.137)
  const p2z = -0.48 * e + 2.56 * f + 4.16 * (g - h)
  const p2x =
    3 * cosine(1.8 * y + 3 * x - 2.82) +
    4.5 * cosine(4.8 * y + 4.5 * x + 74.37) +
    1.2 * cosine(-7 * y + 1.2 * x - 256.72) +
    2.13 * cosine(-5 * y + 2.13 * x - 207.683) +
    5.4 * (e + f) +
    2.4 * g +
    1.35 * h

  const i = cosine(-0.48 * x + 5.4 * y - 707.916)
  const j = cosine(2.56 * x + 5.4 * y - 482.348)
  const k = cosine(4.16 * x + 2.4 * y + 9.872)
  const l = cosine(-4.16 * x + 1.35 * y - 476.747)
  const p3x = -0.48 * i + 2.56 * j + 4.16 * (k - l)
  const p3y =
    3 * cosine(1.8 * z + 3 * y - 194.58) +
    4.5 * cosine(4.8 * z + 4.5 * y - 83.13) +
    1.2 * cosine(-7 * z + 1.2 * y - 845.2) +
    2.13 * cosine(-5 * z + 2.13 * y - 762.185) +
    5.4 * (i + j) +
    2.4 * k +
    1.35 * l

  return out.set(p3y - p2z, p1z - p3x, p2x - p1y).normalize()
}

export const joints = 12
export const frequency = 60
export const decay = 0.005 * 1.73
const lifeStep = Math.fround(decay)
const follow = 0.2

export class Filament {
  // Both states are in the reference camera's world units, including depth.
  // Keeping one tick of lookahead lets a high refresh display interpolate
  // between exact simulation frames without adding a frame of input lag.
  position = new Float32Array(3 * joints)
  next = new Float32Array(3 * joints)
  velocity = new Vector3()
  color = new Vector3()
  life = 1

  spawn(x: number, y: number, z: number) {
    this.life = 1
    for (let n = 0; n < this.position.length; n += 3) {
      this.position[n] = x
      this.position[n + 1] = y
      this.position[n + 2] = z
    }
  }

  predict(time: number, flow: Vector3) {
    const p = this.position
    const q = this.next
    // The field is sampled *after* the velocity displacement, as in the
    // TubesInteraction GLSL block. The order matters at a tight bend.
    const t = time * 0.1
    const x = Math.fround(p[0] + this.velocity.x * 0.1)
    const y = Math.fround(p[1] + this.velocity.y * 0.1)
    const z = Math.fround(p[2] + this.velocity.z * 0.1)
    current(flow, x * 0.05 + t, y * 0.05 + t, z * 0.05 + t)
    q[0] = x + flow.x * 0.05
    q[1] = y + flow.y * 0.05
    q[2] = z + flow.z * 0.05

    // ProtonTubesMain reads the previous frame's entire texture. Updating in
    // place would propagate the head through all joints within the same tick.
    for (let n = 3; n < p.length; n += 3) {
      const dx = p[n - 3] - p[n]
      const dy = p[n - 2] - p[n + 1]
      const dz = p[n - 1] - p[n + 2]
      if (dx * dx + dy * dy + dz * dz > 1) {
        q[n] = p[0]
        q[n + 1] = p[1]
        q[n + 2] = p[2]
      } else {
        q[n] = p[n] + dx * follow
        q[n + 1] = p[n + 1] + dy * follow
        q[n + 2] = p[n + 2] + dz * follow
      }
    }
  }

  advance() {
    const old = this.position
    this.position = this.next
    this.next = old
    this.life = Math.fround(this.life - lifeStep)
  }
}

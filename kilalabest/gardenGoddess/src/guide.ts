import { mix, smooth, windowed, type Frame } from './story'

export function offering(s: Frame) {
  const { id, top, x, size, hello, gift } = s.actor
  const at = (x - .5) * s.aspect - .018 * s.panX
  const y = .5 - top - .009 * s.panY
  const breath = Math.sin(s.time * 1.76 + id) * s.ambient
  if (id === 0) {
    return [at + size * .15, y - size * (.203 - .022 * hello + .027 * gift - .008 * breath)]
  }
  if (id === 1) {
    return [at + size * .155, y - size * (.26 - .004 * breath)]
  }
  return [at + size * (-.18 + .011 * gift), y - size * (.181 - .016 * gift + .002 * breath)]
}

// The guiding butterfly leaves the palm, crosses the aperture just ahead
// of the camera, circles the lyre and finally dives towards the lake.
export function guide(s: Frame, x: number, y: number) {
  const { progress: p, aspect, time, actor } = s
  const depart = smooth(.151, .224, p)
  const phase = p * 54. + .37 * Math.sin(time * .66)
  const flight = Math.min(.27, aspect * .31)
  const dx = .84 * Math.sin(phase) + .16 * Math.cos(phase * 1.7)
  const dy = .122 * Math.sin(phase * 1.4) + .06 * Math.cos(phase * .8)
  const drift = .019 * Math.sin(time * 2.34)
  const circle = windowed(p, .259, .301, .351, .418)
  const u = mix(mix(x, dx * flight, depart), x + .115 * Math.cos(phase * 1.7), circle)
  const lift = .051 * smooth(.123, .148, p)
  const v = mix(mix(y + .015 + lift, dy, depart), y + .143 * Math.sin(phase), circle) + drift
  // The butterfly leads us under the arch, then alights on Flora's hand.
  const arrival = smooth(.085, .14, p)
  const leadX = flight * .51 * Math.sin(p * 56 + .28) + .012 * Math.cos(time * 1.7)
  const leadY = .06 + .11 * Math.sin(32 * p) + drift
  const size = .073 + .021 * Math.cos(phase) + .013 * actor.hello
  const dip = smooth(.669, .757, p)
  const goal = .5 - s.lake.horizon - s.lake.gap
  return [
    mix(mix(leadX, u, arrival), -s.lake.x * s.lake.size, dip),
    mix(mix(leadY, v, arrival), goal, dip) + .043 * Math.sin(dip * Math.PI),
    size * mix(.7, 1., s.wide) * (1 - .67 * dip),
    smooth(.025, .052, p) * (1 - smooth(.694, .753, p)),
  ]
}

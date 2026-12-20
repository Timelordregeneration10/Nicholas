import { lakeShot, mix, portraitLimit, smooth } from '../gardenGoddess/src/story'
import { track, windowed } from '../kilala-fall/src/timeline'
import { between, immersionAt, lock, stops, waterCamera } from './timeline'

const lead = track(
  [24.26, 0], [24.95, -.032], [25.42, .016], [25.82, -.012],
  [26.28, .128], [27, .37], [28.7, .356], [30, .381], [31, .345],
  [31.9, .183], [32.67, 0], [lock.seat, 0],
)
const depth = track(
  [24.26, .286], [24.85, .331], [25.17, .407], [25.53, .672],
  [25.86, .787], [26.26, .685], [26.57, .597], [27, .773],
  [28.5, .734], [29.85, .812], [31.14, .674], [32.2, .336],
  [32.8, .345], [lock.wash, .334], [lock.seat, .5],
)
const size = track(
  [24.26, .021], [24.85, .113], [25.17, .146], [25.53, .076],
  [25.86, .055], [26.43, .089], [27, .043], [30.86, .036],
  [32.8, .092], [lock.wash, .101], [lock.seat, .086], [lock.lift, .086], [34.12, .012],
)

export function keyPose(x: number, aspect: number, time: number, panX: number, panY: number, reduced = false) {
  const start = lakeShot({ progress: 1, speed: 0, time, reduced, panX, panY }, aspect)
  const depart = smooth(stops.rem + .18, 24.97, x)
  const portrait = aspect <= portraitLimit
  const horizon = start.horizon
  const shore = horizon + start.gap
  const moment = waterCamera(horizon, start.eye, immersionAt(stops.dive))
  const camera = waterCamera(horizon, start.eye, immersionAt(x))
  const contact = moment.horizon + moment.eye * start.size
  const aim = windowed(x, 25.16, stops.dive, stops.dive, 26.12)
  const centre = -start.x * start.size / aspect
  const heart = shore - start.size * (start.rise - .211)
  const hovering = smooth(24.55, 25.07, x) * (1 - smooth(lock.wash, lock.seat, x))
  const water = smooth(stops.dive, 25.89, x)
  // On a narrow screen the stock fills the width. Carry the loose gem
  // around its upper tip before bringing it back in over the sand.
  const bypass = windowed(x, 30.93, 31.53, 31.92, 32.43)
  const clearance = bypass * (1 - smooth(.62, 1.3, aspect))
  const lateral = mix(lead(x), .349, clearance) + hovering * Math.sin(time * .91 + x * 4) * .007
  const drift = smooth(26.4, 27, x) * (1 - smooth(30.7, 31.67, x))
  const edge = .19 + between(x, 27, 31.55) * .56
  const offset = (contact - depth(stops.dive)) * aim
  const y = mix(depth(x), edge, portrait ? 0 : drift) + offset - .119 * clearance
    + hovering * Math.sin(time * 1.54 + x * 2.57) * .009 * (1 - aim)
  const seated = smooth(lock.wash, lock.seat, x)
  const shine = Math.sin(Math.PI * between(x, lock.seat - .05, lock.lift))
  const turn = mix(.06, Math.PI * 2, smooth(24.39, 25.14, x))
    + Math.PI * 2 * smooth(25.3, 26.67, x) + .48 * hovering * Math.sin(time + 2.3 * x)
  return {
    u: .5 + mix(centre, lateral + (portrait ? 0 : drift * .038), depart * (1 - aim)),
    waterX: .5 + centre,
    waterY: camera.horizon + camera.eye * start.size,
    v: mix(heart, y, depart),
    radius: size(x) * Math.min(1, aspect * 1.62),
    tilt: (1 - seated) * (.12 * Math.sin(4 * x) + .07 * hovering * Math.cos(time)),
    turn, water, seated, shine,
  }
}

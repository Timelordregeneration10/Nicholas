import { LAND, ORRERY, THRESHOLD, mix, portraitLimit, smooth, titles, track, windowed } from './timeline'

// Focal lengths are in screen heights. Depth, garden tiles and rig use metres.
const lens = track(
  [0, 1.31], [2.35, 1.47], [4.6, .93], [6.38, 1.24], [8, .79],
  [10.55, 1.15], [12.4, .85], [14.3, 1.04], [15.78, .75],
  [17.6, 1.03], [19, .88], [20.87, 1.27], [22.8, .99], [26.7, 1.26],
)
const depth = track(
  [0, 2.44], [.95, 2.21], [2.35, 1.52], [2.9, 1.67], [4.55, 3.21],
  [5.67, 3.73], [6.88, 2.48], [7.53, 2.85], [8.75, 5.12],
  [10.52, 2.83], [11.6, 2.25], [12.67, 4.57], [14.28, 2.56],
  [15.86, 4.87], [16.72, 3.5], [17.6, 2.24], [18.84, 3.94],
  [19.95, 3.43], [21.11, 2.65], [22.51, 2.84], [23.48, 2.79],
  [24.8, 2.76], [26.77, 1.64], [28, 1.62],
)
// The pivot sits between the hips. For the opening close-up, the camera
// follows the head instead of enlarging the feet at the bottom of the frame.
const lateral = track(
  [0, .218], [.85, .196], [2.33, .13], [3.7, -.028], [5.1, .05],
  [6.75, -.094], [8.47, 0], [10.1, .129], [11.8, -.109], [13.22, -.02],
  [14.23, .087], [15.9, 0], [17.68, -.108], [19.38, .055], [21.3, -.06], [LAND, 0],
)
const vertical = track(
  [0, .002], [1.08, -.064], [2.28, -.372], [2.74, -.29],
  [3.94, .071], [5.44, -.012], [6.97, -.1], [8.34, 0], [10.1, -.037],
  [11.62, .047], [13.24, .021], [14.29, -.071], [15.63, .04], [17.7, -.055],
  [19.3, .018], [20.98, -.065], [22.2, .085], [LAND, 0],
)
const travel = track(
  [0, 0], [2.2, .7], [4.4, 5], [6.1, 12], [7.6, 20], [9.9, 38],
  [11.6, 58], [13.7, 77], [15.97, 116], [17.54, 132],
  [19.36, 150], [THRESHOLD, 158], [22.43, 165], [LAND, 166.6],
)
const cameraLift = track(
  [19.52, 3.2], [20.92, 2.11], [21.55, 1.13], [21.95, .53],
  [22.4, .175], [22.73, .055], [23.18, .021], [24.73, .095], [26.8, .33],
)
const offset = track([21, .11], [22.8, -.085], [23.64, .04], [26.96, .393])
const horizon = track(
  [18.7, 0], [20.55, -.075], [21.45, -.136], [21.94, -.07],
  [22.4, -.021], [23.16, .012], [26.81, -.018],
)

export const medallion = 2.89 * .82

// The leg lengths include the small forward knee offset of the bind pose.
// Solve the two-link chain so both soles stay fixed throughout compression.
const compress = track([22.73, 0], [LAND, .065], [23.42, .36], [23.95, .19], [24.78, 0])
export function footPlant(t: number) {
  const knee = compress(t)
  const y = .457 + .382 * Math.cos(knee) - .007 * Math.sin(knee)
  const z = .007 * (1 - Math.cos(knee)) - .382 * Math.sin(knee)
  const hip = Math.atan2(z, y)
  return { knee, hip, ankle: -hip - knee, height: .081 + Math.hypot(y, z) }
}

export function shot(t: number, aspect: number, clock = t, panX = 0, panY = 0) {
  const wide = aspect > portraitLimit ? 1 : 0
  const { intro, end } = titles(t)
  const quiet = 1 - smooth(1.1, 3.63, t)
  const rush = windowed(t, 2.45, 4.7, 19.7, 22.9)
  const tunnel = windowed(t, ORRERY - 1.13, ORRERY + .42, 16.36, 17.52)
  const gate = smooth(17.78, 19.2, t)
  const ground = smooth(20.67, 22.76, t)
  const plant = footPlant(t)
  // The updraft brakes her *before* contact. With uniform deceleration
  // height varies quadratically in the remaining time, ending at rest.
  const updraft = windowed(t, 20.82, 22.04, 22.67, 24.87)
  const landing = smooth(20.93, 21.68, t)
  const lift = .72 * Math.max(0, LAND - Math.max(t, THRESHOLD)) ** 2
  const near = windowed(t, .75, 2.26, 2.9, 4.07)
  const reach = near * (1 - smooth(.44, 1.02, aspect))
  const catchLight = smooth(24.11, 26.22, t)
  const portraitScale = Math.min(.65 + .31 * rush, .93 * aspect + .01 + rush * .125)
  const closer = mix(.35 * aspect + .56, Math.min(.62, aspect * 1.08), catchLight)
  const compact = mix(portraitScale, Math.min(1, closer), Math.max(ground, near))
  // The opening reach and the final butterfly share the left edge of the
  // safe area. Reserve the width of the title on short landscape tablets.
  const bookends = Math.max(1 - smooth(.45, 1.72, t), catchLight)
  const fit = wide ? mix(1, Math.min(1, aspect / 1.6), bookends) : compact
  const focal = lens(t) * fit * (1 - .15 * reach)
  const still = smooth(21.4, LAND, t) * (1 - smooth(26, 27.3, t))
  const float = .025 * Math.sin(clock * 1.12) * rush
  const distance = depth(t) + .015 * Math.sin(clock * .81) * still + float
  const axisX = -.016 * panX - .031 * Math.sin(t * .97) * rush
  const axisY = horizon(t) - .013 * panY
  const eye = cameraLift(t) + .94 + panY * .026 + .033 * (1 - wide) * catchLight
  const drift = .012 * Math.sin(clock * .87) * still
  const shift = -.05 * panX - mix(.155 * catchLight, offset(t), wide) + drift
  const x = (lateral(t) * mix(.32 + 1.58 * near, 1, wide) - .012 * panX) * aspect
  const sway = .014 * Math.sin(clock * 1.48) * quiet + .016 * Math.sin(clock * 1.85) * rush
  const y = vertical(t) + sway - .105 * (1 - wide) * quiet * (1 - near) + .012 * panY
  const worldX = mix(shift + (x - axisX) * distance / focal + .061 * reach, 0, ground)
  const worldY = mix(eye + (y - axisY) * distance / focal + .201 * reach, plant.height + lift, landing)
  return {
    t, clock, aspect, panX, panY, wide, intro, end, rush, tunnel, gate, ground, near, reach,
    focal, distance, axisX, axisY, shift, eye, worldX, worldY, plant, follow: 0,
    travel: travel(t), gateDepth: travel(THRESHOLD) - travel(t),
    aperture: smooth(3.3, 4.85, t), lift, updraft,
  }
}

export type Shot = ReturnType<typeof shot>

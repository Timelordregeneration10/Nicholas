import { LAND, mix, smooth, track, windowed } from './timeline'
import type { Shot } from './shot'

export const degrees = Math.PI / 180
export const landingYaw = -27
type Triplet = [number, number, number]
type PoseKey = [number, ...Triplet]

// Animate in the anatomical axes of the bind pose. Angles stay unwrapped
// through a roll, even when scrubbing backwards across a full revolution.
function rotation(...keys: PoseKey[]) {
  const axis = (i: number) => track(...keys.map(([t, ...angles]): [number, number] => [t, angles[i]]))
  const x = axis(0)
  const y = axis(1)
  const z = axis(2)
  return (t: number): Triplet => [x(t), y(t), z(t)]
}

const attitude = rotation(
  [0, 7, -62, 42], [1.12, 9, -47, 34], [2.26, -6, -24, 13],
  [2.91, -11, -24, 9], [3.96, 10, -104, 59], [4.75, 25, -163, 114],
  [5.76, 8, -248, 197], [6.8, -9, -335, 309], [7.58, 7, -384, 375],
  [8.7, 22, -460, 499], [9.29, 33, -556, 550], [10.45, 23, -678, 645],
  [11.6, 3, -748, 744], [12.55, -17, -888, 801], [13.13, -26, -962, 811],
  [14.39, 8, -1050, 690], [15.7, 26, -1199, 589], [16.41, 49, -1286, 630],
  [17.57, 31, -1405, 739], [18.8, 6, -1505, 828], [19.77, -8, -1653, 926],
  [20.85, 17, -1813, 1061], [21.61, 8, -1825, 1089],
  [22.45, 2, -1800, 1081], [22.87, 0, -1800, 1080],
)
const bend = track(
  [0, 11], [2.17, 5], [2.77, -6], [4.1, -14], [5.6, 15], [6.74, 21],
  [7.4, -4], [8.58, 16], [9.69, 23], [11.33, -7], [12.54, 8],
  [13.31, 18], [14.4, 3], [15.83, 21], [17.75, 8], [18.8, -8],
  [19.95, 7], [20.9, 14], [21.71, -9], [22.67, -3],
  [LAND, 1], [23.48, 6], [24.58, 0], [26.3, 6],
)
const twist = track(
  [0, 14], [1.96, -4], [3.1, -22], [4.45, 9], [5.53, -12], [7.19, 8],
  [9.3, -18], [10.9, 9], [12.3, -13], [14.74, -15], [16.21, 11],
  [17.8, -17], [19.04, -24], [20.56, -8], [21.47, 12], [22.56, -12], [23.29, -5],
  [24, 16], [25.78, -24], [28, -18],
)
const gaze = rotation(
  [0, -3, 28, -22], [1.4, -6, 23, -17], [2.34, 1, 10, -9],
  [2.95, 16, -17, 2], [4.3, -10, -14, 12], [5.8, 3, -23, 1],
  [6.92, -15, -4, 13], [7.78, -12, 25, -4], [9.19, -3, -12, -6],
  [10.52, -18, -25, 8], [11.63, 1, 13, -8], [13.34, -8, -20, -12],
  [14.4, -15, -10, 1], [15.8, 7, 14, 10], [17.63, -26, -9, -6],
  [19.4, 6, -21, 4], [20.6, -21, -8, 9], [21.82, 6, 16, -5],
  [22.49, -8, 3, -6], [23.47, 6, -6, -2], [24.47, -11, -36, -6],
  [25.82, 6, -9, 7], [26.53, 4, 0, 8], [27.6, -6, 17, -7],
)

// One arm reaches after the butterfly. The other counters the angular
// momentum. Let the breeze carry both arms a little past touchdown.
const right = rotation(
  [0, -13, -22, -119], [1.2, -22, -9, -101], [2.37, -56, -17, -72],
  [2.87, -52, -13, -52], [4.02, -15, -27, -147], [5.35, 18, 9, -94],
  [6.31, -15, -23, -48], [7.26, -17, -17, -128], [8.73, 24, -5, -66],
  [9.43, -17, 0, -38], [10.93, 4, 14, -104], [11.95, -29, -40, -131],
  [12.96, -41, -18, -52], [14.22, -40, -19, -94], [15.45, 17, -19, -132],
  [16.2, -8, -6, -54], [17.49, -40, -12, -98], [18.72, 18, -7, -127],
  [19.9, 18, -25, -59], [20.7, -4, -17, -99], [21.27, -9, 5, -104],
  [22.18, -5, -21, -44], [22.74, -10, -25, -51], [23.44, -2, -8, -30],
  [24.47, 1, -4, -5],
  [25.5, -28, -29, -17], [26.37, -38, -29, -26], [28, -31, -28, -25],
)
const left = rotation(
  [0, 16, 19, 22], [1.4, 21, 11, 31], [2.46, 13, 16, 25],
  [3.38, 28, 28, 104], [4.93, 19, 3, 137], [5.83, -17, 19, 74],
  [6.7, -38, 35, 34], [7.67, 14, -9, 65], [8.73, 21, 18, 113],
  [9.44, -13, 30, 45], [10.43, -36, 13, 121], [11.7, 8, 14, 55],
  [12.62, 28, 8, 107], [13.55, -11, 7, 84], [14.46, 28, 6, 51],
  [15.42, -8, 13, 71], [16.64, -14, 32, 42], [17.67, 3, 14, 93],
  [19.34, 28, 33, 146], [20.74, 14, -9, 75], [21.52, -5, 18, 99],
  [22.34, 4, 9, 61], [22.81, 8, 12, 64], [23.54, 13, 7, 41], [24.76, 12, 0, 7],
  [26.34, 17, 14, 12], [28, 10, 18, 6],
)
const elbowR = track(
  [0, -47], [2.39, -35], [3.31, -47], [4.3, -12], [6.31, -87],
  [7.57, -16], [9.47, -91], [10.88, -14], [13.05, -48], [14.5, -15],
  [16.18, -63], [17.9, -17], [20, -28], [21.4, -9], [22.64, -36], [23.42, -26],
  [24.38, -14], [25.75, -73], [26.65, -66], [28, -72],
)
const elbowL = track(
  [0, -32], [2.32, -64], [4.03, -18], [6.64, -73], [8.72, -10], [9.46, -88],
  [10.54, -6], [12.35, -24], [14.22, -35], [15.76, -56], [17.65, -16],
  [19.3, -6], [20.63, -42], [21.7, -16], [23.25, -21], [24.82, -18], [28, -10],
)

// Thigh flexion, knee flexion, lateral opening. Leg motion is offset by
// roughly half a beat between sides to avoid a rigid mirrored silhouette.
const legR = rotation(
  [0, 9, 68, -7], [2.52, -14, 64, -8], [3.75, 14, 46, -14],
  [5.1, -17, 20, -4], [6.5, -57, 88, -9], [7.5, -6, 52, -13],
  [8.38, 5, 33, -6], [9.42, -46, 82, -10], [10.53, -8, 27, -12],
  [11.7, -37, 66, -9], [13.49, -15, 34, -3], [14.3, -57, 81, -14],
  [15.82, -8, 54, -5], [17.5, -15, 65, -10], [18.64, -41, 80, -12],
  [20.63, -55, 76, -7], [21.67, -15, 21, -8], [22.69, 0, 0, 0],
)
const legL = rotation(
  [0, -62, 93, 6], [2.54, -31, 53, 4], [4.42, -31, 80, 8],
  [5.92, 4, 30, 13], [7.23, -28, 52, 4], [8.76, -45, 86, 7],
  [9.7, -18, 68, 12], [10.89, -55, 81, 5], [11.8, 11, 49, 12],
  [12.76, -36, 68, 9], [14.22, -1, 22, 14], [15.58, -56, 89, 7],
  [17.46, 6, 36, 8], [18.72, 5, 24, 13], [19.61, -34, 62, 4],
  [20.84, 2, 40, 13], [21.78, -27, 59, 7], [22.49, -13, 34, 1.5],
  [22.8, -3, 7, 0], [22.94, 0, 0, 0],
)

export function gesture(s: Shot) {
  const { t, clock, panX, panY, plant, reach } = s
  const hold = 1 - smooth(.63, 2, t)
  const catchLight = smooth(19.65, 21.33, t)
  const after = smooth(24, 25, t)
  const wave = Math.sin(clock * 1.82)
  const breeze = .64 * Math.sin(clock * 2.19) + .36 * Math.sin(clock * 3.68 + .7)
  const grounded = smooth(21.6, LAND, t) * (1 - smooth(.12, .61, s.follow))
  const attend = smooth(23.62, 24.45, t) * grounded
  const watch = .5 - .5 * Math.cos(clock * .96)
  const wind = mix(.28 + .48 * s.updraft + grounded * (.14 + .11 * breeze), 1, s.rush)
  // Finish banking before contact. From this point only the upper body
  // turns back towards the butterfly, so the feet never skate on the path.
  const turn = landingYaw * smooth(21.2, 22.89, t)
  const pivot = smooth(.09, .61, s.follow)
  const glance = windowed(s.follow, .12, .32, .4, .68)
  const yaw = mix(twist(t) - turn * smooth(23.33, 25.49, t), 0, pivot) + 17 * glance
    + 2.2 * grounded * Math.sin(clock * 1.03)
  const root = attitude(t)
  root[2] += hold * wave * 1.05 + s.rush * 2.4 * breeze
  root[0] += s.rush * 1.4 * Math.sin(clock * 1.31)
  root[1] += turn + (2 * wave + panX * 4) * hold + 11 * reach
  root[1] -= 146 * pivot
  const head = gaze(t)
  head[0] += wave * 1.05 - panY * (after + hold) * 4
  head[1] -= .48 * turn * (1 - smooth(23.28, 25.35, t))
  head[1] -= 9 * reach
  head[1] += (after + hold) * (4 * panX + Math.sin(clock * .95) * 2)
  head[1] += 56 * glance - 16 * smooth(.41, .63, s.follow)
  // Shift attention from the butterfly to the bottle every few breaths.
  // Motion stays above the waist once the soles reach the medallion.
  head[0] += 6.2 * watch * attend - 6 * glance
  head[1] += (4.4 * watch - 1.4) * attend
  head[2] += grounded * 2.1 * Math.sin(clock * 1.22 + .4)
  const chest = bend(t) + wave * (.88 + .55 * grounded)
  const roll = 3.4 * Math.sin(clock * 1.61) * wind
  const toes = (1 - smooth(22.28, 22.84, t)) * 19
  const animateLeg = ([hip, knee, spread]: Triplet) => ({
    hip: hip + plant.hip / degrees, knee: knee + plant.knee / degrees,
    ankle: toes + plant.ankle / degrees, spread,
  })
  const arms = [right(t), left(t)]
  // On a tall screen the reach comes towards the lens, keeping both
  // the butterfly and the hand in view through the first close-up.
  arms[0][0] -= 19 * reach
  arms[0][1] += 39 * reach
  arms[0][2] += 36 * reach
  const elbows = [elbowR(t), elbowL(t)]
  // Bring the forearm under the falling flask, then keep the palm level
  // through knee compression. The other arm counterbalances the turn.
  const guard = catchLight * (1 - smooth(24.04, 26.1, t))
  arms[0][0] = mix(arms[0][0], -22, guard)
  arms[0][1] = mix(arms[0][1], -26, guard)
  arms[0][2] = mix(arms[0][2], -37, guard)
  elbows[0] = mix(elbows[0], -67, guard)
  arms[0][2] += 1.35 * grounded * Math.sin(clock * 1.43 + 1.1)
  arms[1][0] += 2.9 * breeze * (s.rush + grounded)
  arms[1][2] += 19 * Math.sin(s.follow * Math.PI) + 2.3 * grounded * Math.sin(clock * 1.14)
  elbows[1] -= 2.3 * grounded * Math.sin(clock * 1.61 + .9)
  const relax = smooth(LAND, 25.8, t)
  const legs = [animateLeg(legR(t)), animateLeg(legL(t))]
  const flex = windowed(t, 2.32, 2.85, 3.25, 4.1) + windowed(t, 8.8, 9.32, 9.63, 10.28)
  const close = Math.abs((clock + .95) % 4.87 - 2.58)
  const blink = Math.max(1 - smooth(.025, .127, close), windowed(t, 22.19, 22.52, 23.39, 23.82))
  const face = {
    blink,
    lookX: -.45 * hold + .44 * panX * (hold + after)
      - .59 * windowed(t, 24, 25.4, 26.22, 27.09) + .65 * glance,
    lookY: .24 * catchLight * (1 - smooth(26.1, 26.6, t)) + .45 * windowed(t, 2.46, 2.95, 3.2, 3.6)
      + .28 * attend * (watch - .5),
    surprise: windowed(t, 1.89, 2.69, 4.65, 6.66) + windowed(t, 17.04, 17.72, 19.9, 21.5),
    smile: mix(.27, 1, smooth(25.73, 27.34, t)) + .28 * windowed(t, 21.69, 22.57, 23.24, 24.35),
  }
  return { root, chest, yaw, roll, head, arms, elbows, legs, face, wind, wave, flex, catchLight, relax }
}

import { clamp, curve, ease, mix } from '../math'
import { SOURCE_END, WHITE_FRAME } from '../story'

// Pixel space of the 1280 × 720 active picture, excluding the recording's side bars.
// Sword tip x/y, visible storm, shock front radius, white core length, shutter smear.
const frames = [
  [645, 485, .055, 0, 51, .27],
  [645, 485, .055, 0, 51, .27],
  [649, 480, .09, 0, 166, .19],
  [650, 488, .22, 0, 217, .12],
  [652, 491, .29, 183, 245, .045],
  [654, 482, .47, 213, 271, .058],
  [655, 483, .52, 268, 304, .046],
  [655, 485, .56, 340, 368, .035],
  [656, 488, .62, 392, 602, .025],
  [657, 489, .74, 410, 700, .024],
  [658, 492, .81, 506, 814, .019],
  [658, 494, .87, 584, 858, .016],
  [658, 494, .88, 613, 876, .014],
  [658, 494, .94, 645, 900, .012],
  [660, 495, .95, 681, 910, .013],
  [661, 495, .96, 704, 910, .012],
  [661, 495, .96, 704, 910, .012],
  [662, 496, .98, 730, 944, .009],
  [662, 497, 1, 743, 950, .008],
  [662, 498, 1, 761, 965, .007],
  [662, 499, 1, 782, 995, .006],
  [662, 500, 1, 785, 995, .006],
  [662, 500, 1, 800, 1000, .006],
  [663, 502, 1, 806, 1000, .007],
  [663, 503, .98, 822, 1024, .007],
  [664, 503, .98, 840, 1024, .007],
  [665, 503, .88, 870, 307, .018],
  [665, 504, .65, 890, 560, .031],
  [665, 505, .53, 910, 43, .049],
  [665, 505, .4, 920, 72, .091],
  [667, 507, .24, 937, 159, .22],
  [668, 508, 0, 0, 142, .38],
  [668, 510, 0, 0, 136, .41],
  [591, 335, 0, 0, 208, .32],
  [656, 478, 0, 0, 455, .24],
  [661, 496, 0, 0, 548, .22],
  [665, 520, 0, 0, 690, .20],
  [670, 534, 0, 0, 750, .16],
  [675, 542, 0, 0, 800, .05],
  [678, 554, 0, 0, 800, .018],
  [683, 570, 0, 0, 800, .014],
  [689, 584, 0, 0, 800, .009],
  [694, 602, 0, 0, 800, .006],
  [698, 618, 0, 0, 800, .005],
  [704, 637, 0, 0, 800, .004],
  [704, 637, 0, 0, 800, .004],
  [710, 660, 0, 0, 800, .008],
] as const

export const STAGE_HEIGHT = 720
export const SOURCE_COUNT = frames.length

// Three held exposures in the footage. Freeze secondary motion as well as the
// hand, then rejoin the next measured pose without jumping any particles.
function exposure(sample: number) {
  for (const start of [0, 15, 44]) {
    if (sample >= start && sample < start + 2) {
      return start + Math.max(0, sample - start - 1) * 2
    }
  }
  return sample
}

export function scoreAt(sourceFrame: number, aspect: number) {
  const frame = exposure(sourceFrame)
  const f = clamp(sourceFrame, 0, SOURCE_END)
  const sample = (field: 0 | 1 | 2 | 3 | 4 | 5) => {
    const i = Math.floor(f)
    return mix(frames[i][field], frames[Math.ceil(f)][field], f - i)
  }
  const prelude = 1 - ease(-11, 0, frame)
  const ending = ease(SOURCE_END, WHITE_FRAME, frame)
  const white = ease(50.5, WHITE_FRAME, frame)
  const width = STAGE_HEIGHT * aspect
  const move = ease(-18, -7, frame)
  const portrait = 1 - ease(0.48, 1.43, aspect)
  const x = mix(sample(0) - 640, -44 + move * 14, prelude) * (1 - portrait * 0.66)
  const y = mix(360 - sample(1), 122 - move * 31, prelude) + portrait * 30
  const zoom = curve(frame, [[-18, 1.89], [-12, 1.68], [-6, 1.28], [0, 1.1],
    [5, 1], [26, 0.96], [31, 1.13], [37, 1.38], [42, 1.7], [46, 1.84], [58, 1]])
  const radius = mix(sample(3), 182 + move * 70, prelude)
  const sky = mix(sample(2), 0.83, prelude)
  const tip = mix(sample(4), 180, prelude)
  const blur = mix(sample(5), 0.015, prelude) + ending * 0.14
  return { frame, x, y, width, prelude, portrait, zoom, radius, sky, tip, blur, ending, white }
}

export type Score = ReturnType<typeof scoreAt>

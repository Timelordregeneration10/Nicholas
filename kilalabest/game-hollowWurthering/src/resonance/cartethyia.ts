import { canvasMap, gradient, line, path, plane, surface } from '../graphics'
import type { Brush } from '../graphics'
import { curve, ease } from '../math'
import type { Score } from './score'

const NIGHT = '#141944'
const PEARL = '#fff9e7'
const GOLD = '#eac998'

/** A tapered lock with two cubic boundaries and a finer light-catching edge. */
function silk(
  ctx: Brush,
  origin: [number, number],
  controls: [number, number, number, number],
  end: [number, number],
  width: number,
  color: string | CanvasGradient,
  shine: string,
) {
  const [x, y] = origin
  const [ax, ay, bx, by] = controls
  const [tx, ty] = end
  const edge = `M${x} ${y} C${ax} ${ay} ${bx} ${by} ${tx} ${ty}`
  const dx = ty - y
  const dy = x - tx
  const scale = width / Math.max(1, Math.hypot(dx, dy))
  const u = dx * scale
  const v = dy * scale
  const shape = edge + ` C${bx + u} ${by + v} ${ax + u * 1.6} ${ay + v * 1.6} ${x + u * 0.5} ${y + v * 0.5}Z`
  path(ctx, shape, color, '#22367a', 0.35)
  if (shine) {
    line(ctx, edge, shine, Math.min(1.4, width * 0.18))
  }
}

function skirt(ctx: Brush, score: Score, gust: number) {
  const { frame: f, prelude } = score
  const sapphire = gradient(ctx, 56, 131, '#283785', '#1656b1', '#1c3985', '#101f55')
  const blue = gradient(ctx, 47, 106, '#5266bd', '#21439b', '#1d62b9', '#43bcf6')
  const motion = Math.sin(f * 0.47 + 0.24)
  const wind = 13 * prelude + gust
  // Back leg, near sabaton and the gold line down the outside of the boot.
  path(ctx, 'M32 59L41 60Q44 75 45 87L50 108L54 116L50 115L46 108L40 91L33 76Z', '#263171', NIGHT, 0.72)
  path(ctx, 'M36 56Q45 59 47 75L53 88Q60 98 63 106L67 112Q67 116 64 114L60 111L54 99L46 92L35 74Z', '#22235b', NIGHT, 0.72)
  line(ctx, 'M45 74L52 87L61 105L66 113 M47 89L50 90L54 85', '#fff1dd', 1.15)
  line(ctx, 'M60 105L62 105 M61 107L63 107 M46 104L49 106', GOLD, 0.76)

  // The two halves of the long train travel in different arcs. A wave reaches
  // the narrow hem later than the waist, even when scrubbing backwards.
  for (let i = 0; i < 6; i++) {
    const ripple = Math.sin(f * 0.53 - i * 0.86)
    const root = 34 + i * 1.36
    const x = 30 + 8.8 * i + wind * 0.78 + 7.8 * ripple
    const y = 119 - 7.1 * i + gust + 3.7 * Math.cos(2.14 * i + f * 0.49)
    const a = root - 6.5 + 4.7 * ripple
    const b = 33 + i * 4.6 + 5 * ripple + 6 * prelude
    silk(ctx, [root, 58], [a, 72, b, y - 9 + 5 * ripple], [x, y],
      3.4 + 2.7 * Math.sin(i + 0.6) ** 2, i % 2 ? sapphire : '#233582', i === 3 ? '#63b4ff' : '')
  }

  const tip = 28 + 8 * Math.sin(f * 0.5 - 0.58) + 15 * prelude
  const length = 128 + 7 * motion + 2 * gust
  silk(ctx, [32, 58], [39, 81, 12 + wind, 99], [tip, length], 3.6, sapphire, '#486db8')
  silk(ctx, [34, 64], [31, 80, 33 + gust, 98], [44 + wind, 115 + 6 * motion], 5.6, sapphire, '')
  silk(ctx, [36, 58], [26, 89, 53 + wind, 97], [60 + wind, 111], 7.7, blue, '#91e1ff')
  silk(ctx, [43, 59], [54, 76, 60 + 3 * motion, 78], [73 + wind, 80 + gust], 4.7, sapphire, '')
  line(ctx, `M32 66 Q25 86 ${15 - 4 * motion} ${93 + gust}`, '#bbaf95', 0.66)
}

function hair(ctx: Brush, score: Score, gust: number) {
  const { frame: f, prelude } = score
  const silver = gradient(ctx, 19, 96, '#f9f6de', '#9ab8f6', '#586ec9', '#3269b1', '#a1deff')
  const indigo = gradient(ctx, 24, 102, '#9ab1f8', '#363e98', '#2d3287', '#285fb4')
  const flutter = Math.sin(f * 0.46 - 1.4)
  const wind = gust + 17 * prelude
  const x = 57 + wind
  const y = 45 + 3.8 * Math.sin(f * 0.49)
  const tx = 65 + gust * 0.53 + 5 * prelude
  silk(ctx, [23, 26], [37, 36, 46 + gust, y + 4], [x, y], 2.9, indigo, '#aec8ff')
  silk(ctx, [24, 27], [33, 40, 51 + gust, 42], [x + 8, y + 13], 3.6, indigo, '#9cbbff')
  silk(ctx, [23, 27], [38, 38, 45, 56], [x - 1, 60 + gust], 3.1, indigo, '')
  silk(ctx, [24, 27], [40, 41, 54, 76], [x + 8, 89 - 7 * flutter], 6.4, indigo, '#b9dbff')
  silk(ctx, [21, 27], [19, 54, 51 + 6 * flutter, 61], [tx, 112 + gust], 8.9, indigo, PEARL)
  silk(ctx, [24, 26], [39, 49, 44 + gust, 59], [tx + 3, 113], 2.3, silver, '#fff2d9')
  silk(ctx, [27, 28], [41, 48, 57 + gust, 61], [x + 1, 76 + 7 * flutter], 1.6, silver, '#fbf9ff')
  line(ctx, `M25 30 C28 58 ${48 + gust} 61 ${tx} 110`, '#c9dcff', 0.72)
  line(ctx, `M26 25 Q39 40 ${x} ${y - 2}`, '#9caff3', 0.5)

  // White rim on the shadowed head, diadem and swept bangs.
  const hairLight = ctx.createRadialGradient(23, 25, 0, 22, 25, 8)
  hairLight.addColorStop(0, `rgb(${83 + 83 * prelude} ${94 + 102 * prelude} ${164 + 74 * prelude})`)
  hairLight.addColorStop(0.63, '#788fd6')
  hairLight.addColorStop(1, '#fff8ea')
  path(ctx, 'M16 28Q14 22 19 20Q24 17 28 24L30 29L27 28L28 33L24 30L21 34L18 30L16 32Z', hairLight, NIGHT, 0.67)
  path(ctx, 'M15 25L18 21L19 25L20 28L16 28Z', '#f2dbc7', '#273052', 0.33)
  line(ctx, 'M16 22Q20 17 26 21L31 29 M22 20L24 25L28 28 M20 27L19 31', '#fffff5', 1.02)
  line(ctx, 'M15 21L12 17L17 19L18 16L21 19L26 18L24 21 M17 30Q24 33 29 29', '#ffdf9d', 0.9)
  line(ctx, 'M17 30Q23 34 29 29', PEARL, 1.7)
}

// The right hand stays attached to the light. The other sleeve folds back
// against the body as the crystal contracts, then flares out again.
export function paintHero(ctx: Brush, score: Score) {
  const { frame: f, prelude } = score
  const tension = curve(f, [[5, 0], [12, 0.14], [14, 0], [17, 0.35], [20, 1], [23, 0.48], [25, 0], [30, 0.3]])
  const gust = Math.sin(f * 0.48) * 3 + Math.sin(f * 0.83) * 1.2
  const steel = gradient(ctx, 0, 71, '#fff8cb', '#effaff', '#798dcc', '#283d84')
  const dress = gradient(ctx, 34, 95, '#263164', '#1f3889', '#394fc0', '#10225c')

  path(ctx, 'M0 0L3 12L12 24L10 25L1 13Z', PEARL, '#98ccff', 0.55)
  path(ctx, 'M3 9L8 12L11 10L9 14L15 16L8 16L0 24L4 15L-1 12Z', GOLD, '#674d63', 0.6)
  line(ctx, 'M7 15L15 28', NIGHT, 2.2)
  line(ctx, 'M6 16L14 29', PEARL, 0.65)
  path(ctx, 'M11 17Q9 12 6 14L6 17Q8 20 11 21L16 33L23 38L26 31L18 27L15 22Z', steel, NIGHT, 0.85)
  skirt(ctx, score, gust)

  const hand = 1 + 7 * tension - 12 * prelude
  const wrist = 56 + 6 * tension + gust * 0.8
  path(ctx, `M20 32 Q14 35 12 48 Q11 53 ${hand - 4} ${wrist}
    l-3 5 6 -1 4 3 Q19 62 23 46 L27 38Z`, dress, NIGHT, 0.9)
  line(ctx, `M20 34Q14 38 14 48Q11 54 ${hand - 4} ${wrist}`, '#c6e7ff', 1.4)
  line(ctx, `M${hand + 1} ${wrist} l2 4 -1 5`, '#ffd697', 1.1)
  path(ctx, 'M16 34 L26 30 Q37 33 34 42 Q35 50 42 55 L52 76 Q42 72 34 63 Q24 69 26 81 Q22 70 27 56 Q31 49 20 43Z', dress, NIGHT, 1.1)
  path(ctx, 'M25 34L30 37L33 49L41 55L46 70L36 61L31 53L29 46Z', PEARL, '#defaff', 0.55)
  line(ctx, 'M22 46L32 53L39 51 M27 57Q34 53 41 57 M26 60Q21 71 19 82', GOLD, 0.88)
  path(ctx, 'M20 44Q21 55 18 60Q28 50 24 39Z', '#96c2ff', NIGHT, 0.58)
  hair(ctx, score, gust)
}

export function makeHero() {
  const ctx = surface(152, 166, 4)
  const map = canvasMap(ctx)
  const mesh = plane(map, 152, 166, 8)
  function pose(score: Score) {
    const { frame, x, y, zoom, prelude } = score
    ctx.clearRect(0, 0, 152, 166)
    ctx.save()
    ctx.translate(42, 15)
    paintHero(ctx, score)
    ctx.restore()
    map.needsUpdate = true
    mesh.position.set(x + 34 * zoom, y - 68 * zoom, 0)
    mesh.scale.setScalar(zoom)
    const light = 1 - ease(0, 3, frame)
    const mist = (0.75 * light + 0.17 * ease(4, 6, frame)) * (1 - prelude)
    mesh.material.opacity = (1 - mist) * (1 - ease(30, 31, frame)) + ease(37, 38, frame)
    mesh.material.color.setScalar(0.9 + 0.1 * prelude)
  }
  return { mesh, pose }
}

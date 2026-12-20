import type { Brush } from '../graphics'
import { gradient, line, path } from '../graphics'
import type { Pose } from '../story'
import { ease, mix } from '../math'

const INK = '#090b1b'

function readMap(ctx: Brush, p: Pose) {
  const { reach, unfurl, lift } = p
  const reveal = ease(0.15, 0.94, reach)
  if (reveal === 0) {
    return
  }

  const x = 159 - 9 * reach - 14 * unfurl
  const y = 271 - 6 * reach - 6 * lift
  const width = 4 + 19 * reveal + 20 * unfurl
  // Sleeves, then the paper in front of them. The near hand sits over the edge.
  line(ctx, `M143 236 Q${147 - reach * 23} 260 ${x - width + 9} ${y - 1}`, INK, 9)
  path(ctx, `M172 233 Q186 248 179 263 Q171 267 ${x + width - 5} ${y - 5} L165 247Z`, '#12152e', INK, 3.2)

  ctx.save()
  ctx.translate(x, y)
  ctx.scale(reveal, reveal)
  ctx.rotate(0.29 * (1 - unfurl) + 0.046)
  const height = mix(16, 22, unfurl)
  const fold = 3 + 11 * unfurl
  const paper = gradient(ctx, -18, 10, '#d0bda8', '#fff7d7', '#caa679')
  const edges = `M${-width} ${-fold} Q-14 ${7 - fold * 0.32} 4 -5 Q18 -9 ${width} -12
    L${width - 2} ${height - 13} Q14 ${height - 10} 1 ${height - 5}
    Q${-width + 11} ${height - 6} ${-width} ${-fold}Z`
  path(ctx, edges, paper, INK, 4)
  ctx.clip(new Path2D(edges))
  line(ctx, 'M-14 -12 L-9 21 M7 -12 L4 19 M24 -16 L21 13', '#ad916c', 1.2)
  line(ctx, 'M-40 -5 Q-11 5 1 0 L8 4 L15 3 L18 0 L27 1 L30 -6 L42 -4', '#786349', 1.3)
  line(ctx, 'M-15 3 Q-7 14 3 10 L10 8 M-1 3 L2 7 M0 7 L2 3', '#97694a', 1.2)
  line(ctx, `M${-width} ${2 - fold} Q-9 6 4 -3 Q18 -7 ${width} -10`, '#fffee8', 1.5)
  ctx.restore()

  path(ctx, `M${x + width} ${y - 12} q-6 -3 -8 2 q-2 6 7 9 q7 -2 5 -9Z`, INK, INK, 2)
  path(ctx, `M${x - width + 6} ${y - fold + 5} q-7 -2 -5 4 q4 7 10 5 q4 -4 -5 -9Z`, INK, INK, 1.5)
}

export function drawBody(ctx: Brush, p: Pose, seconds: number) {
  const { turn, reach, nod } = p
  const wind = Math.sin(seconds * 2.4) * 1.5 + Math.sin(seconds * 4) * 0.5
  ctx.clearRect(0, 0, 206, 158)
  ctx.save()
  ctx.translate(-55, -179)
  // The nail is carried at the same angle as in the side view.
  ctx.save()
  ctx.translate(169, 257)
  ctx.rotate(-0.17 * (1 - turn) + nod * 0.038)
  ctx.scale(0.75 + 0.25 * turn, 1)
  path(ctx, 'M-55 31 L20 -28 L27 -29 L34 -35 L38 -34 L54 -48 Q60 -49 61 -42 L46 -28 L48 -23 L37 -15 L35 -10Z',
    gradient(ctx, -52, 32, '#fffdf4', '#adbad1', '#5b647f'), INK, 5.2)
  line(ctx, 'M38 -34 L46 -27 M32 -31 L39 -21 M-47 27 L21 -12', '#24283e', 2.4)
  ctx.restore()

  path(ctx, 'M141 239 Q132 273 147 303 Q150 315 156 322 L161 322 Q159 293 168 288 L174 307 L175 322 L180 322 Q196 294 188 248Z', '#060817', INK, 3)
  line(ctx, 'M156 319 Q152 310 152 305 M178 317 L182 304', '#353954', 1.6)
  ctx.save()
  ctx.translate(-nod * 2, nod * 3)
  const hem = 299 + wind
  const cape = gradient(ctx, 214, 303, '#1c203e', '#4a527c', '#2d3355', '#131831')
  path(ctx, `M145 210 Q136 220 ${129 - 3 * reach} 253 Q122 282 139 295
     Q139 288 142 284 C149 294 174 302 202 ${hem + 6}
     Q198 295 201 282 C204 252 185 228 174 213Z`, cape, INK, 5)

  const sway = wind * 1.5 - reach * 3
  path(ctx, `M148 218 Q${154 + sway} 249 200 ${275 + sway} Q199 231 166 215 Z`,
    gradient(ctx, 227, 273, '#141b38', '#686f9f', '#3f4568'), INK, 4.1)
  path(ctx, `M143 225 Q157 258 200 ${274 + sway} L200 ${290 + sway}
    Q157 276 137 246Z`, '#474d76', INK, 3.7)
  path(ctx, `M137 ${243 - 4 * reach} C147 259 186 289 200 ${289 + sway}
    L201 ${hem + 4} Q154 294 135 265Z`, '#393e62', INK, 4)
  path(ctx, `M145 216 Q145 234 136 254 Q130 274 140 293 Q121 284 ${132 - reach * 5} 248 Q135 230 140 218Z`,
    '#4c557d', INK, 3.6)
  line(ctx, 'M136 236 Q129 262 131 271 M151 238 Q167 261 190 272 M141 253 C154 272 180 287 195 291',
    '#878fb4', 1.9)
  line(ctx, 'M179 229 Q195 248 198 268', '#949cc1', 2.2)
  if (reach > 0) {
    ctx.globalAlpha = reach
    path(ctx, 'M146 226 Q152 247 186 263 Q172 250 171 236Z', '#141932', INK, 3)
    line(ctx, 'M137 258 Q153 284 187 291', '#232743', 3.6)
    ctx.globalAlpha = 1
  }
  ctx.restore()
  readMap(ctx, p)
  ctx.restore()
}

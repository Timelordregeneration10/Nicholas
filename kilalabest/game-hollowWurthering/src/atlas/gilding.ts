import { canvasMap, gradient, line, path, surface } from '../graphics'
import type { Brush } from '../graphics'
import type { Inscription } from '../games'

const BONE = '#fcf9ed'
const SILVER = '#c0daed'
export const CARD_W = 360
export const CARD_H = 540
export const BLEED = 42

function lettering(ctx: Brush, text: string, y: number, font: string, tracking: number) {
  ctx.font = font
  const letters = Array.from(text)
  const widths = letters.map(char => ctx.measureText(char).width)
  let pen = -(widths.reduce((a, b) => a + b, 0) + tracking * (letters.length - 1)) / 2
  for (let i = 0; i < letters.length; i++) {
    ctx.fillText(letters[i], pen, y)
    pen += widths[i] + tracking
  }
}

export function title() {
  const ctx = surface(740, 124, 2)
  ctx.translate(370, 64)
  ctx.shadowColor = '#b3d9fc8c'
  ctx.shadowBlur = 15
  for (const direction of [-1, 1]) {
    ctx.save()
    ctx.scale(direction, 1)
    path(ctx, 'M143 -5 C185 -6 206 5 224 -4 Q213 9 177 0Q158 -4 143 -5 M152 -8 Q170 -16 177 -9 Q167 -12 152 -8', BONE, '', 0)
    line(ctx, 'M148 0 Q165 0 188 6 T223 5 L282 1 M224 0 L278 0', SILVER, 1.6)
    path(ctx, 'M241 1L250 -4L260 0L250 5Z M278 1L292 -2L304 1L292 4Z', SILVER, '', 0)
    path(ctx, 'M186 -4 Q195 -24 208 -13 C218 -3 199 -1 202 -9 Q208 -4 208 -11 Q200 -19 186 -4', SILVER, '', 0)
    ctx.restore()
  }
  ctx.fillStyle = BONE
  lettering(ctx, '遗忘十字路', 13, '40px Book, serif', 10)
  return canvasMap(ctx)
}

export function mount() {
  const ctx = surface(CARD_W + 2 * BLEED, CARD_H + 2 * BLEED, 2)
  ctx.translate(BLEED, BLEED)
  ctx.shadowColor = '#acd4ffaf'
  ctx.shadowBlur = 10
  ctx.lineWidth = 1.4
  ctx.strokeStyle = '#d9ebfc'
  ctx.strokeRect(0, 0, CARD_W, CARD_H)
  ctx.lineWidth = 0.95
  ctx.strokeRect(5, 5, CARD_W - 10, CARD_H - 10)
  for (const x of [0, CARD_W]) {
    for (const y of [0, CARD_H]) {
      ctx.save()
      ctx.translate(x, y)
      ctx.scale(x > 0 ? -1 : 1, y > 0 ? -1 : 1)
      line(ctx, 'M-6 93 L-6 14 Q-6 -6 14 -6 L105 -6 M-13 62L-6 39 M59 -12L32 -6', SILVER, 1.55)
      path(ctx, 'M-3 22 Q-4 -5 21 -3 Q-1 -7 -10 -15 Q-5 0 -13 26 Q-6 22 -3 11Z', BONE, '', 0)
      path(ctx, 'M13 -10 Q28 -29 52 -15 Q26 -23 13 -10 M-12 21Q-26 50 -12 74 Q-21 53 -12 21', SILVER, '', 0)
      path(ctx, 'M-9 85 L-6 74 L-3 85 L-6 96 Z M89 -6 L104 -9 L117 -6 L104 -3 Z', SILVER, '', 0)
      ctx.restore()
    }
  }
  ctx.translate(CARD_W / 2, 0)
  path(ctx, 'M0 -28Q4 -14 24 -7Q9 -5 0 10Q-9 -5 -24 -7Q-5 -14 0 -28Z', '#152036', BONE, 1.6)
  path(ctx, 'M0 -20L6 -8L0 2L-6 -8Z', BONE, '', 0)
  return canvasMap(ctx)
}

export function print(game: Inscription) {
  const ctx = surface(CARD_W, CARD_H, 2)
  ctx.fillStyle = gradient(ctx, 301, 543, 'rgba(2,4,11,0)', 'rgba(3,4,9,.52)', 'rgba(4,6,13,.95)')
  ctx.fillRect(0, 301, CARD_W, 239)
  ctx.translate(CARD_W / 2, 0)
  ctx.fillStyle = BONE
  ctx.shadowColor = '#070419'
  ctx.shadowBlur = 14
  const short = game.title.length < 3
  const face = game.ink ? 'Ink' : 'Book'
  const size = short ? 79 : Math.min(game.ink ? 59 : 49, 310 / game.title.length - 8)
  lettering(ctx, game.title, 448, `${size}px ${face}, "Songti SC", serif`, short ? 6 : 8)
  lettering(ctx, game.caption, 482, '15px Georgia, serif', game.caption.length > 18 ? 2 : 4)
  line(ctx, 'M-51 502 L-9 502 M9 502L51 502', '#fff7e7ba', 1.3)
  path(ctx, 'M0 496L4 502L0 508L-4 502Z', BONE, '', 0)
  return canvasMap(ctx)
}

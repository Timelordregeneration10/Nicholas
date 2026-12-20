import { canvasMap, line, path, surface } from '../graphics'
import type { Brush } from '../graphics'
import { seeded } from '../math'

const SILVER = '#ceeaff'
const PALE = '#fcf9e9'
const BLUE = '#84bce7'

function compass(ctx: Brush, x: number, y: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.lineWidth = 1.5
  ctx.strokeStyle = SILVER
  for (const radius of [45, 55, 117, 123, 155]) {
    ctx.beginPath()
    ctx.arc(0, 0, radius, 0, Math.PI * 2)
    ctx.stroke()
  }
  for (let i = 0; i < 96; i++) {
    const major = i % 12 === 0
    const half = i % 24 === 12
    line(ctx, major ? 'M0 113L0 162' : 'M0 126L0 132', BLUE, 1.75)
    if (major) {
      ctx.save()
      ctx.scale(half ? 0.68 : 1, half ? 0.6 : 1)
      path(ctx, 'M0 -198 L17 -39 L0 -10 L-17 -39Z', '#101c36', SILVER, 2)
      path(ctx, 'M0 -170L11 -41L0 -22Z', SILVER, '', 0)
      ctx.restore()
    }
    ctx.rotate(Math.PI / 48)
  }
  ctx.rotate(0.3)
  path(ctx, 'M0 -107L19 0L0 107L-19 0Z', '#23344b', PALE, 2.4)
  path(ctx, 'M0 -101L14 0L0 7L-14 0Z', PALE, '', 0)
  ctx.restore()
}

function rooms(ctx: Brush, x: number, y: number, flip: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(flip, 1)
  const outline = `
    M-430 138 L-406 138 L-406 89 Q-404 84 -394 84 L-333 84
    L-332 -139 L-311 -162 L-287 -162 L-286 -126 L-265 -126
    L-265 -251 L-231 -251 L-231 -128 L-157 -128 L-157 -166 L-17 -165
    L-17 -215 L31 -216 L34 -199 L47 -199 L48 -237 L156 -237
    Q192 -297 227 -236 L304 -236 L305 -121 L362 -122 L362 -87
    L285 -87 L285 -46 L243 -46 L243 -86 L158 -86 L158 -36
    L204 -36 L204 32 L155 32 L155 168 L308 168 L308 211 L271 212
    L271 252 L180 251 L180 216 L98 216 L98 157 L11 157
    Q5 113 -36 115 L-75 115 L-75 53 L-132 53 L-132 86 L-261 86
    L-261 128 L-299 128 L-299 144 L-378 144 L-378 185 L-430 185
  `
  path(ctx, outline, '#1b3d5a46', SILVER, 2.4)
  line(ctx, `M-316 -140 L-316 108 M-293 -105 L-293 116 M-313 -61 L-295 -61
    M-293 -91 L-136 -91 L-136 -126 L-50 -126 L-49 -77 L-208 -77 L-208 -42
    L-285 -42 M-267 -4 L-168 -4 L-168 -45 M-236 49 L-154 49 L-154 10
    M139 -196 L82 -196 L82 -123 L55 -123 L55 39 L86 39 L86 -84
    M114 -126 L219 -126 L220 -177 L268 -177 L268 -127 L287 -127
    M-7 -41 L-78 -41 L-78 8 L3 8 L3 79 L106 79 M153 168 L126 168`, SILVER, 2.15)
  for (let i = -119; i <= 95; i += 16) {
    line(ctx, `M-314 ${i} l18 0`, SILVER, 1.7)
  }
  line(ctx, 'M165 -237 Q193 -271 216 -238 M178 -234 Q191 -257 204 -234 M191 -250L191 -264', SILVER, 2.8)
  path(ctx, 'M-250 -267 L-260 -273 L-247 -298 L-236 -273 L-250 -267 L-247 -253Z', SILVER, SILVER, 2)
  line(ctx, 'M-232 60 Q-207 35 -192 58 Q-202 82 -230 59 M-225 47 L-230 37 M-211 40 L-211 32 M-198 47 L-194 38', SILVER, 2.8)
  ctx.restore()
}

export function chart(width: number) {
  const ctx = surface(width, 1000)
  const random = seeded(7717)
  ctx.translate(width / 2, 500)
  ctx.shadowColor = '#63bbff80'
  ctx.shadowBlur = 5
  ctx.globalAlpha = 0.66
  ctx.setLineDash([11, 1, 6, 2.5, 22, 1.9])
  for (let i = -2; i <= 2; i++) {
    rooms(ctx, i * 810, 27 + Math.sin(i * 3.2) * 75, i % 2 === 0 ? 1 : -1)
  }
  ctx.globalAlpha = 0.22
  for (let i = 0; i < 7; i++) {
    ctx.save()
    ctx.translate((i - 3) * 590, (i % 2 === 0 ? -1 : 1) * 270)
    ctx.scale(0.7, 0.65)
    rooms(ctx, 0, 0, -1)
    ctx.restore()
  }
  ctx.setLineDash([])
  ctx.globalAlpha = 0.9
  for (let i = 0; i < 900; i++) {
    const x = random() * width - width / 2
    const y = random() * 980 - 490
    ctx.globalAlpha = random()
    ctx.fillStyle = SILVER
    ctx.beginPath()
    ctx.arc(x, y, 0.5 + 1.4 * random(), 0, Math.PI * 2)
    ctx.fill()
  }
  return canvasMap(ctx)
}

export function rose() {
  const ctx = surface(416, 416, 1.6)
  compass(ctx, 208, 208)
  return canvasMap(ctx)
}

export function route(length: number, pitch: number) {
  const ctx = surface(length + pitch * 2, 155, 1.25)
  ctx.translate(pitch, 80)
  ctx.strokeStyle = SILVER
  ctx.fillStyle = SILVER
  ctx.lineWidth = 2
  ctx.shadowColor = '#cde7ff'
  ctx.shadowBlur = 5
  for (let x = 0; x <= length; x += pitch) {
    if (x < length) {
      ctx.setLineDash([1, 8])
      line(ctx, `M${x + 17} 0 c${pitch * 0.28} -46 ${pitch * 0.56} 32 ${pitch - 34} 0`, SILVER, 2.9)
      ctx.setLineDash([])
    }
    ctx.save()
    ctx.translate(x, 0)
    line(ctx, 'M0 -66L0 -17 M0 -46L-5 -40L0 -34L5 -40Z', BLUE, 1.6)
    path(ctx, 'M0 -13Q4 -4 13 0Q4 4 0 13Q-4 4 -13 0Q-4 -4 0 -13Z', '#182539', SILVER, 1.8)
    path(ctx, 'M0 -5L4 0L0 5L-4 0Z', PALE, PALE, 1)
    ctx.restore()
  }
  return canvasMap(ctx)
}

export function marker() {
  const c = surface(120, 124, 2)
  const fill = c.createRadialGradient(60, 79, 0, 60, 79, 57)
  fill.addColorStop(0, '#cbf6ffd6')
  fill.addColorStop(1, '#4986e800')
  c.fillStyle = fill
  c.fillRect(0, 0, 120, 124)
  c.translate(60, 60)
  path(c, 'M-17 -6Q-23 -28 -7 -37 Q-17 -16 -8 -9 L8 -9 Q17 -16 7 -37 Q23 -28 17 -6 Q31 20 0 24 Q-31 20 -17 -6Z', '#f9ffff', '#14264a', 2.3)
  for (const x of [-8, 8]) {
    c.fillStyle = '#020517'
    c.beginPath()
    c.ellipse(x, 7, 4.6, 6.4, 0, 0, Math.PI * 2)
    c.fill()
  }
  path(c, 'M0 29L5 35L0 46L-5 35Z', '#f3ffff', '#f3ffff', 0)
  return canvasMap(c)
}

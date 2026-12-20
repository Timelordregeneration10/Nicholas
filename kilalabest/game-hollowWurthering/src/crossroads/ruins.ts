import { Group, MirroredRepeatWrapping } from 'three'
import { canvasMap, gradient, line, path, plane, surface } from '../graphics'
import type { Brush } from '../graphics'
import { seeded } from '../math'
import { FLOOR } from '../story'

const INK = '#06091a'
const PLATFORM_WIDTH = 1792

function fossil(ctx: Brush, x: number, y: number, radius: number, twist: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(twist)
  ctx.scale(radius / 60, radius / 60)
  const shell = gradient(ctx, -53, 48, '#373f67', '#171b38', '#080a1e')
  path(ctx, 'M-48 47 C-82 -32 -36 -66 13 -57 C75 -48 67 49 22 56 Q-13 63 -48 47Z', shell, '#030516', 5)
  for (let i = 0; i < 27; i++) {
    ctx.rotate(0.433)
    ctx.scale(0.942, 0.942)
    path(ctx, 'M46 -28 Q66 -14 56 5 Q47 -9 24 -7 L24 -18Z', 'rgba(67,79,116,.28)', '', 0)
    line(ctx, 'M57 5 Q42 -5 25 -8', '#0a0e24', 4.3)
    line(ctx, 'M51 5 Q44 0 40 0', 'rgba(102,120,168,.4)', 2)
  }
  ctx.restore()
}

function platform() {
  const random = seeded(9201)
  const ctx = surface(PLATFORM_WIDTH, 216, 1.75)
  ctx.fillStyle = '#01020a'
  ctx.fillRect(0, 13, PLATFORM_WIDTH, 216)
  const slab = gradient(ctx, 7, 33, '#4b547e', '#202641', '#0e132c', '#06091c')
  for (let row = 1; row >= 0; row--) {
    let start = -random() * 109
    while (start < PLATFORM_WIDTH) {
      ctx.save()
      ctx.translate(start, 1 + random() * 3 + 21 * row)
      const w = 73 + random() * 114
      path(ctx, `M0 10 Q1 3 10 4 Q${w * 0.56} ${2 - random() * 3} ${w - 6} 4
        Q${w} 4 ${w + 1} 13 L${w - 1} 24 Q${w - 12} 29 6 27 Q-3 26 0 10Z`, slab, INK, 3.2)
      line(ctx, `M7 8 Q${w * 0.36} 6 ${w - 7} 8`, '#6b78a6', 1.65)
      if (random() > 0.45) {
        line(ctx, `M${w * 0.74} 5 l-7 6 3 4 -7 9`, '#090c20', 1.6)
      }
      ctx.restore()
      start += w
    }
  }
  for (let i = 0; i < 72; i++) {
    fossil(ctx, i * 25, 67 + 54 * random(), 16 + random() * 34, random() * 6)
  }
  ctx.fillStyle = gradient(ctx, 30, 148, '#01020a00', '#01020a88', '#01020a')
  ctx.fillRect(0, 30, PLATFORM_WIDTH, 186)
  const contact = ctx.createRadialGradient(0, 0, 3, 0, 0, 80)
  contact.addColorStop(0, '#050617eb')
  contact.addColorStop(1, '#05061700')
  ctx.save()
  ctx.translate(PLATFORM_WIDTH / 2, 8)
  ctx.scale(1, 0.095)
  ctx.fillStyle = contact
  ctx.fillRect(-80, -80, 160, 160)
  ctx.restore()
  // On ultrawide screens the full pullback can see beyond both ends of the slab.
  const stone = canvasMap(ctx)
  stone.wrapS = MirroredRepeatWrapping
  stone.repeat.x = 3
  stone.offset.x = -1
  const ground = plane(stone, PLATFORM_WIDTH * 3, 216, 13)
  ground.position.set(164, -(FLOOR - 7 + 108), 0)
  return ground
}

function signpost() {
  const c = surface(224, 366, 2.5)
  c.translate(110, 340)
  const iron = gradient(c, -303, 0, '#465076', '#293255', '#192142')
  line(c, 'M0 0 L-2 -224 L2 -242 M-88 -156 L73 -156', '#12172e', 9)
  line(c, 'M1 -33 L0 -193 M-5 -157 L73 -157', '#54628c', 2.6)
  path(c, 'M-9 1 L-8 -13 L-5 -16 L-6 -21 L7 -21 L6 -14 L10 -10 L10 1Z M-8 -151 L-6 -161 L-10 -167 L0 -190 L11 -167 L6 -160 L9 -151Z', iron, INK, 3.5)
  line(c, 'M-8 -14 L5 -15 M-4 -167 L2 -182', '#8193b2', 1.8)
  function plate(x: number, y: number, a: number, large: boolean, glyph: string) {
    c.save()
    c.translate(x, y)
    c.rotate(a)
    const h = large ? 78 : 62
    const fill = gradient(c, -h, h, '#5b6988', '#303c61', '#192143')
    path(c, `M0 ${-h} L13 ${-h + 28} L9 ${-h + 32} L22 ${-h + 45} L17 ${-h + 55} L16 ${h - 12} L8 ${h - 9}
      L9 ${h - 1} L0 ${h + 6} L-10 ${h - 2} L-7 ${h - 9} L-18 ${h - 14} L-18 ${-h + 54}
      L-23 ${-h + 45} L-9 ${-h + 32} L-13 ${-h + 28} Z`, fill, '#111730', 4)
    line(c, `M-9 ${-h + 27} L0 ${-h + 8} L-1 ${-h + 27} M-15 ${-h + 45} L0 ${-h + 36} L16 ${-h + 45}`, '#7d8db3', 2.1)
    line(c, 'M-13 30 L-13 -11 M12 -11 L13 29', '#161e3b', 2.3)
    line(c, glyph, '#a2adcb', 3.3)
    c.restore()
  }
  plate(43, -178, 0.022, false, 'M-8 17 L-8 0 Q0 -11 8 1 L8 17 M0 2 L0 8 M-9 -12 L-10 -17 M9 -12 L10 -17')
  plate(-50, -157, -0.035, false, 'M-7 -2 A7 7 0 1 0 7 -2 A7 7 0 1 0 -7 -2 M-6 15 L6 15 M0 15 L0 23')
  path(c, 'M-67 -100 L-32 -100 L-30 -41 L-46 -22 L-66 -35Z', iron, INK, 4)
  line(c, 'M-57 -87 L-48 -63 L-40 -86 M-48 -63 L-48 -49 M-52 -84 L-44 -84', '#a2adcb', 3.3)
  plate(4, -260, 0.58, true, 'M0 -27 L0 -23 M-9 -15 L9 -15 M-5 -6 L5 -6 M-6 27 L-6 14 Q0 5 6 14 L6 27 M0 15 L0 20')
  const post = plane(canvasMap(c), 167, 325, 10)
  post.position.set(371, -FLOOR + 139, 0)
  post.material.opacity = 0.82
  return post
}

function chains() {
  const c = surface(220, 770, 1.8)
  c.translate(140, 760)
  for (let i = 0; i < 52; i++) {
    c.save()
    const end = Math.max(0, 7 - i)
    c.translate(-end * end * 1.75, -i * 17 + 14 * end)
    c.rotate(-Math.atan(end * 0.67))
    c.scale(i % 2 ? 0.59 : 1, 1)
    const link = 'M-6 6 L-6 -6 C-6 -15 6 -15 6 -6 L6 6 C6 15 -6 15 -6 6Z'
    line(c, link, '#1a2344', 6.3)
    line(c, link, '#536795', 3)
    line(c, 'M-4 -8 Q-3 -12 0 -12 M5 7 L5 2', '#b3c1da', 1.55)
    c.restore()
  }
  const mesh = plane(canvasMap(c), 220, 770, 5)
  mesh.position.set(610, -FLOOR + 305, 0)
  mesh.material.opacity = 0.56
  return mesh
}

function fronds(x: number, side: number) {
  const random = seeded(1388 + x)
  const c = surface(320, 210, 2)
  c.translate(157, 197)
  for (let i = 0; i < 17; i++) {
    c.save()
    c.translate((random() - 0.5) * 221, 0)
    c.rotate(random() * 1.1 - 0.55)
    c.scale(i % 2 === 0 ? 1 : -1, random() * 0.85 + 0.41)
    const fill = gradient(c, -126, 0, '#9ba3bd', '#636b92', '#19213d')
    const blade = i % 4 === 0
      ? 'M-1 2 Q-27 -112 -1 -131 C21 -147 32 -106 16 -102 Q8 -100 8 -110 Q15 -110 14 -118 C8 -142 -20 -118 5 1Z'
      : 'M-3 4 Q-4 -80 25 -98 Q36 -103 34 -94 Q2 -67 5 2Z'
    path(c, blade, fill, '#10142d', 3.1)
    c.restore()
  }
  const mesh = plane(canvasMap(c), 320, 210, 9)
  mesh.position.set(x, -FLOOR + 92, 0)
  mesh.scale.x = side
  return mesh
}

export function makeRuins() {
  const group = new Group()
  group.add(platform(), signpost(), chains(), fronds(-258, 1), fronds(676, -1))
  return group
}

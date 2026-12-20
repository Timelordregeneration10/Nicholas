import type { Vector2 } from 'three'
import type { Ambience } from './motion'
import { mix, smooth, type Shot } from './timeline'

const tau = Math.PI * 2
type Brush = CanvasRenderingContext2D

function noise(i: number) {
  const n = Math.sin(i * 79.482) * 5794.31
  return n - Math.floor(n)
}

function star(ctx: Brush, x: number, y: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x, y - r)
  ctx.quadraticCurveTo(x + r * .06, y - r * .08, x + r * .79, y)
  ctx.quadraticCurveTo(x + r * .06, y + r * .08, x, y + r)
  ctx.quadraticCurveTo(x - r * .06, y + r * .08, x - r * .79, y)
  ctx.quadraticCurveTo(x - r * .06, y - r * .08, x, y - r)
  ctx.fill()
}

function glow(ctx: Brush, x: number, y: number, radius: number, color: string) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
  gradient.addColorStop(0, color)
  gradient.addColorStop(1, 'transparent')
  ctx.fillStyle = gradient
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2)
}

function orbit(ctx: Brush, rx: number, ry: number, tilt: number, fraction = 1) {
  ctx.beginPath()
  ctx.ellipse(0, 0, rx, ry, tilt, 0, tau * fraction)
  ctx.stroke()
}

function dial(ctx: Brush, radius: number, turn: number, fraction = 1) {
  ctx.save()
  ctx.rotate(turn)
  orbit(ctx, radius, radius, 0, fraction)
  orbit(ctx, radius * .95, radius * .95, 0, fraction)
  ctx.setLineDash([1, 5])
  orbit(ctx, radius * 1.1, radius * 1.1, 0, fraction)
  ctx.setLineDash([])
  const ticks = 120
  for (let i = 0; i < ticks * fraction; i++) {
    ctx.rotate(tau / ticks)
    const major = i % 10 === 9
    ctx.fillRect(-.45, -radius, .9, radius * (major ? .05 : .017))
    if (major) {
      star(ctx, 0, -radius * 1.1, radius * .052)
    }
  }
  ctx.restore()
}

function meteor(ctx: Brush, w: number, h: number, seconds: number) {
  const cycle = 8
  const flight = (seconds % cycle) / 1.35
  if (flight >= 1) {
    return
  }
  const index = Math.floor(seconds / cycle)
  const span = Math.min(w, h)
  ctx.save()
  ctx.translate(w * (.46 + .58 * noise(index + 17)) - span * flight * .72, h * (.04 + .27 * flight))
  ctx.rotate(-.36)
  ctx.globalAlpha = .83 * Math.sin(Math.PI * flight)
  const tail = ctx.createLinearGradient(0, 0, span * .23, 0)
  tail.addColorStop(0, '#fff8db')
  tail.addColorStop(1, '#85bbff00')
  ctx.fillStyle = tail
  ctx.fillRect(0, -.7, span * .23, 1.4)
  star(ctx, 0, 0, 4)
  glow(ctx, 0, 0, 18, '#ffe8c394')
  ctx.restore()
}

export function skyPainter(sky: HTMLElement, ctx: Brush) {
  return (s: Shot, w: number, h: number, seconds: number) => {
    ctx.clearRect(0, 0, w, h)
    const span = Math.min(h, w * 1.24)
    const scale = 1.27 - .09 * s.pull - s.t * .14
    const dx = 1.38 * Math.sin(.21 * seconds)
    const dy = (1 - s.t) * 6 + .78 * Math.sin(.32 * seconds)
    sky.style.transform = `scale(${-scale}, ${scale}) translate(${dx}%, ${dy}%)`
    const wash = ctx.createLinearGradient(0, 0, 0, h)
    wash.addColorStop(0, '#10082f60')
    wash.addColorStop(.6, '#39356b25')
    wash.addColorStop(1, '#26164072')
    ctx.fillStyle = wash
    ctx.fillRect(0, 0, w, h)
    ctx.save()
    ctx.translate(w * .5, h * .51)
    const radius = span * (.59 + .2 * (1 - s.pull) - .135 * s.reveal)
    ctx.lineWidth = .8
    ctx.strokeStyle = '#ffdf9870'
    ctx.fillStyle = '#ffdf98c0'
    ctx.globalAlpha = (.86 - s.reveal * .53) * (1 - s.magic * .74)
    const tilt = -.34 + .1 * s.t + .064 * Math.sin(seconds * .24)
    dial(ctx, radius, s.t * .84 + seconds * .032)
    orbit(ctx, radius * 1.52, radius * .58, tilt)
    orbit(ctx, radius * 1.54, radius * .59, tilt)
    ctx.restore()
    meteor(ctx, w, h, seconds)
    for (let i = 1; i <= 215; i++) {
      const z = noise(i * 11)
      const drift = seconds * (.002 + .008 * z)
      const x = ((noise(i) + s.t * z * .079 + .48 * drift) % 1) * w
      const rise = noise(i + 456) - s.t * (.09 + .28 * z) - drift
      const y = (rise - Math.floor(rise)) * h
      const pulse = .67 + .33 * Math.sin(i + s.t * 36 + seconds * (1.33 + 1.6 * z))
      const r = (.35 + z * z * 1.55) * pulse
      ctx.fillStyle = i % 2 ? '#ffedc9' : '#eef5ff'
      if (i % 11 === 0) {
        star(ctx, x, y, 3 + 4 * r)
        glow(ctx, x, y, 16 * r, '#ffae534a')
      } else {
        ctx.beginPath()
        ctx.arc(x, y, r, 0, tau)
        ctx.fill()
      }
    }
  }
}

// Rasterise the bloom once. A live shadowBlur on every mote creates a
// separate filtered layer hundreds of times per frame on Retina displays.
function sparkBrush() {
  const atlas = document.createElement('canvas')
  const cell = 96
  const unit = 54
  const variants = 12
  const emblem = variants
  const atlasSize = variants + 1
  atlas.width = cell * atlasSize
  atlas.height = cell
  const ink = atlas.getContext('2d')!
  ink.shadowColor = '#ffbc55'
  ink.shadowBlur = unit * .24
  ink.fillStyle = '#fff2c9'
  for (let i = 0; i < atlasSize; i++) {
    const radius = i === emblem ? .54 : .046 + .17 * i / (variants - 1)
    star(ink, (i + .5) * cell, cell / 2, unit * radius)
  }
  const motes = Array.from({ length: 122 }, (_, i) => ({
    tile: Math.round(noise(i * 5) ** 4 * (variants - 1)),
    speed: .24 + .17 * noise(i + 84),
    offset: noise(i),
    width: 1 + noise(i + 325) * 3.5,
  }))

  function stamp(ctx: Brush, x: number, y: number, size: number, tile = emblem) {
    const span = size * cell / unit
    ctx.drawImage(atlas, cell * tile, 0, cell, cell, x - span / 2, y - span / 2, span, span)
  }
  return { stamp, motes }
}

export function magicPainter(ctx: Brush, contact: HTMLAnchorElement, source: Vector2, anchor: Vector2) {
  const { stamp, motes } = sparkBrush()
  return (s: Shot, w: number, h: number, motion: Ambience, changed: boolean) => {
    const { seconds, pulse, breeze } = motion
    const { magic, narrow, lettering: text } = s
    if (changed) {
      contact.hidden = text === 0
      contact.inert = text < .3
    }
    if (changed || magic) {
      ctx.clearRect(0, 0, w, h)
    }
    if (!magic) {
      return
    }
    const size = Math.min(h * mix(.046, .042, narrow), w * mix(.032, .075, narrow))
    const palmX = source.x * w
    const palmY = source.y * h
    const x = mix(anchor.x, .51, narrow) * w
    const y = narrow ? h * .162 : anchor.y * h - size * 4.7
    if (changed && text > 0) {
      contact.style.fontSize = size + 'px'
      contact.style.opacity = String(text)
      contact.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${.86 + .14 * text})`
      contact.style.filter = text === 1 ? 'none' : `blur(${.22 * (1 - text)}em)`
    }
    ctx.save()
    ctx.globalAlpha = magic
    glow(ctx, palmX, palmY, size * (1.9 + .26 * pulse), '#ff973ba8')
    const radius = size * (2.4 + .5 * magic + .045 * pulse)
    ctx.translate(x, y)
    glow(ctx, 0, 0, radius * 1.45, '#cc683a66')
    ctx.strokeStyle = '#ffdf95a8'
    ctx.fillStyle = '#ffe3a9'
    ctx.lineWidth = Math.max(.68, size * .022)
    ctx.save()
    ctx.beginPath()
    ctx.rect(-radius * 2, -radius * 2, radius * 4, radius * 2 - size * .87)
    ctx.rect(-radius * 2, size * .87, radius * 4, radius * 2)
    ctx.clip()
    dial(ctx, radius, -magic * 1.6 - .17 * seconds, magic)
    for (const direction of [-1, 1]) {
      const tilt = direction * (.47 + .09 * Math.sin(seconds * .85))
      orbit(ctx, radius * 1.34, radius * .51, tilt, magic)
      ctx.save()
      ctx.rotate(tilt)
      const a = seconds * 1.1 + direction * 1.6
      ctx.fillStyle = '#fffbd3'
      star(ctx, radius * 1.34 * Math.cos(a), radius * .51 * Math.sin(a), size * .25 * magic)
      ctx.restore()
    }
    ctx.restore()
    for (const d of [-1, 1]) {
      stamp(ctx, d * size * 4.46 * magic, 0, size * .63)
      const length = size * 7.7 * magic
      const line = d * size * .86
      ctx.fillStyle = '#ffbc5533'
      ctx.fillRect(-length / 2, line - 1, length, 3)
      ctx.fillStyle = '#fff2c9'
      ctx.fillRect(-length / 2, line, length, 1)
    }
    stamp(ctx, 0, -1.72 * size, size * (1 + .22 * pulse))
    for (let i = 0; i < motes.length; i++) {
      const mote = motes[i]
      const speed = mote.speed * (1 - .42 * narrow)
      const p = (mote.offset + magic * .73 + seconds * speed) % 1
      const a = 15 * p + i * 9 + 3 * magic
      const spread = size * p ** (1 + narrow * 2) * mote.width
      const arc = size * (.32 * Math.sin(10 * p + seconds * 1.7) + .23 * breeze) * Math.sin(Math.PI * p)
      const dx = (palmX - x) * (1 - p ** (1 + 3 * narrow)) + Math.cos(a) * spread + arc
      const dy = (palmY - y) * (1 - p) + Math.sin(a) * spread * .61
      if (Math.abs(dy) > size * .78 || Math.abs(dx) > size * 4) {
        const fade = smooth(0, .09, p) * (1 - smooth(.85, 1, p))
        ctx.globalAlpha = magic * fade * (.72 + .28 * Math.sin(6 * seconds + i))
        stamp(ctx, dx, dy, size, mote.tile)
      }
    }
    ctx.restore()
  }
}

import { butterflies, flowers, type Pictures } from './art'
import { mix, smooth, type Shot } from './motion'

// The software path draws the same choreography and artwork on devices
// without WebGL 2. Coordinates are fractions of the viewport height.
export function createWorld(canvas: HTMLCanvasElement, art: Pictures) {
  const surface = document.createElement('canvas')
  const paint = surface.getContext('2d', { alpha: false })!
  const screen = canvas.getContext('2d', { alpha: false })!
  let aspect = 1
  let current: Shot
  const touches: { x: number; y: number; time: number; strength: number }[] = []

  function resize() {
    aspect = canvas.clientWidth / canvas.clientHeight
    const h = Math.round(Math.min(1050, canvas.clientHeight * devicePixelRatio, Math.sqrt(1_600_000 / aspect)))
    surface.width = canvas.width = Math.round(h * aspect)
    surface.height = canvas.height = h
    paint.setTransform(h, 0, 0, h, 0, 0)
    screen.setTransform(h, 0, 0, h, 0, 0)
  }

  function figure(s: Shot) {
    const water = s.horizon + s.eye * s.size
    if (s.rise <= 0) return
    for (const direction of [1, -1]) {
      paint.save()
      paint.translate(aspect * .5 - s.x * s.size, water)
      paint.scale(s.size, s.size * direction)
      paint.globalAlpha = (direction === 1 ? 1 : .53) * (1 - s.vanish)
      paint.beginPath()
      paint.rect(-1, -1.5, 2, 1.5)
      paint.clip()
      paint.translate(0, 1 - s.rise)
      paint.drawImage(art.mantle, 800, 147, 174, 570, -.063, -.626, .126, .317)
      for (const side of [-1, 1]) {
        paint.save()
        paint.translate(side * .035, -.748)
        paint.scale(side * s.reach, 1)
        paint.rotate(.06 + (1 - s.lift) * .562 + .54 * (1 - s.open))
        paint.drawImage(art.wing, 0, -.51, .627, .565)
        paint.restore()
        paint.save()
        paint.translate(0, -.633)
        paint.scale(side, 1)
        paint.rotate(.78 * (1 - s.train) + .023 * Math.sin(1.84 * s.time))
        paint.drawImage(art.mantle, 887, 0, 887, 887, 0, -.084, .65, .504)
        paint.restore()
      }
      const unit = 1 / 1506
      const toes = 1520
      const hem = 776
      const legHeight = art.guardian.naturalHeight - hem
      for (const side of [-1, 1]) {
        const start = side < 0 ? 0 : 512
        const height = legHeight * unit * (side < 0 ? 1 : 1 - s.stride * .33)
        paint.drawImage(art.guardian, start, hem, 512, legHeight,
          (start - 512) * unit, (hem - toes) * unit, 512 * unit, height)
      }
      paint.drawImage(art.guardian, 0, 0, 1024, hem, -512 * unit, -toes * unit, 1024 * unit, hem * unit)
      paint.restore()
    }
  }

  function drift(s: Shot, flying: boolean) {
    const items = flying ? butterflies : flowers
    for (const [i, [left, drop, diameter, type]] of items.entries()) {
      const scale = 1 / Math.max(.1, 1 - drop * s.travel * 1.55)
      const x = (.5 + left * scale ** .85 * (1 + .366 * s.progress)) * aspect - s.x
      const y = s.horizon + drop * scale + s.progress * .047
      const w = diameter * scale * mix(.625, 1.06, s.wide)
      if (x < -w || x > aspect + w || y > 1 + w) continue
      const lift = .04 + .023 * Math.sin(s.time * 1.1 + i)
      for (const side of [1, -1]) {
        paint.save()
        paint.translate(x + Math.sin(i + .96 * s.time) * .011, y)
        paint.scale(w, side * w)
        paint.globalAlpha = side === 1 ? .93 : .44
        if (flying) {
          paint.translate(0, -lift / w)
          paint.rotate(Math.cos(i + s.time) * .5)
          paint.scale(.65 + .32 * Math.sin(s.time * 8 + i), .6)
          paint.drawImage(art.butterfly, -.5, -.35, 1, .7)
        } else {
          paint.drawImage(art.blooms, type % 3 * 512, Math.floor(type / 3) * 512, 512, 512, -.5, -.56, 1, .675)
        }
        paint.restore()
      }
    }
  }

  function rings(x: number, y: number, reach: number, phase: number, strength: number) {
    for (let i = 0; i < 5; i++) {
      const t = (phase + i / 5) % 1
      const size = reach * t
      screen.beginPath()
      screen.ellipse(x, y, size, size * Math.max(.107, (y - current.horizon) * .83), 0, 0, 2 * Math.PI)
      screen.strokeStyle = `rgba(165,223,255,${strength * Math.sin(t * Math.PI)})`
      screen.lineWidth = .0006 + t * .002
      screen.stroke()
    }
  }

  function render(s: Shot) {
    current = s
    const h = s.horizon
    const width = Math.max(.83, aspect * 1.055) * (1 + .116 * s.progress)
    const height = Math.max(.56, h + .043, 1 - h) * (1 + .09 * s.progress)
    for (const side of [1, -1]) {
      paint.save()
      paint.translate((aspect - width) * .5 - s.x * .37, h)
      paint.scale(1, side)
      paint.drawImage(art.skyline, 0, -height, width, height + .001)
      paint.restore()
    }
    const shade = paint.createLinearGradient(0, h, 0, 1)
    shade.addColorStop(0, '#03144220')
    shade.addColorStop(1, '#010824c4')
    paint.fillStyle = shade
    paint.fillRect(0, h, aspect, 1 - h)
    figure(s)
    drift(s, false)
    drift(s, true)
    screen.drawImage(surface, 0, 0, aspect, 1)

    // Refract narrow strips only below the waterline. Preserve the actor
    // in front of the distant reflection down to the point of contact.
    const step = 3 / canvas.height
    for (let y = h + s.eye * s.size; y < 1; y += step) {
      const wave = Math.sin(183 * y + s.time * 2) + Math.sin(311 * y - s.time)
      const source = (y + wave * .0028) * canvas.height
      screen.drawImage(surface, 0, source, canvas.width, 3, wave * .0014, y, aspect, step)
    }
    const contact = h + s.eye * s.size
    const center = aspect * .5 - s.x * s.size
    if (s.frame > 2) {
      rings(center, contact, .6 * s.size, .29 * s.time + s.progress, smooth(2, 11, s.frame) * .58)
      screen.save()
      screen.translate(center, contact)
      screen.scale(1, .21)
      const glow = screen.createRadialGradient(0, 0, 0, 0, 0, s.size * .65)
      glow.addColorStop(0, '#c6f8ff')
      glow.addColorStop(1, '#8ee9ff00')
      screen.globalAlpha = .35 + .6 * s.splash
      screen.fillStyle = glow
      screen.fillRect(-1, -1, 2, 2)
      screen.restore()
    }
    if (s.frame < 16) {
      const size = mix(.28, .376, s.wide)
      const top = mix(.755, .675, s.wide) + smooth(0, 15, s.frame) * .36
      rings(aspect * .5, top + .214, .34, s.time * .18, .32)
      screen.drawImage(art.flask, aspect * .5 - size * .55, top - .06 * size, size * 1.094, size)
    }
    for (const touch of touches) {
      const age = s.time - touch.time
      if (age < 2) rings(touch.x * aspect, touch.y, .143 * age, age, (1 - age * .5) * touch.strength)
    }
  }

  function ripple(x: number, y: number, strength: number) {
    if (!current || current.reduced || y < current.horizon) return false
    touches.push({ x, y, time: current.time, strength })
    if (touches.length > 4) touches.shift()
    return true
  }
  resize()
  return { resize, render, ripple }
}

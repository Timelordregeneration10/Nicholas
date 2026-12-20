import { isHigh } from '../data/library'
import { clamp, DISK_WIDTH, randomSequence, TAU } from './math'
import type { SkyRenderer } from './renderer'
import type { View } from './view'
import nebulaUrl from '../assets/nebula.webp'

// The same camera projection, picking and catalogue work without WebGL2.
export function flat(canvas: HTMLCanvasElement, view: View): SkyRenderer {
  const ctx = canvas.getContext('2d', { alpha: false })!
  const nebula = new Image()
  nebula.crossOrigin = 'anonymous'
  nebula.src = nebulaUrl
  const random = randomSequence(5202)
  const grains = Array.from({ length: 3000 }, () => [random(), random(), random() ** 4 * 0.55])
  const sprites = new Map<string, HTMLCanvasElement>()
  let visible = new Set(view.stars.map((_, i) => i))

  function sprite(color: string) {
    const cached = sprites.get(color)
    if (cached) {
      return cached
    }
    const image = document.createElement('canvas')
    image.width = image.height = 96
    const c = image.getContext('2d')!
    const glow = c.createRadialGradient(48, 48, 0, 48, 48, 48)
    glow.addColorStop(0, 'white')
    glow.addColorStop(0.08, color)
    glow.addColorStop(0.19, color + '85')
    glow.addColorStop(0.48, color + '30')
    glow.addColorStop(1, color + '00')
    c.fillStyle = glow
    c.fillRect(0, 0, 96, 96)
    sprites.set(color, image)
    return image
  }

  return {
    mode: 'canvas',
    ready: nebula.decode(),
    resize() {
      canvas.width = view.width * view.dpr
      canvas.height = view.height * view.dpr
      ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0)
    },
    filter(indices) {
      visible = indices
    },
    draw(time, hover, selected) {
      const { width, height, pose, roll, tilt, radius, originX, originY } = view
      ctx.fillStyle = '#06091a'
      ctx.fillRect(0, 0, width, height)
      ctx.save()
      ctx.fillStyle = '#bcdfff'
      for (const [x, y, a] of grains) {
        ctx.globalAlpha = a
        ctx.fillRect(x * width, y * height, 1, 1)
      }
      ctx.globalCompositeOperation = 'lighter'
      ctx.globalAlpha = selected === null && visible.size === view.stars.length ? 1 : 0.56
      ctx.save()
      const side = DISK_WIDTH * radius * pose.zoom
      ctx.translate(originX, originY)
      ctx.rotate(-roll)
      ctx.scale(1, Math.cos(tilt))
      ctx.rotate(-pose.spin)
      ctx.drawImage(nebula, -side / 2, -side / 2, side, side)
      ctx.globalAlpha *= 0.6
      ctx.drawImage(nebula, -side / 2, -side / 2, side, side)
      ctx.restore()
      for (const i of visible) {
        const star = view.stars[i]
        const { x, y, scale } = view.points[i]
        const hot = i === selected || i === hover
        const strength = star.light
        const size = scale * star.size * pose.zoom ** 0.35
        const phase = star.phase
        const pulse = 0.66 * Math.sin(time * (1.85 + 2.6 * (phase * 83.17 % 1)) + phase * 31) +
          0.34 * Math.sin(time * (5.2 + 3.3 * (phase * 149.43 % 1)) + phase * 71)
        const cycle = (time * (0.09 + 0.11 * (phase * 149.43 % 1)) + phase * 37) % 1 - 0.5
        const glint = Math.exp(-cycle * cycle * 990) * (isHigh(star.anime) ? 1 : 0.21)
        const halo = (7 + 25 * strength ** 2 + (hot ? 14 : 0)) * size * (1 + 0.16 * pulse + 0.34 * glint)
        ctx.globalAlpha = clamp((0.28 + strength * 0.69) * (0.95 + 0.53 * pulse + 0.83 * glint))
        const glow = sprite(star.topic.color)
        ctx.drawImage(glow, x - halo, y - halo, halo * 2, halo * 2)
        ctx.fillStyle = 'white'
        ctx.beginPath()
        ctx.arc(x, y, (strength + 0.7) * size * (1 + 0.16 * pulse + 0.22 * glint), 0, TAU)
        ctx.fill()
        if (star.anime.repeat) {
          ctx.strokeStyle = star.topic.color
          ctx.beginPath()
          ctx.ellipse(x, y, 10 * size, 4 * size, -0.5, 0, TAU)
          ctx.stroke()
        }
        if (glint > 0.22) {
          ctx.globalAlpha *= glint
          ctx.drawImage(glow, x - halo, y - size, halo * 2, size * 2)
          ctx.drawImage(glow, x - size, y - halo, size * 2, halo * 2)
        }
      }
      ctx.restore()
    },
    dispose() {
      sprites.clear()
    },
  }
}

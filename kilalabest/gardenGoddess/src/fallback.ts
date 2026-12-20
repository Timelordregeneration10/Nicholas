import { createWorld as createLake } from '@lake/fallback'
import { loadArt, readImage } from './art'
import { entryWidth } from './arch'
import { guide, offering } from './guide'
import {
  archHeight, beds, dial, entry, gates, mix, names, portraitLimit, randomSequence, release,
  skies, smooth, waterStart, type Frame, type Stage,
} from './story'

// A software path for machines where a WebGL 2 context is unavailable.
// Use the original painted path, and draw on the same surface as the lake.
export function createFallback(canvas: HTMLCanvasElement, progress: number): Stage {
  const art = loadArt(progress, () => new Image(), readImage, ['marble', 'wisteria', 'plume'])
  const lake = createLake(canvas, art.lake)
  const brush = canvas.getContext('2d')!
  const random = randomSequence(124)
  const points = Array.from({ length: 104 }, () => [random(), random(), random()])
  const contacts: { x: number; y: number; birth: number; strength: number }[] = []
  const colors = ['#ffbe74', '#8effde', '#eefcff']
  let frame: Frame | undefined

  function landscape(s: Frame, region: number) {
    const { distance, shift, yaw, horizon } = s.path
    const start = region === 0 ? 0 : gates[region - 1]
    const scale = 1.08 + .019 * Math.max(0, distance - start)
    const width = Math.max(1.35, s.aspect) * scale
    const height = Math.max(1.04, width / 1.78) + .09
    brush.drawImage(art.garden[skies[region]],
      (s.aspect - width) / 2 - shift * .07 + yaw, horizon - height * .55, width, height)
  }

  function circles(s: Frame, x: number, y: number, radius: number) {
    brush.save()
    brush.beginPath()
    brush.rect(0, 0, s.aspect, y + dial.center * radius / dial.radius)
    brush.clip()
    brush.translate(x, y)
    brush.scale(radius, radius)
    brush.shadowColor = '#ffd980'
    brush.shadowBlur = 6
    const phase = s.time * .31 + s.path.distance * .29
    for (let i = 0; i < 4; i++) {
      const angle = i < 2 ? 0 : phase * .31 + i * 1.16
      const rx = [1, 1.06, 1.31, 1.24][i]
      const ry = i < 2 ? rx : .84
      brush.strokeStyle = '#ffe39e'
      brush.lineWidth = i === 0 ? .071 : .013
      brush.beginPath()
      brush.ellipse(0, 0, rx, ry, angle, 0, Math.PI * 2)
      brush.stroke()
      if (i === 0) {
        brush.lineWidth = .045
        brush.strokeStyle = '#354685'
        brush.stroke()
      }
      brush.save()
      brush.rotate(angle)
      if (i > 1) {
        for (let n = 0; n < 4; n++) {
          const a = phase * i + n * Math.PI / 2
          brush.fillStyle = ['#89dcff', '#f9c172', '#ceabff', '#e59475'][n]
          brush.beginPath()
          brush.arc(rx * Math.cos(a), ry * Math.sin(a), .052, 0, Math.PI * 2)
          brush.fill()
        }
      }
      brush.restore()
    }
    brush.restore()
  }

  function entrance(s: Frame) {
    const depth = entry.distance - s.path.distance
    if (depth < .05) {
      return
    }
    const scale = s.path.focal / depth
    const x = s.aspect * .5 + s.path.yaw - s.path.shift * scale
    const floor = s.path.horizon + s.path.eye * scale
    const height = entry.height * scale
    const width = height * .95 * entryWidth(s.aspect)
    brush.drawImage(art.garden.arcade, x - width / 2, floor - height, width, height)
  }

  function gate(s: Frame, region: number) {
    if (region >= gates.length) {
      return
    }
    const depth = gates[region] - s.path.distance
    if (depth < .05 || depth > 10.5) {
      return
    }
    const scale = s.path.focal / depth
    const x = s.aspect * .5 + s.path.yaw - s.path.shift * scale
    const floor = s.path.horizon + s.path.eye * scale
    const center = floor - dial.center * scale
    const size = archHeight * scale
    const radius = .264 * size
    const spring = floor - .56 * size
    brush.save()
    brush.beginPath()
    if (region === 0) {
      brush.arc(x, spring, radius, Math.PI, 2 * Math.PI)
      brush.lineTo(x + radius, floor)
      brush.lineTo(x - radius, floor)
    } else {
      brush.arc(x, center, dial.radius * scale, 0, Math.PI * 2)
    }
    brush.clip()
    brush.globalAlpha = 1 - smooth(6.2, 9.8, depth)
    landscape(s, region + 1)
    brush.restore()
    brush.save()
    brush.globalAlpha = 1 - smooth(7.5, 10.5, depth)
    if (region === 0) {
      brush.drawImage(art.garden.arcade, x - .475 * size, floor - size, .95 * size, size)
    } else {
      circles(s, x, center, dial.radius * scale)
    }
    brush.restore()
  }

  function wreath() {
    brush.strokeStyle = '#ffe6de'
    brush.fillStyle = '#d6b4ff99'
    brush.shadowColor = '#c69afb'
    for (const radius of [.121, .155, .165]) {
      brush.beginPath()
      brush.arc(0, 0, radius, 0, 2 * Math.PI)
      brush.stroke()
    }
    for (let i = 0; i < 8; i++) {
      brush.rotate(Math.PI / 4)
      brush.beginPath()
      brush.moveTo(0, 0)
      brush.bezierCurveTo(.071, .03, .071, .136, 0, .166)
      brush.bezierCurveTo(-.071, .136, -.071, .03, 0, 0)
      brush.stroke()
      brush.save()
      brush.translate(0, .166)
      brush.beginPath()
      for (let j = 0; j < 60; j++) {
        const t = j * Math.PI / 30
        const petal = .013 + .004 * Math.cos(5 * t)
        brush.lineTo(petal * Math.sin(t), petal * Math.cos(t))
      }
      brush.closePath()
      brush.fill()
      brush.stroke()
      brush.restore()
    }
  }

  function visitor(s: Frame) {
    const a = s.actor
    if (!a.presence) {
      return
    }
    brush.save()
    brush.globalAlpha = a.presence
    brush.translate(a.x * s.aspect - s.panX * .018, a.top)
    brush.scale(a.size, a.size)
    brush.save()
    brush.translate(-.03, a.id === 0 ? .101 : .116)
    brush.rotate(s.time * .081)
    brush.strokeStyle = '#ffe6a2'
    brush.lineWidth = .0014
    brush.shadowColor = '#ffc953'
    brush.shadowBlur = 12
    if (a.id === 0) {
      wreath()
    } else {
      nimbus()
    }
    brush.restore()
    brush.drawImage(art.garden[names[a.id]], -1 / 3, 0, 2 / 3, 1)
    brush.restore()
  }

  function nimbus() {
    for (const radius of [.172, .182, .212]) {
      brush.beginPath()
      brush.arc(0, 0, radius, 0, 2 * Math.PI)
      brush.stroke()
    }
    for (let i = 0; i < 32; i++) {
      brush.rotate(Math.PI / 16)
      brush.beginPath()
      brush.moveTo(0, .17)
      brush.lineTo(.006, .19)
      brush.lineTo(0, .22)
      brush.lineTo(-.006, .19)
      brush.closePath()
      brush.stroke()
    }
  }

  function stardust(s: Frame) {
    const [x, y] = offering(s)
    const [u, v, size, alpha] = guide(s, x, y)
    brush.save()
    brush.translate(s.aspect * .5, .5)
    brush.globalAlpha = alpha
    brush.shadowColor = '#ffcf40'
    brush.shadowBlur = 12
    const w = size * (.79 + .21 * Math.cos(13 * s.time))
    brush.drawImage(art.garden.sylph, u - w * .5, -v - .32 * size, w, .64 * size)
    const t = s.actor.gift
    if (t > 0 && t < 1) {
      const dx = (s.handX - .5) * s.aspect
      const dy = s.handTop + s.handSize * .44 - .5
      brush.fillStyle = colors[s.actor.id]
      for (let i = 0; i < 22; i++) {
        const k = Math.max(0, t * 1.33 - .015 * i)
        const wave = Math.sin(k * Math.PI)
        const drift = (s.actor.id === 0 ? -.21 : .17) * wave * Math.cos(k * 3.1)
        brush.globalAlpha = k >= 1 ? 0 : (1 - i / 22) * Math.sin(Math.PI * t)
        brush.beginPath()
        brush.arc(mix(x, dx, k) + drift, mix(-y, dy, k) - wave * .095,
          .015 * (1 - i / 22), 0, Math.PI * 2)
        brush.fill()
      }
    }
    brush.restore()

    for (const touch of contacts) {
      const age = s.time - touch.birth
      if (age >= 1.35) {
        continue
      }
      brush.save()
      brush.translate(touch.x * s.aspect, touch.y - age * .038)
      brush.globalAlpha = (1 - smooth(0, 1.35, age)) * (1 - s.path.toLake)
      brush.fillStyle = '#ffe598'
      for (let i = 0; i < 14; i++) {
        const radius = (.058 + .034 * Math.cos(17 * i)) * touch.strength * (1 - Math.exp(-age * 3))
        const a = age + i * 2.4
        brush.beginPath()
        brush.arc(radius * Math.cos(a), radius * Math.sin(a), .0031, 0, 2 * Math.PI)
        brush.fill()
      }
      brush.restore()
    }
  }

  function releaseStars(s: Frame) {
    const phase = (s.progress - release.from) / (release.to - release.from)
    if (phase < 0 || phase > 1.3) {
      return
    }
    brush.save()
    brush.translate(s.aspect * .5, 0)
    brush.shadowBlur = 15
    brush.globalCompositeOperation = 'lighter'
    for (let star = 0; star < colors.length; star++) {
      brush.shadowColor = brush.fillStyle = colors[star]
      for (let i = 0; i < 16; i++) {
        const moment = phase - star * .022 - i * .011
        const t = smooth(.28, 1, moment)
        const turn = star * 2 * Math.PI / 3 + 4.26 * t + s.time * .21
        const lift = Math.sin(Math.PI * t)
        const x = lift * Math.min(.19, s.aspect * .32) * Math.cos(turn) - t * s.lake.x * s.lake.size
        const start = s.handTop + .44 * s.handSize * (1 - smooth(.012, .33, moment))
        const y = mix(start, s.lake.horizon + s.lake.gap, t) - lift * (.188 + .082 * Math.sin(turn))
        brush.globalAlpha = smooth(0, .28, moment) * (1 - smooth(.955, 1.07, moment))
        brush.beginPath()
        brush.arc(x, y, .009 * (1 - i / 16), 0, 2 * Math.PI)
        brush.fill()
      }
    }
    brush.restore()
  }

  function shadeText(s: Frame) {
    if (!s.message && !s.intro) {
      return
    }
    const portrait = s.aspect <= portraitLimit
    const end = s.chapter === 3
    const x = s.intro || portrait ? .5 : s.chapter === 1 || end ? .76 : .25
    const y = s.intro ? .475 : portrait ? (end ? .155 : .79) : end ? .54 : .46
    brush.save()
    brush.translate(x * s.aspect, y)
    brush.scale(s.aspect * (portrait ? .91 : .355), portrait ? .202 : .48)
    const shade = brush.createRadialGradient(0, 0, 0, 0, 0, 1)
    shade.addColorStop(0, '#070528da')
    shade.addColorStop(1, '#07052800')
    brush.fillStyle = shade
    brush.globalAlpha = Math.max(s.message * (end ? .61 : .87), s.intro * .87)
    brush.fillRect(-1, -1, 2, 2)
    brush.restore()
  }

  function render(s: Frame) {
    frame = s
    if (s.path.toLake > 0) {
      lake.render(s.lake)
      releaseStars(s)
    }
    if (s.progress >= waterStart) {
      shadeText(s)
      return
    }
    const h = canvas.height
    const region = s.actor.id
    const width = s.aspect
    brush.save()
    brush.setTransform(h, 0, 0, h, 0, 0)
    brush.globalAlpha = 1 - s.path.toLake
    landscape(s, region)
    gate(s, region)
    entrance(s)
    if (region === 0 && s.actor.presence > 0) {
      brush.save()
      brush.globalAlpha = .33 * s.actor.presence
      brush.fillStyle = '#442b60'
      brush.fillRect(0, 0, width, 1)
      brush.restore()
    }
    visitor(s)
    const bed = art.garden[beds[region]]
    for (let i = 0; i < 4; i++) {
      const k = (s.path.distance / 3.7 + Math.floor(i / 2) * .5) % 1
      const scale = .63 + k * .83
      brush.globalAlpha = Math.sin(k * Math.PI) * (1 - s.path.toLake)
      const x = (.23 + k * .13) * width
      brush.drawImage(bed, i % 2 ? width - x : x - scale, .8 + k * .058, scale, .4 * scale)
    }
    brush.fillStyle = '#ffdf91'
    for (const [x, y, phase] of points) {
      const t = (s.time * .12 + phase + .044 * s.path.distance) % 1
      brush.globalAlpha = Math.sin(t * Math.PI) * (1 - s.path.toLake)
      brush.beginPath()
      brush.arc(x * width + .043 * Math.sin(t * 5.), y - t * .18, .001 + t * .003, 0, Math.PI * 2)
      brush.fill()
    }
    brush.globalAlpha = 1 - s.path.toLake
    if (s.flask > 0 && s.path.toLake < 1) {
      brush.drawImage(art.lake.flask, s.handX * width - .55 * s.handSize, s.handTop - .06 * s.handSize,
        1.094 * s.handSize, s.handSize)
    }
    stardust(s)
    shadeText(s)
    brush.restore()
  }

  function touch(x: number, y: number, strength: number) {
    if (!frame || frame.reduced) {
      return false
    }
    if (frame.path.toLake >= .8) {
      return lake.ripple(x, y, strength)
    }
    contacts.push({ x, y, birth: frame.time, strength })
    if (contacts.length > 4) {
      contacts.shift()
    }
    return true
  }
  return { render, resize: lake.resize, touch, ready: art.ready, dispose: art.dispose }
}

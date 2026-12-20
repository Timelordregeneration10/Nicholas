import type { World } from './index'
import { clamp, ramp } from '../math'
import { works } from '../works'
import type { SandBed } from '../lake/sand'
import { liftStart, masonry, outline, socketAt, stonePose, washEnd } from '../lake/stones'
import { centreZ, diveCamera, eyeDistance, span } from './camera'
import { cardOpacity, type Journey } from '../motion'
import { Shoal } from './swimmers'
import still from '../art/still.webp'
import deep from '../art/chain.webp'
import wide from '../art/anchor-wide.webp'
import tall from '../art/anchor-tall.webp'
import sand from '../art/sand.webp'
import { sky } from '../../../story/sky'
import { task } from '../../../story/prewarm'
import { root } from '../page'
import carving from '../art/relic.webp'
import tuff from '../art/tuff.webp'

// Canvas 2D shares the gestures, simulation and timing of the WebGL scene.
// The sea and anchor use stills from the same camera on this path.
export async function flatWorld(canvas: HTMLCanvasElement, bed: SandBed, entry: number): Promise<World> {
  const fallback = document.createElement('canvas')
  fallback.id = canvas.id
  fallback.ariaHidden = 'true'
  canvas.replaceWith(fallback)
  const context = fallback.getContext('2d')!
  const mask = document.createElement('canvas')
  mask.width = bed.columns
  mask.height = bed.rows
  const brush = mask.getContext('2d')!
  const field = brush.createImageData(mask.width, mask.height)
  const layer = document.createElement('canvas')
  const paint = layer.getContext('2d')!
  const shoal = new Shoal()
  async function load(url: string) {
    const image = new Image()
    image.crossOrigin = 'anonymous'
    image.src = url
    try {
      await image.decode()
    } catch (error) {
      console.warn('预览贴图不可用', error)
    }
    return image
  }
  const visible = works.filter((_, i) => cardOpacity(Math.abs(i - entry)) > 0)
  const [water, chain] = await Promise.all([still, deep, ...visible.map(work => work.cover)].map(load))
  const links = root.querySelectorAll<HTMLElement>('.card')
  links.forEach((link, i) => {
    link.style.backgroundImage = `url("${works[i].cover}")`
  })
  const floorImages = Promise.all([sand, carving, tuff, wide, tall].map(load))
  const floor = task(floorImages)
  function courses() {
    const { cells, diameter } = masonry(innerWidth / innerHeight)
    return { diameter, cells: cells.map(cell => ({ cell, path: outline(cell) })) }
  }
  let grid = courses()
  let version = -1
  let lastCard = -1

  function resize() {
    const ratio = Math.min(1.5, devicePixelRatio)
    fallback.width = Math.round(innerWidth * ratio)
    fallback.height = Math.round(innerHeight * ratio)
    context.setTransform(ratio, 0, 0, ratio, 0, 0)
    layer.width = innerWidth
    layer.height = innerHeight
    version = -1
    grid = courses()
  }

  function cover(image: HTMLImageElement | HTMLCanvasElement) {
    if (!image.width) {
      context.fillStyle = '#0d243b'
      context.fillRect(0, 0, innerWidth, innerHeight)
      return
    }
    const scale = Math.max(innerWidth / image.width, innerHeight / image.height)
    const width = image.width * scale
    const height = image.height * scale
    context.drawImage(image, (innerWidth - width) / 2, (innerHeight - height) / 2, width, height)
  }

  function lake(flight: number, reduced: boolean) {
    const [sediment, relief, rock] = floor()!
    cover(sky)
    const { cells, diameter } = grid
    const charge = ramp(flight, socketAt, liftStart)
    const glow = charge < .6 ? '#6ee0ff' : '#ffcf70'
    for (const { cell, path } of cells) {
      const pose = stonePose(cell, flight, reduced)
      if (!pose.scale || pose.z >= eyeDistance * 0.97 || (!bed.cleared && !flight)) {
        continue
      }
      const f = innerHeight * eyeDistance / (eyeDistance - pose.z)
      const scale = f * pose.scale
      const r = diameter * scale
      context.save()
      context.translate(innerWidth / 2 + pose.x * f, innerHeight / 2 - pose.y * f)
      context.rotate(pose.rz)
      context.scale(Math.cos(pose.ry), Math.cos(pose.rx))
      context.beginPath()
      for (const p of path) {
        context.lineTo((p.x - cell.x) * scale, (cell.y - p.y) * scale)
      }
      context.closePath()
      context.save()
      context.clip()
      context.fillStyle = '#453e31'
      context.fillRect(-scale, -scale, 2 * scale, 2 * scale)
      if (cell.outer < diameter * 0.5 && relief.naturalWidth) {
        context.drawImage(relief, -cell.x * scale - r / 2, cell.y * scale - r / 2, r, r)
      } else if (rock.naturalWidth) {
        context.drawImage(rock, -scale / 2, -scale / 2, scale, scale)
      }
      context.fillStyle = '#02122388'
      context.fillRect(-scale, -scale, 2 * scale, 2 * scale)
      context.restore()
      const lit = cell.inner < diameter * .56 * charge
      context.lineWidth = lit ? 2.3 : 1.2
      context.strokeStyle = lit ? glow : '#b880428c'
      context.shadowColor = lit ? glow : '#61331c'
      context.shadowBlur = lit ? 13 : 3
      context.stroke()
      context.restore()
    }
    if (flight >= washEnd) {
      return
    }
    if (version !== bed.version) {
      for (let i = 0; i < bed.heights.length; i++) {
        field.data[4 * i + 3] = 255 * ramp(bed.heights[i], 0.12, 0.48)
      }
      brush.putImageData(field, 0, 0)
      version = bed.version
      paint.globalCompositeOperation = 'copy'
      paint.translate(0, innerHeight)
      paint.scale(1, -1)
      paint.drawImage(mask, 0, 0, innerWidth, innerHeight)
      paint.resetTransform()
      paint.globalCompositeOperation = 'source-in'
      if (sediment.naturalWidth) {
        paint.drawImage(sediment, 0, 0, innerWidth, innerHeight)
        paint.globalCompositeOperation = 'source-atop'
      }
      paint.fillStyle = '#030f1cd9'
      paint.fillRect(0, 0, innerWidth, innerHeight)
    }
    context.save()
    context.globalAlpha *= 1 - ramp(flight, 0, washEnd)
    context.drawImage(layer, 0, 0)
    context.restore()
  }

  function column(journey: Journey) {
    const depth = ramp(journey.position, 0, journey.last)
    if (depth < 1) {
      cover(water)
    }
    if (depth > 0) {
      context.globalAlpha = depth
      cover(chain)
      context.globalAlpha = 1
    }
  }

  // At the anchor pause the base of the casting sits four fifths of
  // the way down the frame. Tilt past it along the same arc as in 3D.
  const base = .813
  const feather = .105
  function descend(journey: Journey) {
    const [sediment, , , landscape, portrait] = floor()!
    const camera = diveCamera(journey)
    const c = Math.cos(camera.pitch)
    const s = -Math.sin(camera.pitch)
    const offset = eyeDistance * (camera.height * c - camera.z * s) / (camera.height * s + camera.z * c)
    const top = Math.min(0, .5 + offset - base)
    const foot = (1 + top) * innerHeight
    if (foot > 0) {
      const reveal = ramp(journey.sink, .03, .418)
      if (reveal < 1) {
        cover(chain)
      }
      context.save()
      context.globalAlpha = reveal
      context.translate(0, top * innerHeight)
      cover(innerWidth / innerHeight < .7 ? portrait : landscape)
      context.restore()
    }
    if (!sediment.naturalWidth) {
      return
    }
    const start = foot - feather * innerHeight
    for (let y = Math.max(0, Math.floor(start)); y < innerHeight; y += 2) {
      context.globalAlpha = ramp(y, start, foot)
      const slope = (y / innerHeight - 0.5) / eyeDistance
      const distance = camera.height / Math.max(0.01, s + c * slope)
      const z = camera.z - (c - s * slope) * distance
      const v = Math.abs((0.5 + (z - centreZ) / span) % 1)
      context.drawImage(sediment, 0, v * (sediment.height - 2), sediment.width, 2, 0, y, innerWidth, 2)
      context.fillStyle = '#030f1cd9'
      context.fillRect(0, y, innerWidth, 2)
    }
    context.globalAlpha = 1
  }

  // Keep the shoreline above the viewer until the wave reaches the top.
  function submerge(immersion: number, time: number, width: number, height: number) {
    if (immersion >= .75) {
      fallback.style.clipPath = ''
      return
    }
    const phase = time * .89 + immersion * 7
    const front = 1.14 - 1.3 * ramp(immersion, .06, .75)
    const points = []
    for (let i = 0; i <= 60; i++) {
      const x = (i / 60 - .5) * width / height
      const wave = .031 * Math.sin(7 * x + phase) + .013 * Math.sin(22 * x - phase)
      points.push((i / 60 * 100) + '% ' + ((front - wave) * 100) + '%')
    }
    fallback.style.clipPath = 'polygon(' + points.join(',') + ',100% 120%,0% 120%)'
  }

  return {
    resize,
    async preload(report) {
      report(.5)
      await Promise.all(works.filter(work => !visible.includes(work)).map(work => load(work.cover)))
      report(.75)
      await floorImages
      report(1)
    },
    ready(position, last) {
      return position <= last || !!floor()
    },
    draw(frame, plates, _, samples) {
      const { journey, time, reduced, height, width } = frame
      submerge(journey.immersion, time, width, height)
      if (journey.sink >= 0.95) {
        lake(journey.flight, reduced)
      } else if (journey.sink > 0) {
        descend(journey)
      } else {
        column(journey)
        context.fillStyle = `rgba(4, 12, 25, ${journey.dive * 0.85})`
        context.fillRect(0, 0, width, height)
      }
      if (!reduced && !journey.inProject && !journey.sink) {
        shoal.update(time, width / height, samples)
        context.save()
        context.fillStyle = '#f1fcff'
        context.shadowColor = '#74d9ff'
        context.shadowBlur = 10
        const scale = height / (80 * Math.tan(Math.PI / 12))
        for (let i = 0; i < shoal.count; i++) {
          const { life, position } = shoal.pool[i]
          for (let j = 0; j < position.length; j += 3) {
            const x = width / 2 + position[j] * scale
            const y = height / 2 - position[j + 1] * scale
            context.globalAlpha = clamp(life - j * 0.028)
            context.beginPath()
            context.arc(x, y, j ? 1.2 : 2.8, 0, Math.PI * 2)
            context.fill()
          }
        }
        context.restore()
      }
      if (lastCard >= 0 && lastCard !== journey.selected) {
        links[lastCard].style.removeProperty('border-radius')
      }
      lastCard = journey.selected
      if (journey.inProject) {
        const plate = plates[journey.selected]
        links[journey.selected].style.borderRadius = (1 - plate.reveal) * 34 + 'px'
      }
    },
  }
}

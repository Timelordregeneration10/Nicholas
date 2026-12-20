import { framing, isStacked, mix, portraitPose, type Opening, type Pointer, type Transition } from '../motion'
import { PANEL_HEIGHT, PANEL_WIDTH, STILL_SPAN, STILL_TOP, fullWidth, plateCell } from './dimensions'
import panelSvg from '../art/panels.svg?raw'
import wordmark from '../art/kila.svg?raw'
import portraitUrl from '../art/portrait.webp'
import roomUrl from '../art/clubroom.webp'
import patternUrl from '../art/pattern.webp'

async function load(url: string) {
  const image = new Image()
  image.crossOrigin = 'anonymous'
  image.src = url
  await image.decode()
  return image
}

function paths(svg: string) {
  const doc = new DOMParser().parseFromString(svg, 'image/svg+xml')
  return Array.from(doc.querySelectorAll('path'), node => new Path2D(node.getAttribute('d')!))
}

// Browsers with GPU acceleration disabled use a single transparent render of
// the rig. They share the regular timeline, masks, measured cards and controls.
export async function createPaperStage(canvas: HTMLCanvasElement, report: (value: number) => void) {
  const context = canvas.getContext('2d')
  if (!context) {
    throw new Error('No canvas rendering context')
  }
  const ctx = context
  const [portraitMask] = paths(panelSvg)
  const letters = paths(wordmark)
  const resources = [portraitUrl, roomUrl, patternUrl]
  let completed = 0
  const [portrait, room, pattern] = await Promise.all(resources.map(async url => {
    const image = await load(url)
    completed++
    report(completed / resources.length)
    return image
  }))

  let width = 0
  let height = 0
  let ratio = 1
  let card: DOMRect

  function resize(w: number, h: number, character: DOMRect) {
    width = w
    height = h
    card = character
    ratio = Math.min(devicePixelRatio, 1.5)
    canvas.width = Math.round(w * ratio)
    canvas.height = Math.round(h * ratio)
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
  }

  function ink(intro: Opening, color: string) {
    ctx.save()
    ctx.translate(width / 2, height * (.5 + .1 * intro.drop))
    const scale = .8 * width / 1160
    ctx.scale(scale, scale)
    ctx.translate(-580, -180)
    ctx.beginPath()
    ctx.rect(intro.erase * 1160, 0, (intro.ink - intro.erase) * 1160, 360)
    ctx.clip()
    ctx.fillStyle = color
    for (const letter of letters) {
      ctx.fill(letter, 'evenodd')
    }
    ctx.restore()
  }

  function cutout(path: Path2D, x: number, y: number, w: number, h: number, angle: number) {
    ctx.translate(x, y)
    ctx.transform(Math.max(.001, Math.abs(Math.cos(angle))), Math.sin(angle) * .12, 0, 1, 0, 0)
    ctx.translate(-w / 2, -h / 2)
    ctx.scale(w / PANEL_WIDTH, h / PANEL_HEIGHT)
    ctx.clip(path)
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
  }

  function draw(intro: Opening, scene: Transition, pointer: Pointer) {
    ctx.clearRect(0, 0, width, height)
    const printing = intro.erase < 1
    if (printing) {
      const frame = plateCell(intro.sprite)
      const scale = Math.max(width / frame.width, height / frame.height)
      const w = scale * frame.width
      const h = scale * frame.height
      ctx.drawImage(pattern, frame.x, frame.y, frame.width, frame.height,
        (width - w) / 2, (height - h) / 2, w, h)
      ctx.globalCompositeOperation = 'source-in'
      ctx.fillStyle = 'black'
      ctx.fillRect(0, 0, width, height)
      ctx.globalCompositeOperation = 'source-over'
      ink(intro, 'black')
    }
    if (intro.turn * width < 2) {
      return
    }
    const pose = portraitPose(intro, scene, pointer)
    const x = mix(width / 2, card.x + card.width / 2, scene.dock)
    const y = mix(height / 2, card.y + card.height / 2, scene.dock)
    const aperture = mix(fullWidth(width, height), card.width, scene.pull)
    const size = aperture * pose.modelScale
    const shot = framing(width, height, aperture, card.width, scene.pull, pointer)
    const unit = height * pose.modelScale / shot.span
    const stillH = unit * STILL_SPAN
    const stillW = stillH * portrait.width / portrait.height
    const span = Math.min(Math.max(height, width * .72) * 1.13, aperture * 1.18)
    ctx.save()
    cutout(portraitMask, x, y, size, size * PANEL_HEIGHT / PANEL_WIDTH, pose.maskAngle)
    ctx.drawImage(room, x - span * (.86 + pointer.x * .04), y - span * .55, span * 1.84, span * 1.1)
    ctx.drawImage(portrait, x - (shot.x + .012 * pointer.x) * unit - stillW / 2,
      y - (STILL_TOP - shot.y - .008 * pointer.y) * unit, stillW, stillH)

    const light = ctx.createLinearGradient(0, 0, 0, height)
    light.addColorStop(0, '#1b0e37c9')
    light.addColorStop(isStacked(width, height) ? .27 : .31, '#1b0e3700')
    light.addColorStop(.42, '#1b0e3700')
    light.addColorStop(1, '#1b0e378c')
    ctx.globalAlpha = 1 - scene.pull
    ctx.fillStyle = light
    ctx.fillRect(0, 0, width, height)
    ctx.globalAlpha = .49 * pose.glow
    ctx.fillStyle = '#ead0ff'
    ctx.fillRect(0, 0, width, height)
    ctx.globalAlpha = 1
    if (printing) {
      ink(intro, 'white')
    }
    ctx.restore()
  }

  function dispose() {
    canvas.width = canvas.height = 0
  }

  return { draw, resize, dispose, animated: false }
}

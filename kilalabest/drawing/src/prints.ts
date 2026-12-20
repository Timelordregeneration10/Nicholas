import { CanvasTexture } from 'three'
import { task } from '../../story/prewarm'

// The title page faces the opening illustration. Each maze pair shares a spread.
export const paintings = [
  'content.jpg',
  'maze/1.jpg', 'maze/2.jpg',
  'maze/3.jpg', 'maze/4.jpg',
  'maze/5.jpg', 'maze/6.jpg',
] as const
const width = 1100
const height = 1540
const gold = '#ac793d'
const ink = '#2a3049'
type Brush = CanvasRenderingContext2D

function star(ctx: Brush, x: number, y: number, radius: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(radius, radius)
  ctx.fill(new Path2D('M0-1 Q.06-.08 .74 0 Q.06 .08 0 1 Q-.06 .08-.74 0 Q-.06-.08 0-1'))
  ctx.restore()
}

function orbit(ctx: Brush, radius: number) {
  ctx.beginPath()
  ctx.arc(0, 0, radius, 0, Math.PI * 2)
  ctx.stroke()
}

function seal(ctx: Brush, scale: number) {
  ctx.save()
  ctx.scale(scale, scale)
  ctx.strokeStyle = ctx.fillStyle = gold
  ctx.lineWidth = 2
  orbit(ctx, 150)
  orbit(ctx, 168)
  ctx.setLineDash([2, 7])
  orbit(ctx, 202)
  ctx.setLineDash([])
  for (let i = 0; i < 72; i++) {
    ctx.rotate(Math.PI / 36)
    ctx.fillRect(-1, -168, 2, i % 6 ? 6 : 17)
    if (i % 18 === 0) {
      star(ctx, 0, -202, 29)
    }
  }
  ctx.rotate(-.45)
  ctx.beginPath()
  ctx.ellipse(0, 0, 265, 65, 0, 0, Math.PI * 2)
  ctx.stroke()
  ctx.rotate(.45)
  star(ctx, -215, 63, 20)
  star(ctx, 98, 36, 23)
  star(ctx, -86, -52, 28)
  star(ctx, -44, -85, 13)
  // A two-tone quill, with the paper showing through the cuts.
  ctx.fillStyle = ink
  ctx.fill(new Path2D(`M-105 127 Q15 -36 173 -213 Q66 -177 23 -93 L25 -62
    L16 -81 Q-18 -44 -26 2 L-17 -5 Q-48 25 -57 60 Z`))
  ctx.fillStyle = gold
  ctx.fill(new Path2D(`M-62 81 Q34 -51 175 -207 Q167 -143 124 -88 L80 -66
    L110 -69 Q85 -34 50 -15 L28 -12 L37 -7 Z`))
  ctx.restore()
}

function text(ctx: Brush, value: string, y: number, size: number, space: number, italic = false) {
  ctx.save()
  ctx.fillStyle = ink
  ctx.textAlign = 'center'
  ctx.font = italic ? `italic ${size}px Georgia, serif` : `${size}px Cinzel, serif`
  ctx.letterSpacing = space + 'px'
  ctx.fillText(value, width / 2 + space / 2, y)
  ctx.restore()
}

function bookplate(ctx: Brush, end: boolean) {
  ctx.save()
  ctx.strokeStyle = gold
  ctx.lineWidth = 2
  ctx.strokeRect(63, 67, width - 126, height - 134)
  ctx.strokeRect(74, 78, width - 148, height - 156)
  for (const x of [74, width - 74]) {
    for (const y of [78, height - 78]) {
      ctx.fillStyle = gold
      star(ctx, x, y, 45)
    }
  }
  ctx.translate(width / 2, 538)
  seal(ctx, 1)
  ctx.restore()
  text(ctx, end ? 'Fin' : 'Sketchbook', 962, end ? 185 : 146, 0, true)
  text(ctx, end ? 'THE LAST LEAF' : 'NICHOLAS', 1075, 32, 13)
  ctx.fillStyle = gold
  star(ctx, width / 2, 1274, 32)
  for (const x of [317, 593]) {
    ctx.fillRect(x, 1273, 190, 2)
  }
}

function folio(ctx: Brush, n: number) {
  ctx.fillStyle = gold
  star(ctx, 476, 1468, 10)
  star(ctx, 624, 1468, 10)
  text(ctx, String(n).padStart(2, '0'), 1480, 32, 3)
}

function crop(ctx: Brush, image: HTMLImageElement, zoom = 1, focusX = .5, focusY = .5,
  x = 65, y = 74, w = width - 130, h = height - 202) {
  const factor = Math.min(image.width / w, image.height / h) / zoom
  const sw = factor * w
  const sh = factor * h
  const sx = Math.max(0, Math.min(image.width - sw, image.width * focusX - sw / 2))
  const sy = Math.max(0, Math.min(image.height - sh, image.height * focusY - sh / 2))
  ctx.drawImage(image, sx, sy, sw, sh, x, y, w, h)
  ctx.strokeStyle = '#99774e75'
  ctx.lineWidth = 1.5
  ctx.strokeRect(x - 5, y - 5, w + 10, h + 10)
}

function print(draw: (ctx: Brush) => void, scale = 1) {
  const canvas = document.createElement('canvas')
  canvas.width = width * scale
  canvas.height = height * scale
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    throw new Error('无法创建纸张纹理')
  }
  ctx.scale(scale, scale)
  ctx.imageSmoothingQuality = 'high'
  ctx.fillStyle = '#fff9eb'
  ctx.fillRect(0, 0, width, height)
  draw(ctx)
  const texture = new CanvasTexture(canvas)
  texture.anisotropy = 4
  return texture
}

export async function loadPrints(
  urls: { opening: string, cover: string, maze: string[] },
  upload: (texture: CanvasTexture) => Promise<void>,
  disposed: () => boolean,
) {
  async function load(url: string) {
    const image = new Image()
    image.src = url
    await image.decode()
    return image
  }
  function full(image: HTMLImageElement, page: number) {
    return print(ctx => {
      const scale = Math.min((width - 130) / image.width, (height - 202) / image.height)
      const w = image.width * scale
      const h = image.height * scale
      crop(ctx, image, 1, .5, .5, (width - w) / 2, (height - 54 - h) / 2, w, h)
      folio(ctx, page)
    }, page === 1 ? 2 : 1)
  }
  // The opening scan only needs the pixels sampled by the 2x leaf.
  // The viewer still requests the original JPEG when a page is opened.
  const [opening] = await Promise.all([load(urls.opening), document.fonts.load('32px Cinzel')])
  const title = print(ctx => bookplate(ctx, false))
  const faces = Array.from({ length: paintings.length + 1 }, () => ({ value: title }))
  const jacket = { value: title }
  await upload(title)
  faces[1].value = full(opening, 1)
  await upload(faces[1].value)

  // Give each pair the full connection before fetching the next one.
  // A turn needs the two faces it reveals, not the last pages of the book.
  const spreadSize = 2
  async function spread(offset: number) {
    if (disposed()) {
      return false
    }
    const images = await Promise.all(urls.maze.slice(offset, offset + spreadSize).map(load))
    for (const [index, image] of images.entries()) {
      if (disposed()) {
        return false
      }
      const page = offset + index + spreadSize
      faces[page].value = full(image, page)
      await upload(faces[page].value)
    }
    return true
  }
  const spreads = []
  let previous = Promise.resolve(true)
  for (let offset = 0; offset < urls.maze.length; offset += spreadSize) {
    previous = previous.then(() => spread(offset))
    spreads.push(task(previous))
  }
  async function binding() {
    const cover = await load(urls.cover)
    if (disposed()) {
      return false
    }
    jacket.value = print(ctx => ctx.drawImage(cover, 0, 0, width, height))
    await upload(jacket.value)
    return true
  }
  return { faces, jacket, spreads, coverReady: task(binding()) }
}

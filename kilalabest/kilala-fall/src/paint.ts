// The face uses an orthographic UV projection onto the front of the head.
// Coordinates here are millimetres in that projection, with Y pointing down.
export interface Expression {
  blink: number
  lookX: number
  lookY: number
  surprise: number
  smile: number
}

type Brush = CanvasRenderingContext2D
type Color = string | CanvasGradient

const skin = '#ffede6'
const ink = '#512638'
const tau = 2 * Math.PI
const faceSpan = 256
const center = faceSpan / 2
const eyeX = 44
const eyeY = 149
const gazeRange = 6
const convergence = 1.1
export const faceSize = 1536
export const irisSpan = 64

export function eyePosition(face: Expression) {
  const x = center + face.lookX * gazeRange
  const half = eyeX - convergence
  return {
    left: x - half, right: x + half, y: eyeY + face.lookY * gazeRange - .65,
    width: 1 - .09 * face.surprise, height: 1 - .05 * face.surprise,
    shade: eyeY + 21 * face.blink - 4 * face.surprise + face.smile,
  }
}

function oval(ctx: Brush, x: number, y: number, rx: number, ry: number, color: Color, angle = 0) {
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.ellipse(x, y, rx, ry, angle, 0, tau)
  ctx.fill()
}

function shape(ctx: Brush, path: string, fill: Color) {
  ctx.fillStyle = fill
  ctx.fill(new Path2D(path))
}

function line(ctx: Brush, path: string, color: Color, width: number) {
  ctx.strokeStyle = color
  ctx.lineWidth = width
  ctx.stroke(new Path2D(path))
}

function gradient(ctx: Brush, y1: number, y2: number, colors: [number, string][]) {
  const g = ctx.createLinearGradient(0, y1, 0, y2)
  for (const [at, color] of colors) {
    g.addColorStop(at, color)
  }
  return g
}

function iris(ctx: Brush) {
  ctx.save()
  ctx.scale(.84, 1)
  const sea = gradient(ctx, -23, 25, [
    [0, '#181431'], [.18, '#292046'], [.43, '#1f5182'],
    [.68, '#009fbd'], [.9, '#5ef4ea'], [1, '#c2fff4'],
  ])
  oval(ctx, 0, 0, 20.2, 25.7, '#281e3c')
  oval(ctx, 0, 0, 18.6, 24.1, sea)
  ctx.save()
  ctx.clip(new Path2D('M-18 2Q0 14 18 2C15 31 -15 31 -18 2'))
  const caustic = ctx.createRadialGradient(0, 17, 1, 0, 17, 16)
  caustic.addColorStop(0, '#95fffebb')
  caustic.addColorStop(1, '#40cdff00')
  oval(ctx, 0, 17, 18, 16, caustic)
  for (let i = -17; i <= 17; i++) {
    const a = i * .085
    const length = 1.05 + Math.sin(i * 37) ** 2 * 2.6
    const r = 16.3 + .87 * Math.cos(i * 21)
    oval(ctx, Math.sin(a) * (r - 1), Math.cos(a) * (r + 3), .24 + length / 8,
      length, i % 3 ? '#e1fff96c' : '#0663b86b', -a)
  }
  ctx.restore()
  const pupil = gradient(ctx, -20, 17, [[0, '#18132c'], [.54, '#142348'], [1, '#154778']])
  oval(ctx, 0, -2, 11.35, 17.35, '#144d7e')
  oval(ctx, 0, -2.1, 10.1, 16.3, pupil)
  oval(ctx, 0, -.8, 5.4, 8.5, '#13183392')
  oval(ctx, 0, 14, 5.7, 1.3, '#a5fffcad', -.14)
  shape(ctx, 'M-18-5Q-10-11 0-10T18-6Q16-16 12-19Q5-22-5-22Q-14-17-18-5', '#c9689e2d')
  shape(ctx, 'M-13 4Q-9.5 15 3 17Q-12 17-16 7Z', '#8dffecac')
  oval(ctx, 9.3, -8.8, 5.7, 7.5, '#fffcf3', .46)
  oval(ctx, 3.2, -14.7, 1.25, 1.25, '#fff8fd')
  oval(ctx, -10.5, 7.7, 4.1, 4.35, '#f2fcff')
  oval(ctx, 11.3, 9.8, 1.75, 1.85, '#fffdf4')
  oval(ctx, -3.2, 10.2, .88, 1, '#d5faff')
  oval(ctx, -13.3, -4.7, 2.6, .95, '#7aefffaa', -.26)
  oval(ctx, 6, 5, .69, .74, '#fffdf8')
  ctx.restore()
}

function cubic(start: number, a: number, b: number, end: number, t: number) {
  const r = 1 - t
  return start * r ** 3 + 3 * a * t * r * r + 3 * b * t * t * r + end * t ** 3
}

// Each eyelash starts on the moving Bézier, including on the closed frame.
function eye(ctx: Brush, face: Expression, side: number, baked: boolean) {
  const { blink, smile, surprise } = face
  ctx.save()
  const open = 1 - blink
  const blush = ctx.createRadialGradient(0, 0, 0, 0, 0, 27)
  blush.addColorStop(0, '#ff8e9091')
  blush.addColorStop(.57, '#ff8e9934')
  blush.addColorStop(1, '#ff9f9600')
  ctx.save()
  ctx.translate(11, 27)
  ctx.scale(1.16, .55)
  oval(ctx, 0, 0, 27, 27, blush)
  ctx.restore()
  for (let i = 0; i < 3; i++) {
    const x = 9 + 4.7 * i
    line(ctx, 'M' + x + ' 29l1.6 -3.7', '#d46b705e', .68)
  }
  oval(ctx, 16, 23, 1.75, .68, '#fff8efa3', -.24)
  const lift = 4 * surprise - smile
  ctx.save()
  ctx.translate(0, -lift)
  shape(ctx, 'M-24-53Q-1-65 29-46Q-2-61-24-52Z', '#855043')
  ctx.translate(0, 6 * blink)
  shape(ctx, 'M-21-30 Q-13-39 3-38 Q-9-37-21-29Z', '#965241')
  ctx.restore()

  const inner = (-13.4 - .4 * lift) * open + 7 * blink
  const outer = .9 * open + 6.3 * blink
  const curve = (15 - 13 * smile) * blink
  const brow = (-33 - lift) * open + curve
  const peak = (-34 - lift) * open + curve
  const base = (22.8 - smile * 2) * open + 9 * blink
  const lid = 'M-21 ' + inner + ' C-11 ' + brow + ' 20 ' + peak + ' 22.8 ' + outer
  if (open > .06) {
    const gap = new Path2D(lid + ' Q21.4 ' + (17 * open + outer) + ' 10 ' + base +
      ' Q-1 ' + (base + 1.3 * open) + ' -12 ' + (base - 2 * open) +
      ' Q-22 ' + (base - open * 6) + ' -21 ' + inner + 'Z')
    ctx.save()
    ctx.clip(gap)
    if (baked) {
      ctx.fillStyle = '#fffdfa'
      ctx.fillRect(-34, -38, 68, 72)
      ctx.save()
      const pupil = eyePosition(face)
      const cx = side < 0 ? pupil.left : pupil.right
      ctx.translate((cx - center) * side - eyeX, pupil.y - eyeY)
      ctx.scale(side * pupil.width, pupil.height)
      iris(ctx)
      ctx.restore()
      ctx.translate(0, pupil.shade - eyeY)
      shape(ctx, 'M-32-32H32V-1Q0-17-32-3Z', '#32214046')
    } else {
      ctx.clearRect(-34, -38, 68, 72)
    }
    ctx.restore()
    line(ctx, 'M-9 ' + (base - 1) + 'q8 1.9 19 -.1', '#a55856', 1.05 * open)
  }
  const lashes = gradient(ctx, -26, 9, [[0, '#41202e'], [.74, ink], [1, '#8c4349']])
  const thickness = 2.2 + 4.8 * open
  shape(ctx, lid + ' L' + (22 + .9 * open) + ' ' + (outer + 9 * open) +
    ' C' + (20 + 8 * open) + ' ' + (peak - thickness) + ' -11 ' + (brow - thickness) +
    ' -21 ' + (inner - 2.6 * open) + 'Z', lashes)
  function lash(t: number, dx: number, dy: number, scale: number) {
    const x = cubic(-21, -11, 20, 22.8, t)
    const y = cubic(inner, brow, peak, outer, t)
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(scale, scale)
    ctx.fillStyle = ink
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.quadraticCurveTo(.61 * dx, .18 * dy + .4, dx, dy)
    ctx.quadraticCurveTo(.67 * dx, .45 * dy - 1.7, -.35, -2.1)
    ctx.fill()
    ctx.restore()
  }
  lash(.985, 7.8, -2.8, .66 + .34 * open)
  lash(.94, 10, -5.7, .46 + .54 * open)
  lash(.833, 7.7, -7.4, open)
  lash(.74, 4.2, -8.1, open)
  ctx.restore()
}

// Native renders get complete eyes. The web version leaves apertures for
// a separate iris texture so the gaze moves without repainting the face.
export function paintFace(ctx: Brush, expression: Expression, baked = true) {
  ctx.save()
  ctx.setTransform(ctx.canvas.width / faceSpan, 0, 0, ctx.canvas.height / faceSpan, 0, 0)
  ctx.fillStyle = skin
  ctx.fillRect(0, 0, faceSpan, faceSpan)
  ctx.lineCap = 'round'
  for (const side of [-1, 1]) {
    ctx.save()
    ctx.translate(center + eyeX * side, eyeY)
    ctx.scale(side, 1)
    eye(ctx, expression, side, baked)
    ctx.restore()
  }
  ctx.translate(center, 182)
  oval(ctx, -.62, 1.2, .78, 1.16, '#9a504c', .32)
  oval(ctx, .48, -.77, 1.33, .64, '#fffdfa')
  ctx.translate(0, 24)
  const { surprise, smile } = expression
  const h = 1.6 + 7 * smile
  const w = 6.8 + 6.2 * smile
  if (surprise > .12) {
    oval(ctx, 0, 0, 3.4 + 2.4 * surprise, .8 + 7.9 * surprise, '#753044')
    oval(ctx, 0, 2 * surprise, 2 + 1.5 * surprise, 4.8 * surprise, '#fb998d')
    oval(ctx, -.75, 3.5 * surprise, 1.55, .58, '#ffccc091')
  } else {
    line(ctx, `M${-w} ${-.26 * h}Q0 ${.78 * h} ${w} ${-.26 * h}`, '#783840', 1.4)
  }
  const lip = 3 + .29 * h + 6.2 * surprise
  oval(ctx, .35, lip, 3.9, .72, '#e4948849')
  oval(ctx, 1.5, lip - .4, 1.62, .48, '#fff9f6')
  ctx.restore()
}

export function paintIris(ctx: Brush) {
  ctx.save()
  ctx.scale(ctx.canvas.width / irisSpan, ctx.canvas.height / irisSpan)
  ctx.fillStyle = '#fffcfa'
  ctx.fillRect(0, 0, irisSpan, irisSpan)
  ctx.translate(irisSpan / 2, irisSpan / 2)
  iris(ctx)
  ctx.restore()
}

// A continuous repeat is wrapped around each fold, including the centre back.
export function paintTartan(ctx: CanvasRenderingContext2D) {
  ctx.save()
  ctx.fillStyle = '#177fa0'
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  ctx.scale(ctx.canvas.width / 18, ctx.canvas.height / 4)
  for (let axis = 0; axis < 2; axis++) {
    for (let n = 0; n < 18; n++) {
      ctx.fillStyle = '#08214f85'
      ctx.fillRect(n + .16, 0, .286, 18)
      ctx.fillStyle = '#69d6d58a'
      ctx.fillRect(n + .59, 0, .125, 18)
      ctx.fillStyle = '#bbe5d2'
      ctx.fillRect(n + .30, 0, .019, 18)
      ctx.fillStyle = '#82b6c8aa'
      ctx.fillRect(n + .8, 0, .014, 18)
    }
    ctx.transform(0, 1, 1, 0, 0, 0)
  }
  ctx.restore()
}

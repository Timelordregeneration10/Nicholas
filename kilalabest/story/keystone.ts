import { OrthographicCamera, Scene, WebGLRenderer } from 'three'
import { mix, smooth } from '../lakeGoddess/src/motion'
import { mount, type Frame, type Player } from './layer'
import { between, lock } from './timeline'
import { keyPose } from './key-path'
import { loadCrystal } from './props'
import modelUrl from './art/keystone.glb?url'

const tau = Math.PI * 2
const tile = .48

function glint(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.beginPath()
  ctx.moveTo(x, y - size)
  ctx.quadraticCurveTo(x, y, x + size * .74, y)
  ctx.quadraticCurveTo(x, y, x, y + size)
  ctx.quadraticCurveTo(x, y, x - size * .74, y)
  ctx.quadraticCurveTo(x, y, x, y - size)
  ctx.fill()
}

function glow(ctx: CanvasRenderingContext2D, radius: number, intensity: number) {
  const dust = ctx.createRadialGradient(0, 0, 0, 0, 0, radius)
  dust.addColorStop(0, '#e5fbff')
  dust.addColorStop(.23, '#67deffd8')
  dust.addColorStop(.6, '#209aff65')
  dust.addColorStop(1, '#3961ff00')
  ctx.fillStyle = dust
  ctx.globalAlpha = intensity
  ctx.fillRect(-radius, -radius, radius * 2, radius * 2)
}

function splash(ctx: CanvasRenderingContext2D, x: number, y: number, h: number, impact: number) {
  if (impact <= 0 || impact > .56) {
    return
  }
  ctx.save()
  ctx.translate(x, y)
  ctx.fillStyle = '#c3fbff'
  for (let i = 0; i < 32; i++) {
    const a = i * 2.39996
    const flight = Math.min(1, impact * (2.1 + .6 * Math.sin(a * 7.7)))
    const radius = h * flight * (.084 + .04 * Math.sin(i * 1.87))
    const rise = h * flight * (1 - flight) * (.29 + .18 * Math.cos(a * 4.7))
    const r = h * (.002 + .0011 * Math.sin(a * 2.47))
    ctx.globalAlpha = Math.sin(Math.PI * flight)
    ctx.beginPath()
    ctx.ellipse(radius * Math.cos(a), radius * Math.sin(a) * .14 - rise, r, 1.5 * r, -a, 0, tau)
    ctx.fill()
  }
  ctx.restore()
}

function ripple(ctx: CanvasRenderingContext2D, x: number, y: number, height: number, impact: number) {
  if (impact <= 0 || impact >= 1) {
    return
  }
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(1, .145)
  ctx.strokeStyle = '#9fedff'
  ctx.lineWidth = .004 * height
  for (let i = 0; i < 4; i++) {
    const t = between(impact, .09 * i, .72 + .09 * i)
    ctx.beginPath()
    ctx.globalAlpha = Math.sin(Math.PI * t) * .87
    ctx.arc(0, 0, Math.sqrt(t) * height * .34, 0, tau)
    ctx.stroke()
  }
  ctx.restore()
}

function flatCrystal(ctx: CanvasRenderingContext2D, radius: number, turn: number, tilt: number, shine: number) {
  ctx.save()
  ctx.globalCompositeOperation = 'source-over'
  ctx.globalAlpha = 1
  ctx.rotate(tilt)
  ctx.scale(radius * (.74 + .26 * Math.cos(turn * 2)), radius)
  ctx.lineWidth = .026
  ctx.strokeStyle = '#ffe799'
  const colors = shine > .6
    ? ['#ffdc81', '#fff6cb', '#f78b53', '#f8ab72']
    : ['#3776ce', '#a3edff', '#7764cd', '#66c8f6']
  const corners = [[0, -.61], [.45, 0], [0, .61], [-.45, 0]]
  for (const [i, [x, y]] of corners.entries()) {
    const [u, v] = corners[(i + 1) % corners.length]
    ctx.beginPath()
    ctx.moveTo(.18 * Math.sin(turn), 0)
    ctx.lineTo(x, y)
    ctx.lineTo(u, v)
    ctx.closePath()
    ctx.fillStyle = colors[i]
    ctx.fill()
    ctx.stroke()
  }
  ctx.fillStyle = '#efffff'
  glint(ctx, 0, 0, .31)
  ctx.restore()
}

// The same object crosses the meniscus. Its small independent buffer keeps
// the crystal intact while the two full-screen cameras exchange depth buffers.
export async function start(): Promise<Player> {
  const { root } = mount('keystone', '<canvas id="wake"></canvas><canvas id="stone"></canvas>', `
    canvas { position: absolute; left: 0; top: 0; pointer-events: none; }
    #wake { width: 100vw; height: 100dvh; }
    #stone { width: ${tile * 100}dvh; height: ${tile * 100}dvh; }
  `)
  const canvas = root.querySelector<HTMLCanvasElement>('#stone')!
  const ctx = root.querySelector<HTMLCanvasElement>('#wake')!.getContext('2d')!
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true })
  const renderer = gl ? new WebGLRenderer({ canvas, context: gl, alpha: true }) : null
  const camera = new OrthographicCamera(-tile / 2, tile / 2, tile / 2, -tile / 2, .01, 4)
  camera.position.z = 2
  const gem = renderer ? await loadCrystal(modelUrl) : null
  const scene = new Scene()
  if (gem) {
    scene.add(gem.group)
    // The full-screen canvas already supplies the light through the lake
    // and the stone. A second additive pass would also write opaque alpha.
    gem.halo.visible = false
    await renderer?.compileAsync(scene, camera)
  }

  function resize() {
    const density = Math.min(1.5, devicePixelRatio, 1760 / Math.max(innerWidth, innerHeight))
    ctx.canvas.width = Math.round(innerWidth * density)
    ctx.canvas.height = Math.round(innerHeight * density)
    ctx.setTransform(density, 0, 0, density, 0, 0)
    const edge = Math.min(1024, Math.round(innerHeight * tile * 2))
    renderer?.setSize(edge, edge, false)
  }

  function draw({ x, pointer, time, impact, reduced, resized }: Frame) {
    if (resized) {
      resize()
    }
    const w = innerWidth
    const h = innerHeight
    const pose = keyPose(x, w / h, time, pointer.x, pointer.y, reduced)
    const { u, v, radius, turn, tilt, shine, water, seated } = pose
    const size = radius * h
    const cx = u * w
    const cy = v * h
    ctx.clearRect(0, 0, w, h)
    ctx.save()
    ctx.globalCompositeOperation = 'lighter'
    if (!renderer) {
      ripple(ctx, pose.waterX * w, pose.waterY * h, h, impact)
    }
    splash(ctx, pose.waterX * w, pose.waterY * h, h, impact)
    ctx.translate(cx, cy)
    glow(ctx, size * 1.59, .55 + .36 * shine)
    if (x > 24.7 && x < 25.6) {
      const reflection = Math.sin(between(x, 24.7, 25.6) * Math.PI)
      ctx.save()
      ctx.translate(0, h * (.806 - v - .067 * smooth(25.3, 25.6, x)))
      ctx.scale(.73, .16)
      glow(ctx, size * 1.17, reflection * .61)
      ctx.restore()
    }
    // Starlight spirals out from the heart, then streams upward as bubbles.
    ctx.strokeStyle = '#affcff'
    const scatter = smooth(24.27, 24.94, x) * (1 - smooth(25.02, 25.48, x))
    for (let i = 0; i < 42; i++) {
      const angle = i * 2.39996 + time * .51 + x * 3.55
      const age = (i * .61803 + x * .9 + time * .28) % 1
      const twinkle = Math.sin(Math.PI * age)
      const ring = size * (.6 + .79 * age) + scatter * age * h * .21
      const offset = mix(ring, size * (.21 + age * .56), water)
      const px = Math.cos(angle) * offset
      const py = mix(ring * Math.sin(angle) * .84, -age * size * 3.48, water)
      ctx.globalAlpha = twinkle * (.56 + .36 * scatter) * (1 - seated)
      if (i % 4 === 0 && water > .5) {
        ctx.beginPath()
        ctx.arc(px, py, size * .037 + .37, 0, tau)
        ctx.stroke()
      } else {
        ctx.fillStyle = i % 3 ? '#8bcdff' : '#fff1ba'
        glint(ctx, px, py, (.026 + .012 * (i % 4)) * size * twinkle)
      }
    }
    if (x > lock.seat && x < lock.lift + .15) {
      const expand = between(x, lock.seat, lock.lift + .15)
      ctx.globalAlpha = Math.sin(Math.PI * expand) * .56
      ctx.strokeStyle = '#6ad8ff'
      ctx.shadowColor = '#5cb7ff'
      ctx.shadowBlur = 16
      ctx.lineWidth = 1.7
      ctx.beginPath()
      ctx.arc(0, 0, (.058 + .54 * expand) * h, 0, tau)
      ctx.stroke()
    }
    if (gem && renderer) {
      canvas.style.transform = 'translate3d(' + (cx - tile * h / 2) + 'px,' + (cy - tile * h / 2) + 'px,0)'
      gem.group.scale.setScalar(radius)
      gem.model.rotation.set(-.08 + .18 * Math.sin(turn), turn, tilt)
      gem.hue.set(.13 + .74 * shine, .57 + .19 * shine, 1 - .61 * shine)
      gem.light.value = .54 + .57 * shine
      gem.clock.value = time
      renderer.render(scene, camera)
    } else {
      flatCrystal(ctx, size, turn, tilt, shine)
    }
    ctx.restore()
  }

  return {
    draw,
    dispose() {
      renderer?.dispose()
      renderer?.forceContextLoss()
    },
  }
}

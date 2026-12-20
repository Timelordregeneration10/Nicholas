import { Mesh, MeshBasicMaterial, PlaneGeometry, Texture } from 'three'
import type { Object3D, Scene } from 'three'
import type { Art } from './assets'
import { HEIGHT, makeAtlas } from './atlas'
import { makeCrossroads } from './crossroads'
import type { Display } from './display'
import type { Brush } from './graphics'
import { line, path } from './graphics'
import { ease, seeded } from './math'
import { paintHero } from './resonance/cartethyia'
import { strokes } from './resonance/rays'
import { scoreAt, STAGE_HEIGHT } from './resonance/score'
import type { Story } from './story'

type Layer = Mesh<PlaneGeometry>
type Paint = (mesh: Layer, width: number, height: number) => void

// A browser with WebGL disabled can still project the actual Three scene's
// textured planes. Only the custom fragment programs need simpler ink effects.
function layers(ctx: Brush, scene: Scene, distance: number, custom: Paint) {
  const planes: Layer[] = []
  scene.updateMatrixWorld()
  scene.traverseVisible((object: Object3D) => {
    if (object instanceof Mesh && object.geometry instanceof PlaneGeometry) {
      planes.push(object)
    }
  })
  planes.sort((a, b) => a.renderOrder - b.renderOrder)
  for (const mesh of planes) {
    const { width, height } = mesh.geometry.parameters
    const m = mesh.matrixWorld.elements
    ctx.save()
    if (distance) {
      const scale = distance / (distance - m[14])
      ctx.scale(scale, scale)
    }
    ctx.transform(m[0], -m[1], -m[4], m[5], m[12], -m[13])
    const material = mesh.material
    if (material instanceof MeshBasicMaterial && material.map) {
      const tex = material.map
      ctx.globalAlpha = material.opacity
      const w = width / tex.repeat.x
      for (let i = 0; i < tex.repeat.x; i++) {
        ctx.drawImage(tex.image, -width / 2 + w * i, -height / 2, w, height)
      }
    } else {
      custom(mesh, width, height)
    }
    ctx.restore()
  }
}

function fillImage(ctx: Brush, image: HTMLImageElement, width: number, height: number) {
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight)
  const w = image.naturalWidth * scale
  const h = image.naturalHeight * scale
  ctx.drawImage(image, -w / 2, -h / 2, w, h)
}

function bloom(ctx: Brush, x: number, y: number, radius: number, color: string) {
  const glow = ctx.createRadialGradient(x, y, 0, x, y, radius)
  glow.addColorStop(0, '#fff')
  glow.addColorStop(0.16, color)
  glow.addColorStop(1, 'transparent')
  ctx.fillStyle = glow
  ctx.fillRect(x - radius, y - radius, 2 * radius, 2 * radius)
}

function strike(ctx: Brush, art: Art, width: number, height: number, time: number, quiet: boolean) {
  const score = scoreAt(time, width / height)
  const { frame: f, prelude, zoom, radius, tip, white, portrait } = score
  ctx.save()
  ctx.beginPath()
  ctx.rect(-width / 2, -height / 2, width, height)
  ctx.clip()
  ctx.fillStyle = '#070b23'
  ctx.fillRect(-width / 2, -height / 2, width, height)
  ctx.globalAlpha = score.sky
  fillImage(ctx, art.sea, width, height)
  ctx.globalAlpha = 1
  ctx.scale(height / STAGE_HEIGHT, height / STAGE_HEIGHT)
  ctx.translate(score.x, -score.y)

  const ink = f >= 31
  const negative = f >= 33 && f < 38
  const hit = !quiet && f > 3.5 && f < 4.6
  if (ink || hit) {
    const value = f < 33 ? 3 : 219 - 216 * ease(33, 42, f)
    ctx.fillStyle = `rgb(${value} ${value} ${value + (f < 33 ? 30 : 0)})`
    ctx.fillRect(-score.width, -STAGE_HEIGHT, score.width * 2, STAGE_HEIGHT * 2)
  }
  const light = negative ? '#223' : '#fff'
  const red = f >= 10.5 && f <= 26
  const color = red ? (f < 18 ? '#ff3056' : '#fa79e9') : '#89f0ff'
  ctx.save()
  ctx.rotate(-0.59)
  ctx.strokeStyle = ink ? light : '#95f8ff'
  ctx.lineWidth = ink ? 3 + 34 * ease(40, 46, f) : 3.5
  ctx.shadowBlur = 23
  ctx.shadowColor = ctx.strokeStyle
  const rim = ink ? 662 : radius
  ctx.beginPath()
  ctx.ellipse(0, ink ? -237 : 0, rim, rim * 0.39, 0, 0, 2 * Math.PI)
  ctx.stroke()
  ctx.restore()
  ctx.save()
  ctx.rotate(-2.16 + portrait * 0.16)
  const reach = ink ? 1510 : tip
  const spread = reach * (ink ? 0.45 - ease(38, 46, f) * 0.36 : red ? 0.072 : 0.12)
  ctx.shadowColor = color
  ctx.shadowBlur = 20
  path(ctx, `M0 0L${reach} ${spread}L${reach} ${-spread}Z`, red ? '#301057' : light, '', 0)
  path(ctx, `M0 0L${reach} ${spread * 0.53}L${reach} ${-spread * 0.43}Z`, ink ? '#101024' : color, '', 0)
  if (red || ink) {
    line(ctx, 'M0 0L211 12L263 -4L360 -7L405 9L728 17', light, red ? 3 : 1)
  }
  ctx.restore()
  if (hit) {
    for (const [x, y, ax, ay, bx, by] of strokes) {
      path(ctx, `M${x - 652} ${y - 491}L${ax - 652} ${ay - 491}L${bx - 652} ${by - 491}Z`, light, '', 0)
    }
  }
  if (!ink) {
    ctx.globalAlpha = 0.8 - 0.43 * prelude
    bloom(ctx, 0, 0, 160 + 140 * ease(3, 7, f) * (1 - ease(7, 12, f)), color)
    ctx.globalAlpha = 1
    line(ctx, 'M-740 0L740 0 M0 -132L0 320', '#dbefffaf', 1)
  }
  ctx.scale(zoom, zoom)
  if (ink) {
    ctx.filter = 'brightness(0) invert(1)'
  }
  paintHero(ctx, score)
  ctx.restore()

  if (f > 46) {
    ctx.save()
    ctx.beginPath()
    ctx.rect(-width / 2, -height / 2, width, height)
    ctx.clip()
    ctx.rotate(-0.5)
    ctx.fillStyle = 'white'
    const reach = width + height
    const band = ease(46, 57, f) * reach
    ctx.fillRect(-reach, -band / 2, reach * 2, band)
    ctx.restore()
  }
  if (white > 0) {
    ctx.fillStyle = `rgba(255,255,255,${white})`
    ctx.fillRect(-width / 2, -height / 2, width, height)
  }
}

export function makePaper(canvas: HTMLCanvasElement, art: Art): Display {
  const context = canvas.getContext('2d', { alpha: false })
  if (!context) {
    throw new Error('Canvas 2D unavailable')
  }
  const ctx = context
  const crossroads = makeCrossroads(art)
  const atlas = makeAtlas(art, new Texture())
  const random = seeded(912)
  const dust = Array.from({ length: 280 }, () => [random() - 0.5, random() - 0.5, random()])
  const { right, left } = crossroads.eyes
  function street(mesh: Layer, width: number, height: number) {
    if (mesh === crossroads.background) {
      const ratio = mesh.scale.x / mesh.scale.y
      ctx.scale(1 / ratio, 1)
      ctx.globalAlpha = 0.43
      fillImage(ctx, art.ruins, width * ratio, height)
      ctx.fillStyle = '#e3f1ff'
      for (const [x, y, size] of dust) {
        const radius = size * height * 0.0032
        ctx.fillRect(x * width * ratio, y * height, radius, radius)
      }
    } else if (mesh === left || mesh === right) {
      const uniforms = right.material.uniforms
      ctx.fillStyle = '#030512'
      ctx.beginPath()
      ctx.ellipse(0, 0, width / 2.24, height / 2.24, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.clip()
      if (mesh === right && uniforms.uGlow.value > 0) {
        const h = uniforms.uDisk.value.y
        ctx.rotate(-uniforms.uTilt.value - 0.17 * uniforms.uScroll.value)
        ctx.globalAlpha = uniforms.uGlow.value
        ctx.globalCompositeOperation = 'screen'
        const w = uniforms.uDisk.value.x
        ctx.drawImage(art.sky, -w / 2, -h / 2, w, h)
        bloom(ctx, 0, 0, 1.3 + uniforms.uScroll.value * 1.6, '#509bff')
      }
    }
  }

  function render(story: Story, aspect: number, ambient: number, quiet: boolean) {
    const { width, height } = canvas
    ctx.setTransform(1, 0, 0, 1, width / 2, height / 2)
    ctx.fillStyle = '#060a1b'
    ctx.fillRect(-width / 2, -height / 2, width, height)
    if (story.zoom === 1) {
      strike(ctx, art, width, height, story.frame, quiet)
      return
    }
    const view = crossroads.layout(story.t, ambient, aspect, height)
    ctx.save()
    ctx.scale(height / view.height, height / view.height)
    ctx.translate(-view.x, -view.y)
    layers(ctx, crossroads.scene, 0, street)
    ctx.restore()
    if (!story.opening) {
      return
    }
    ctx.fillStyle = `rgba(3,8,23,${story.opening * 0.88})`
    ctx.fillRect(-width / 2, -height / 2, width, height)
    atlas.layout(story, aspect)
    ctx.scale(height / HEIGHT, height / HEIGHT)
    layers(ctx, atlas.scene, atlas.camera.position.z, (mesh, w, h) => {
      if (mesh === atlas.ink) {
        ctx.globalAlpha = story.opening * (1 - story.zoom) * 0.38
        ctx.drawImage(atlas.chartMap.image, -w / 2, -h / 2, w, h)
      }
      const i = atlas.cards.findIndex(card => mesh === card.art)
      if (i < 0) {
        return
      }
      const uniforms = atlas.cards[i].art.material.uniforms
      ctx.globalAlpha = uniforms.uAlpha.value * uniforms.uLight.value
      if (i === art.covers.length) {
        const ratio = atlas.cards[i].art.scale
        ctx.scale(1 / ratio.x, 1 / ratio.y)
        strike(ctx, art, w * ratio.x, h * ratio.y, story.frame, quiet)
      } else {
        ctx.beginPath()
        ctx.rect(-w / 2, -h / 2, w, h)
        ctx.clip()
        fillImage(ctx, art.covers[i], w, h)
      }
    })
  }

  function resize(width: number, height: number) {
    canvas.width = width
    canvas.height = height
  }
  return { render, resize }
}

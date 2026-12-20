import { Group } from 'three'
import { canvasMap, line, path, plane, surface } from '../graphics'
import type { Brush } from '../graphics'
import { mix } from '../math'
import { makeEyes } from '../sky'
import { NECK } from '../story'
import type { Pose } from '../story'
import { drawBody } from './mantle'

const OUTLINE = '#070a17'

// The horn roots rotate past each other as the Knight turns from front to profile.
function paintMask(ctx: Brush, turn: number) {
  ctx.clearRect(0, 0, 144, 204)
  ctx.save()
  ctx.translate(-92, -35)

  const main = ctx.createRadialGradient(143, 139, 0, 159, 142, 94)
  main.addColorStop(0, '#fffffc')
  main.addColorStop(0.59, '#faf9f2')
  main.addColorStop(0.81, '#eff0ee')
  main.addColorStop(0.92, '#dadeeb')
  main.addColorStop(1, '#afbad2')

  const left = (x: number) => x - turn * (0.26 * (x - 122) + 1)
  const right = (x: number) => x + turn * (0.15 * (x - 205) - 1)
  const shell = new Path2D(`
    M108 171 Q108 140 ${left(125)} 129
    C${left(115)} 100 ${left(118)} 69 ${left(149)} 50 Q${left(149)} 56 ${left(142)} 67
    L${left(148)} 65 C${left(131)} 90 ${left(133)} 118 ${left(148)} 123
    Q156 122 ${right(180)} 123 C${right(195)} 118 ${right(197)} 90 ${right(180)} 65
    L${right(186)} 67 Q${right(179)} 56 ${right(179)} 50
    C${right(210)} 69 ${right(213)} 100 ${right(203)} 129
    Q220 140 220 174 C220 207 211 222 167 223 C119 225 108 214 108 171Z
  `)
  ctx.fillStyle = main
  ctx.fill(shell)
  ctx.save()
  ctx.clip(shell)
  path(ctx, 'M108 135 Q102 215 146 222 C98 222 94 188 108 135Z M219 141 Q222 214 166 224 Q226 226 222 173Z', 'rgba(122,152,194,.32)', '', 0)
  path(ctx, 'M139 57 Q122 70 115 112 L126 128 Q119 89 139 57 M206 124 Q213 88 193 61 Q221 93 206 124', 'rgba(153,180,212,.39)', '', 0)
  path(ctx, 'M202 122 Q198 137 187 148 Q202 139 205 124Z', 'rgba(53,63,93,' + (turn * 0.85) + ')', '', 0)
  line(ctx, 'M117 149 Q120 139 128 135 M114 165 Q114 160 115 156', '#ffffff', 1.5)
  line(ctx, 'M202 211 C213 204 214 191 214 183', '#f1f8ff', 1.25)
  ctx.restore()
  ctx.strokeStyle = OUTLINE
  ctx.lineWidth = 4.85
  ctx.stroke(shell)
  ctx.restore()
}

export function makeKnight(galaxy: HTMLCanvasElement) {
  const group = new Group()
  const maskBrush = surface(144, 204, 7)
  const mask = plane(canvasMap(maskBrush), 144, 204, 20)
  mask.position.y = NECK.y - 137
  const head = new Group()
  const eyes = makeEyes(galaxy)
  head.add(mask, eyes.left, eyes.group)
  const mantle = surface(206, 158, 3.5)
  const body = plane(canvasMap(mantle), 206, 158, 19)
  body.position.set(158, -258, 0)
  group.add(body, head)

  let lastTurn = -1
  let lastTick = -1
  let lastPose = -1
  function pose(p: Pose, ambient: number) {
    const turn = Math.round(p.turn * 64) / 64
    if (lastTurn !== turn) {
      paintMask(maskBrush, turn)
      mask.material.map!.needsUpdate = true
      lastTurn = turn
    }
    head.position.set(p.x, -p.y, 0)
    head.rotation.z = p.angle
    eyes.left.position.set(mix(-27, -49, p.turn) + p.nod * 2, p.eyeY - p.turn, 0)
    eyes.left.scale.set(mix(1, 0.36, p.turn), mix(1, 0.83, p.turn), 1)
    eyes.left.rotation.z = 0.04 + p.nod * 0.04
    eyes.group.position.set(p.eyeX, p.eyeY, 0)
    eyes.group.rotation.z = p.turn * 0.054
    eyes.group.scale.x = 1 - 0.04 * p.turn

    const tick = Math.floor(ambient * 18)
    const motion = p.turn + p.nod + p.reach + p.unfurl + p.lift
    if (lastTick !== tick || lastPose !== motion) {
      drawBody(mantle, p, tick / 18)
      body.material.map!.needsUpdate = true
      lastTick = tick
      lastPose = motion
    }
  }
  return { group, pose, sky: eyes.update, eyes, shell: mask.material }
}

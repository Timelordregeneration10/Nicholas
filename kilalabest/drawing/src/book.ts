import {
  BoxGeometry, CanvasTexture, DoubleSide, Group, Mesh, MeshBasicMaterial, PlaneGeometry,
  ShaderMaterial, Shape, ShapeGeometry, SRGBColorSpace, type Texture,
} from 'three'
import type { createLighting } from './character/performer'
import { positionBook, type Ambience } from './motion'
import type { loadPrints } from './prints'
import { smooth, type Shot } from './timeline'
import coverFragment from './cover.frag.glsl?raw'
import vertexShader from './page.vert.glsl?raw'
import fragmentShader from './page.frag.glsl?raw'

const boardHeight = .316
const boardWidth = .224
const pageHeight = .30
const leather = 0x212340
const gold = 0xe6b261

function slab(parent: Group, width: number, height: number, depth: number, x: number, y: number,
  z: number, color: number, map: Texture | null = null) {
  const mesh = new Mesh(new BoxGeometry(width, height, depth), new MeshBasicMaterial({ color, map }))
  mesh.position.set(x, y, z)
  parent.add(mesh)
  return mesh
}

function edges() {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 256
  const ctx = canvas.getContext('2d')!
  for (let y = 0; y < canvas.height; y++) {
    const light = 75 + 10 * Math.sin(y * .84) + 6 * Math.cos(y * 1.65)
    ctx.fillStyle = `hsl(37 53% ${light}%)`
    ctx.fillRect(0, y, 64, 1)
  }
  const map = new CanvasTexture(canvas)
  map.colorSpace = SRGBColorSpace
  return map
}

function board(side: number, paper: Texture) {
  const group = new Group()
  const mid = boardWidth / 2
  slab(group, boardWidth, boardHeight, .005, mid, 0, side * .0165, leather)
  slab(group, .217, .305, .007, .1085, 0, side * .0105, 0xf7e4bf)
  // The striped fore-edge runs along the thickness of the page block.
  const fore = slab(group, .305, .007, .0003, .217, 0, side * .0105, 0xffffff, paper)
  fore.rotation.set(0, Math.PI / 2, Math.PI / 2)
  for (const s of [-1, 1]) {
    slab(group, .217, .0003, .007, .1085, s * .1525, side * .0105, 0xebc789)
    slab(group, .0182, .0032, .0056, boardWidth - .0089, s * .1565, side * .0165, gold)
    slab(group, .0032, .0182, .0056, boardWidth - .0015, s * .1489, side * .0165, gold)
    slab(group, .212, .00072, .0051, mid, s * .152, side * .0165, gold)
    slab(group, .00072, .304, .0051, mid + s * .106, 0, side * .0165, gold)
  }
  return group
}

function ribbon() {
  const shape = new Shape()
  shape.moveTo(-.007, 0)
  shape.lineTo(.007, 0)
  shape.lineTo(.007, -.06)
  shape.lineTo(0, -.053)
  shape.lineTo(-.007, -.06)
  const mesh = new Mesh(new ShapeGeometry(shape), new MeshBasicMaterial({ color: 0xb63547, side: DoubleSide }))
  mesh.position.set(.169, -.133, -.012)
  return mesh
}

export function createBook(
  { faces, jacket }: Awaited<ReturnType<typeof loadPrints>>,
  shadow: ReturnType<typeof createLighting>['projection'],
) {
  const root = new Group()
  const paper = edges()
  const front = board(1, paper)
  const closure = { value: 0 }
  const cover = new Mesh(new PlaneGeometry(.202, .294), new ShaderMaterial({
    uniforms: { drawing: { value: jacket }, closure, ...shadow },
    vertexShader: `
      uniform mat4 uLightMatrix;
      varying vec4 vShadow;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vShadow = uLightMatrix * modelMatrix * vec4(position, 1.);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: coverFragment,
  }))
  cover.position.set(boardWidth / 2 + .001, 0, .0192)
  front.add(cover)
  const back = board(-1, paper)
  const marker = ribbon()
  root.add(front, back, marker)
  const casing = new Group()
  slab(casing, .008, boardHeight, .038, -.002, 0, 0, leather)
  for (const y of [-.138, -.126, .126, .138]) {
    slab(casing, .0084, .003, .0384, -.002, y, 0, gold)
  }
  root.add(casing)

  const geometry = new PlaneGeometry(.214, pageHeight, 60, 12)
  const count = faces.length / 2
  const leaves = Array.from({ length: count + 1 }, (_, i) => {
    const uniforms = {
      recto: { value: faces[Math.max(0, i * 2 - 1)] },
      verso: { value: faces[Math.min(i * 2, faces.length - 1)] },
      angle: { value: 0 }, bend: { value: 0 }, arch: { value: 0 },
      layer: { value: .006 - .012 * i / count }, shade: { value: 0 },
      sweep: { value: 0 }, close: { value: 0 },
    }
    const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms, side: DoubleSide })
    const mesh = new Mesh(geometry, material)
    mesh.frustumCulled = false
    root.add(mesh)
    return uniforms
  })

  function pose(s: Shot, motion: Ambience) {
    cover.visible = s.actor > 0
    closure.value = s.close
    const opening = 1 - s.close
    front.rotation.y = -Math.PI * opening
    casing.rotation.y = -Math.PI * opening / 2
    casing.scale.z = Math.max(.05, s.close)
    casing.position.z = -.009 * opening
    marker.rotation.z = .075 * Math.sin(s.t * 22) - s.roll
    const progress = [1, ...s.pages, 0]
    leaves.forEach((u, i) => {
      const turn = progress[i]
      const curl = Math.sin(Math.PI * turn)
      u.angle.value = Math.PI * turn * opening - Math.sin(s.close * Math.PI) * turn * (i / count) * .12
      u.arch.value = (1 - turn * 2) * opening
      u.bend.value = curl * .78
      const distance = turn > .5 ? 1 - progress[i + 1] : progress[i - 1]
      u.sweep.value = Math.cos(distance * Math.PI) + .42 * Math.sin(distance * Math.PI)
      u.shade.value = .38 * (1 - smooth(.14, .78, distance))
      u.close.value = turn > .5 ? 0 : s.close
    })
    return positionBook(root, s, motion)
  }
  return { root, pose }
}

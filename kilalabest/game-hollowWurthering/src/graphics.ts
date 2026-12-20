import {
  CanvasTexture, Mesh, MeshBasicMaterial, OrthographicCamera, PlaneGeometry, ShaderMaterial,
  SRGBColorSpace, Texture,
} from 'three'
import type { Camera, Scene, ShaderMaterialParameters, WebGLRenderer } from 'three'

export type Brush = CanvasRenderingContext2D

export async function prepareScene(renderer: WebGLRenderer, scene: Scene, camera: Camera) {
  if (renderer.extensions.has('KHR_parallel_shader_compile')) {
    await renderer.compileAsync(scene, camera)
  } else {
    renderer.compile(scene, camera)
  }
}

export function surface(width: number, height: number, density = 1) {
  const canvas = document.createElement('canvas')
  canvas.width = Math.ceil(width * density)
  canvas.height = Math.ceil(height * density)
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    throw new Error('浏览器无法绘制图层')
  }
  ctx.scale(density, density)
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  return ctx
}

export function canvasMap(ctx: Brush) {
  const texture = new CanvasTexture(ctx.canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}

export function rawMap(image: HTMLImageElement) {
  const texture = new Texture(image)
  texture.needsUpdate = true
  return texture
}

export function plane(map: Texture, width: number, height: number, order: number) {
  const object = new Mesh(new PlaneGeometry(width, height), new MeshBasicMaterial({
    map,
    depthTest: false,
    depthWrite: false,
    transparent: true,
  }))
  object.renderOrder = order
  return object
}

export const vertex = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`

export function shaderPlane(
  parameters: ShaderMaterialParameters,
  width: number,
  height: number,
  order: number,
) {
  const mesh = new Mesh(new PlaneGeometry(width, height), new ShaderMaterial({
    vertexShader: vertex,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    ...parameters,
  }))
  mesh.renderOrder = order
  return mesh
}

export function ortho(width: number, height: number) {
  const camera = new OrthographicCamera(-width / 2, width / 2, height / 2, -height / 2, 0.1, 2500)
  camera.position.z = 1000
  return camera
}

export function fitView(camera: OrthographicCamera, width: number, height: number) {
  camera.left = -width / 2
  camera.right = width / 2
  camera.top = height / 2
  camera.bottom = -height / 2
  camera.updateProjectionMatrix()
}

export function path(
  ctx: Brush,
  data: string,
  fill: string | CanvasGradient,
  stroke = '#080b1d',
  width = 4,
) {
  const shape = new Path2D(data)
  if (fill) {
    ctx.fillStyle = fill
    ctx.fill(shape)
  }
  if (width > 0) {
    ctx.lineWidth = width
    ctx.strokeStyle = stroke
    ctx.stroke(shape)
  }
}

export function line(ctx: Brush, data: string, color: string, width: number) {
  path(ctx, data, '', color, width)
}

export function gradient(ctx: Brush, top: number, bottom: number, ...colors: string[]) {
  const fill = ctx.createLinearGradient(0, top, 0, bottom)
  colors.forEach((color, i) => fill.addColorStop(i / (colors.length - 1), color))
  return fill
}

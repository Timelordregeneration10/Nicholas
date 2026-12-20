import {
  AdditiveBlending, BufferGeometry, DoubleSide, Float32BufferAttribute, Group, Mesh,
  PlaneGeometry, Points, Scene, ShaderMaterial, Texture, Vector2, WebGLRenderer,
} from 'three'
import { decodeImage } from '../../../story/prewarm'
import { DISK_WIDTH } from './math'
import { createDust } from './dust'
import type { View } from './view'
import type { SkyRenderer } from './renderer'
import nebulaUrl from '../assets/nebula.webp?scene'
import backdropFragment from './sky.frag.glsl?raw'
import nebulaFragment from './nebula.frag.glsl?raw'
import starFragment from './stars.frag.glsl?raw'
import starVertex from './stars.vert.glsl?raw'

export function webgl(canvas: HTMLCanvasElement, context: WebGL2RenderingContext, view: View): SkyRenderer {
  const renderer = new WebGLRenderer({ canvas, context, alpha: false, antialias: false })
  const scene = new Scene()
  const system = new Group()
  system.matrixAutoUpdate = false
  scene.add(system)
  const uniforms = {
    time: { value: 0 },
    angle: { value: 0 },
    zoom: { value: 1 },
    pixelRatio: { value: 1 },
    density: { value: 1 },
    spread: { value: 1 },
    inclination: { value: 0.5 },
    aspect: { value: new Vector2() },
    hoverId: { value: -1 },
    selectedId: { value: -1 },
  }
  const backdrop = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
    depthWrite: false, depthTest: false, uniforms,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 1.0, 1.0);
      }`,
    fragmentShader: backdropFragment,
  }))
  backdrop.frustumCulled = false
  scene.add(backdrop)

  const image = new Texture()
  const ready = decodeImage(nebulaUrl).then(source => {
    image.image = source
    image.needsUpdate = true
  })
  image.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy())
  const luminous = {
    transparent: true, depthWrite: false, depthTest: false,
    blending: AdditiveBlending,
  } as const
  const disc = new Mesh(new PlaneGeometry(DISK_WIDTH, DISK_WIDTH, 128, 128), new ShaderMaterial({
    ...luminous, uniforms: { ...uniforms, image: { value: image } }, side: DoubleSide,
    vertexShader: `
      varying vec2 vUv;
      uniform float inclination;
      void main() {
        vUv = uv;
        vec3 pos = position;
        pos.z = 0.024 * sin(pos.x * 7.1) * sin(pos.y * 5.3) + 0.015 * cos(pos.y * 11.3);
        pos.z *= smoothstep(0.08, 0.47, inclination);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }`,
    fragmentShader: nebulaFragment,
  }))
  disc.material.forceSinglePass = true
  disc.renderOrder = 1
  const dust = createDust(uniforms)
  system.add(disc, dust)

  const geometry = new BufferGeometry()
  const coords = []
  const tint = []
  const info = []
  for (const star of view.stars) {
    coords.push(star.x, star.y, star.z)
    const hex = parseInt(star.topic.color.slice(1), 16)
    tint.push((hex >> 16) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255)
    info.push(star.light, star.size, star.phase, star.anime.repeat ? 1 : 0)
  }
  const enabled = new Float32BufferAttribute(new Float32Array(view.stars.length).fill(1), 1)
  geometry.setAttribute('position', new Float32BufferAttribute(coords, 3))
  geometry.setAttribute('tint', new Float32BufferAttribute(tint, 3))
  geometry.setAttribute('info', new Float32BufferAttribute(info, 4))
  geometry.setAttribute('enabled', enabled)
  const stars = new Points(geometry, new ShaderMaterial({
    ...luminous, uniforms, vertexShader: starVertex, fragmentShader: starFragment,
  }))
  stars.renderOrder = 4
  system.add(stars)

  let filtered = false
  return {
    mode: 'webgl',
    ready,
    resize() {
      const { width, height, dpr } = view
      renderer.setPixelRatio(dpr)
      renderer.setSize(width, height, false)
      uniforms.pixelRatio.value = dpr
      uniforms.spread.value = Math.min(1, Math.max(0.22, view.radius / 680))
      uniforms.aspect.value.set(width / height, 1)
    },
    filter(visible) {
      filtered = visible.size !== view.stars.length
      for (let i = 0; i < view.stars.length; i++) {
        enabled.setX(i, visible.has(i) ? 1 : 0)
      }
      enabled.needsUpdate = true
    },
    draw(time, hover, selected) {
      uniforms.angle.value = view.pose.spin
      uniforms.inclination.value = Math.cos(view.tilt)
      uniforms.zoom.value = view.pose.zoom
      uniforms.time.value = time
      uniforms.hoverId.value = hover ?? -1
      uniforms.selectedId.value = selected ?? -1
      const opacity = selected !== null ? 0.64 : filtered ? 0.61 : 1
      uniforms.density.value = opacity / Math.max(1, view.pose.zoom ** 0.42)
      system.matrix.copy(view.rotation)
      system.matrixWorldNeedsUpdate = true
      renderer.render(scene, view.camera)
    },
    dispose() {
      for (const piece of [stars, dust, disc, backdrop]) {
        piece.material.dispose()
        piece.geometry.dispose()
      }
      image.dispose()
      renderer.dispose()
    },
  }
}

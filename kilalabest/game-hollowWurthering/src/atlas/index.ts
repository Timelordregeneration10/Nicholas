import { AdditiveBlending, Group, PerspectiveCamera, Scene, Vector2 } from 'three'
import type { Texture, WebGLRenderer } from 'three'
import type { Art } from '../assets'
import { finale, games } from '../games'
import { plane, prepareScene, rawMap, shaderPlane } from '../graphics'
import { ease, mix } from '../math'
import { framing } from '../story'
import type { Story } from '../story'
import { chart, marker, rose, route } from './chart'
import { BLEED, CARD_H, CARD_W, mount, print, title } from './gilding'
import veilFragment from './veil.frag.glsl?raw'
import traceFragment from './trace.frag.glsl?raw'
import spillFragment from './spill.frag.glsl?raw'

const PITCH = 474
export const HEIGHT = 1000
const DISTANCE = 1800
const TRAIL = 369
const CHART_WIDTH = 3950

export function coverView(story: Story, aspect: number) {
  const scale = Math.min(1, aspect * 1.61)
  const width = mix(CARD_W * scale, HEIGHT * aspect, story.zoom)
  const height = mix(CARD_H * scale, HEIGHT, story.zoom)
  return { scale, width, height, aspect: width / height, fraction: height / HEIGHT }
}

export function portalVisible(story: Story, aspect: number) {
  const { scale } = coverView(story, aspect)
  const offset = (games.length - story.slide) * PITCH * scale
  return story.opening > 0 && offset < aspect * HEIGHT * 0.74 + CARD_W
}

function makeCard(game: typeof finale, map: Texture, border: Texture, ratio = CARD_W / CARD_H) {
  const group = new Group()
  const crop = ratio / (CARD_W / CARD_H)
  const art = shaderPlane({
    uniforms: {
      uArt: { value: map },
      uAlpha: { value: 1 },
      uFeather: { value: 0 },
      uLight: { value: 1 },
      uCrop: { value: new Vector2(Math.min(1, 1 / crop), Math.min(1, crop)) },
    },
    fragmentShader: `
      varying vec2 vUv;
      uniform sampler2D uArt;
      uniform float uAlpha;
      uniform float uFeather;
      uniform float uLight;
      uniform vec2 uCrop;
      void main() {
        vec2 uv = (vUv - .5) * uCrop + .5;
        vec2 edge = min(vUv, 1. - vUv);
        float fade = smoothstep(0., .135, min(edge.x, edge.y));
        gl_FragColor = vec4(texture2D(uArt, uv).rgb * uLight, uAlpha * mix(1., fade, uFeather));
      }
    `,
  }, CARD_W, CARD_H, 12)
  const label = plane(print(game), CARD_W, CARD_H, 13)
  const frame = plane(border, CARD_W + BLEED * 2, CARD_H + BLEED * 2, 14)
  group.add(art, label, frame)
  return { group, art, label, frame }
}

export function makeAtlas(art: Art, portal: Texture) {
  const scene = new Scene()
  const fov = Math.atan(HEIGHT / (2 * DISTANCE)) * 360 / Math.PI
  const camera = new PerspectiveCamera(fov, 1, 1, DISTANCE * 3)
  camera.position.z = DISTANCE
  const veil = shaderPlane({
    uniforms: {
      uOpen: { value: 0 },
      uAspect: { value: 1 },
      uOrigin: { value: new Vector2() },
    },
    fragmentShader: veilFragment,
  }, HEIGHT, HEIGHT, 1)
  const chartMap = chart(CHART_WIDTH)
  const spill = shaderPlane({
    uniforms: {
      uSize: { value: new Vector2() },
      uAspect: { value: 1 },
      uZoom: { value: 0 },
      uCover: { value: portal },
    },
    blending: AdditiveBlending,
    fragmentShader: spillFragment,
  }, HEIGHT, HEIGHT, 11)
  const ink = shaderPlane({
    uniforms: {
      uScroll: { value: 0 },
      uMap: { value: chartMap },
      uOpen: { value: 0 },
      uFold: { value: 0 },
      uWidth: { value: CHART_WIDTH / HEIGHT },
      uAspect: { value: 1 },
    },
    fragmentShader: traceFragment,
  }, CHART_WIDTH, HEIGHT, 2)
  const edges = shaderPlane({
    uniforms: {
      uPage: { value: 0 },
      uAspect: { value: 1 },
    },
    fragmentShader: `
      varying vec2 vUv;
      uniform float uPage;
      uniform float uAspect;
      void main() {
        float edge = min(vUv.x, 1. - vUv.x);
        float shade = 1. - smoothstep(.0, min(.21, .36 / uAspect), edge);
        gl_FragColor = vec4(.006, .012, .036, shade * .82 * uPage);
      }
    `,
  }, HEIGHT, HEIGHT, 16)

  const length = games.length * PITCH
  const scroll = new Group()
  const heading = plane(title(), 740, 124, 8)
  const compass = plane(rose(), 395, 395, 4)
  const track = plane(route(length, PITCH), length + PITCH * 2, 155, 6)
  const pointer = plane(marker(), 104, 107, 7)
  const border = mount()
  const cards = games.map((game, i) => {
    const image = art.covers[i]
    return makeCard(game, rawMap(image), border, image.naturalWidth / image.naturalHeight)
  })
  cards.push(makeCard(finale, portal, border))
  scroll.add(compass, track, pointer, ...cards.map(card => card.group))
  scene.add(veil, ink, scroll, heading, edges, spill)

  function layout(story: Story, aspect: number) {
    const { slide, t, zoom, opening } = story
    const { scale, width, height } = coverView(story, aspect)
    const view = framing(t, aspect)
    const startX = (136 - view.x) / view.height
    const startY = (view.y - 259) / view.height
    const unveil = ease(0.13, 0.92, opening)
    const fold = ease(0, 0.57, zoom)
    const page = unveil * (1 - fold)
    const ratio = mix(0.12, 1, unveil)
    camera.aspect = aspect
    camera.updateProjectionMatrix()

    veil.scale.x = aspect * 1.002
    veil.material.uniforms.uOpen.value = opening
    veil.material.uniforms.uAspect.value = aspect
    veil.material.uniforms.uOrigin.value.set(startX, startY)
    edges.scale.x = aspect * 1.002
    edges.material.uniforms.uPage.value = page
    edges.material.uniforms.uAspect.value = aspect
    spill.visible = zoom > 0
    spill.scale.x = aspect * 1.002
    spill.material.uniforms.uAspect.value = aspect
    spill.material.uniforms.uSize.value.set(width / HEIGHT, height / HEIGHT)
    spill.material.uniforms.uZoom.value = zoom
    ink.scale.setScalar(mix(0.35, 1, ease(0.01, 0.66, opening)))
    const trail = (length / 2 - slide * PITCH) * 0.52
    ink.position.set(trail * ink.scale.x, startY * HEIGHT * (1 - ink.scale.x), 0)
    ink.material.uniforms.uOpen.value = opening
    ink.material.uniforms.uScroll.value = trail / HEIGHT
    ink.material.uniforms.uFold.value = fold
    ink.material.uniforms.uAspect.value = aspect

    heading.scale.setScalar(Math.min(1, aspect * 1.29))
    const headingY = mix(330, 399, ease(0.58, 1.16, aspect))
    heading.position.y = mix(290, headingY, unveil) + fold * 105
    heading.material.opacity = page
    scroll.position.set(startX * HEIGHT * (1 - unveil), startY * HEIGHT * (1 - unveil), 0)
    scroll.scale.setScalar(scale * ratio)
    scroll.rotation.x = -0.57 * (1 - unveil)
    compass.position.set(-PITCH * (1.05 + slide), 3, -100)
    compass.rotation.z = slide * 0.68
    compass.material.opacity = page * 0.75
    track.position.set(length / 2 - PITCH * slide, -TRAIL, 0)
    track.material.opacity = page * 0.85
    pointer.position.y = -TRAIL + 38 + 13 * Math.sin(Math.PI * slide) ** 2
    pointer.material.opacity = page

    cards.forEach((card, i) => {
      const final = i === games.length
      const offset = i - slide
      const distance = Math.abs(offset)
      const far = ease(0.02, 1.47, distance)
      const appear = ease(0.24 + 0.09 * Math.min(i, 3), 1, opening)
      const opacity = appear * (final ? 1 : 1 - fold)
      const x = offset * PITCH
      card.group.visible = opacity > 0 && Math.abs(x) * scale < aspect * HEIGHT * 0.72 + CARD_W
      card.group.position.set(x, -18 * far - (1 - appear) * 85, -310 * far)
      card.group.rotation.y = -Math.sign(offset) * far * 0.23
      card.group.rotation.x = (1 - appear) * 0.36
      card.group.scale.setScalar(0.83 + 0.17 * appear)
      card.art.material.uniforms.uAlpha.value = opacity
      card.art.material.uniforms.uLight.value = 1 - 0.31 * far
      if (final) {
        card.art.material.uniforms.uFeather.value = ease(0.12, 0.45, zoom) * (1 - ease(0.77, 0.97, zoom))
        card.art.scale.set(width / (scale * CARD_W), height / (scale * CARD_H), 1)
      }
      card.frame.material.opacity = (1 - 0.6 * far) * opacity * (1 - ease(0, 0.11, zoom))
      card.label.material.opacity = opacity * (1 - 0.32 * far) * (1 - ease(0, 0.3, zoom))
      card.label.position.y = -80 * zoom
    })
  }

  function prepare(renderer: WebGLRenderer) {
    return prepareScene(renderer, scene, camera)
  }

  return { scene, camera, layout, prepare, cards, ink, chartMap }
}

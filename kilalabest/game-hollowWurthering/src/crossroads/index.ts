import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Points, Scene, ShaderMaterial,
} from 'three'
import type { Art } from '../assets'
import { fitView, ortho, rawMap, shaderPlane } from '../graphics'
import { ease, seeded } from '../math'
import { framing, poseAt } from '../story'
import { makeKnight } from './knight'
import { makeRuins } from './ruins'
import cavern from './cavern.frag.glsl?raw'

function fireflies() {
  const count = 620
  const random = seeded(8692)
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    positions.set([(random() - 0.5) * 1480 + 164, random() * 727 - 330, random()], i * 3)
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(positions, 3))
  const material = new ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPixels: { value: 1 },
    },
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: AdditiveBlending,
    vertexShader: `
      uniform float uTime;
      uniform float uPixels;
      varying float vLight;
      varying float vDistance;
      void main() {
        vec3 p = position;
        p.x += sin(4. * p.x + uTime * .28) * 8.;
        p.y = mod(p.y + uTime * (2. + 10. * p.z) + 330., 727.) - 330.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
        gl_PointSize = (2. + pow(p.z, 5.) * 19.) * uPixels;
        vLight = (.58 + .42 * cos(uTime * .68 + p.x * 17.)) * (1. - .65 * p.z);
        vDistance = p.z;
      }`,
    fragmentShader: `
      varying float vLight;
      varying float vDistance;
      void main() {
        float d = length(gl_PointCoord.xy - .5) * 2.;
        float halo = exp(-d*d*4.6) * .59;
        float dust = 1.2 * exp(-d*d*(29. - 9. * vDistance));
        gl_FragColor = vec4(vec3(.83,.92,1.), vLight * (halo + dust));
      }`,
  })
  const points = new Points(geometry, material)
  points.renderOrder = 12
  points.frustumCulled = false
  return points
}

export function makeCrossroads(art: Art) {
  const scene = new Scene()
  const camera = ortho(1, 1)
  const background = shaderPlane({
    fragmentShader: cavern,
    uniforms: {
      uAspect: { value: 1 },
      uImage: { value: rawMap(art.ruins) },
      uTime: { value: 0 },
      uTravel: { value: 0 },
    },
  }, 1, 1, 1)
  const ruins = makeRuins()
  const motes = fireflies()
  const knight = makeKnight(art.sky)
  scene.add(background, ruins, motes, knight.group)

  function layout(t: number, ambient: number, aspect: number, screenHeight: number) {
    const view = framing(t, aspect)
    const pixels = screenHeight / view.height
    fitView(camera, aspect * view.height, view.height)
    camera.position.set(view.x, -view.y, 1000)
    const outside = t > 1.2
    const light = ease(0.84, 2.51, t)
    knight.shell.color.setRGB(0.09 + 0.91 * light, 0.16 + 0.84 * light, 0.27 + 0.73 * light)
    ruins.visible = outside
    background.visible = outside
    motes.visible = outside
    if (outside) {
      background.scale.set(view.height * aspect * 1.001, view.height * 1.001, 1)
      background.position.set(view.x, -view.y, 0)
      background.material.uniforms.uAspect.value = aspect
      background.material.uniforms.uTravel.value = ease(2.1, 5.9, t)
      background.material.uniforms.uTime.value = ambient
      motes.material.uniforms.uTime.value = ambient
      motes.material.uniforms.uPixels.value = Math.min(5, pixels)
    }
    knight.pose(poseAt(t), ambient)
    knight.sky(t, ambient, view.initial, aspect, pixels)
    return view
  }
  return { scene, camera, layout, background, eyes: knight.eyes }
}

import {
  DoubleSide, Group, Mesh, PlaneGeometry, ShaderMaterial, Vector2, Vector4,
  type Texture,
} from 'three'
import { quad } from '@lake/materials'
import { archHeight } from '@garden/story'
import type { Paintings } from '../assets'
import type { Shot } from '../shot'
import { randomSequence, smooth, windowed } from '../timeline'
import archFragment from '../shaders/arch.frag.glsl?raw'
import skyFragment from '../shaders/heavens.frag.glsl?raw'

export const firstArch = 15.98

// The motion of a backdrop is expressed in camera space. Individual clouds
// and each successive arch are at different depths and have real parallax.
function paintedPlane(art: Texture, arch: boolean) {
  const material = new ShaderMaterial({
    uniforms: { uArt: { value: art }, uOpacity: { value: 0 }, uTime: { value: 0 } },
    defines: arch ? { ARCH: 1 } : {},
    transparent: true, depthWrite: false, side: DoubleSide,
    vertexShader: `
      varying vec2 vUv;
      varying float vDepth;
      void main() {
        vUv = uv;
        vec3 p = position;
        #ifdef ARCH
          p.y -= (1. - uv.y) * .19;
          vUv.y = p.y + .5;
        #else
          p.z = .13 * (1. - 4. * p.x * p.x) * cos(p.y * 2.);
        #endif
        vec4 v = modelMatrix * vec4(p, 1.);
        vDepth = -v.z;
        gl_Position = projectionMatrix * v;
      }
    `,
    fragmentShader: arch ? archFragment : `
      varying vec2 vUv;
      uniform sampler2D uArt;
      uniform float uOpacity;
      void main() {
        vec4 c = texture2D(uArt, vUv);
        c.rgb *= vec3(.917, .912, 1.);
        gl_FragColor = vec4(c.rgb, c.a * uOpacity);
      }
    `,
  })
  material.forceSinglePass = true
  const mesh = new Mesh(new PlaneGeometry(1, 1, 16, 5), material)
  mesh.frustumCulled = false
  return mesh
}

export function heavens(art: Paintings, noise: Texture) {
  const aim = new Vector4()
  const flight = new Vector4()
  const weather = new Vector4()
  const pan = new Vector2()
  const sky = quad(skyFragment, {
    uAim: { value: aim }, uFlight: { value: flight }, uWeather: { value: weather },
    uDawn: { value: art.dawn }, uEye: { value: art.eye }, uNoise: { value: noise },
    uPan: { value: pan }, uHeight: { value: archHeight },
  })
  sky.material.transparent = true
  const group = new Group()
  const random = randomSequence(2077)
  const clouds = Array.from({ length: 25 }, (_, i) => {
    const mesh = paintedPlane(art.vapor, false)
    mesh.renderOrder = -20 - i
    group.add(mesh)
    const w = 4.3 + random() * 6
    const a = i * 2.413 + random() * .75
    const r = i < 4 ? 2.1 + random() * 1.2 : 2.6 + random() * 2.5
    mesh.scale.set(w, w * .5, w)
    mesh.rotation.set(random() * .41 - .18, random() * .58 - .28, a + Math.PI / 2)
    return { mesh, a, r, z: 6 + i * 1.09 + random() * .39 }
  })
  const gates = Array.from({ length: 6 }, (_, i) => {
    const mesh = paintedPlane(art.arcade, true)
    mesh.renderOrder = -9 + i
    group.add(mesh)
    return mesh
  })

  function update(s: Shot) {
    const { t, clock, panX, panY, gateDepth } = s
    aim.set(s.axisX, s.axisY, s.focal, s.wide)
    flight.set(t, clock, s.travel, s.aspect)
    weather.set(s.aperture, s.tunnel, s.gate, gateDepth)
    pan.set(panX, panY)
    sky.visible = gateDepth > 0
    const drift = .074 * clock
    const enter = windowed(t, 1.84, 3.39, 6.79, 8.1)
    for (const { mesh, a, r, z } of clouds) {
      const d = z - s.travel
      mesh.visible = enter > 0 && d > .33 && d < 16
      if (!mesh.visible) {
        continue
      }
      const radius = r + .27 * Math.sin(clock * .61 + a)
      mesh.position.set(radius * Math.cos(a + drift) - panX * .08,
        radius * Math.sin(a + drift) + 2.48 * (s.aperture - 1), -d)
      mesh.rotation.z = a + drift + Math.PI / 2
      const opacity = .91 * enter * windowed(d, .33, 2.12, 9, 16)
      mesh.material.uniforms.uOpacity.value = opacity
    }
    gates.forEach((mesh, i) => {
      const d = gateDepth - i * 4.45
      mesh.visible = t > firstArch && d > 0 && d < 33
      if (mesh.visible) {
        const { width, height } = art.arcade.image
        mesh.scale.set(archHeight * width / height, archHeight, 1)
        mesh.position.set(0, archHeight * .045, -d)
        mesh.rotation.z = i * .157 * Math.sin(t * .92 - i * .74)
        mesh.material.uniforms.uTime.value = clock
        mesh.material.uniforms.uOpacity.value = windowed(d, .12, 1, 20, 33) * smooth(firstArch, 17.28, t)
      }
    })
  }

  return { sky, group, update }
}

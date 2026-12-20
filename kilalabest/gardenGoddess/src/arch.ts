import { Mesh, PlaneGeometry, ShaderMaterial, type Scene, type Texture } from 'three'
import type { Uniforms } from '@lake/materials'
import { archHeight, entry, gates, mix, smooth } from './story'

// Both cameras look through this same aperture. On narrow screens the
// jambs come a little closer so the viewer can still see the way in.
export function entryWidth(aspect: number) {
  return mix(.66, 1, smooth(.4, .87, aspect))
}

export function gate(scene: Scene, painting: Texture, shared: Uniforms, entrance = false) {
  const height = entrance ? entry.height : archHeight
  const distance = entrance ? entry.distance : gates[0]
  const far = entrance ? 8.5 : 10.5
  const material = new ShaderMaterial({
    transparent: true, depthWrite: true,
    uniforms: { ...shared, uArt: { value: painting }, uFar: { value: far } },
    vertexShader: `
      varying vec2 vUv;
      varying float vDepth;
      void main() {
        vUv = uv;
        vec4 eye = modelViewMatrix * vec4(position, 1.);
        vDepth = -eye.z;
        gl_Position = projectionMatrix * eye;
      }
    `,
    fragmentShader: `
      uniform sampler2D uArt;
      uniform float uTime;
      uniform float uFar;
      varying vec2 vUv;
      varying float vDepth;
      void main() {
        vec4 col = texture2D(uArt, vUv);
        float show = 1. - smoothstep(uFar - 2.8, uFar, vDepth);
        if (col.a * show < .034) discard;
        float gold = smoothstep(.09, .41, col.r - col.b);
        float wave = pow(max(0., sin(9. * vUv.y + uTime * 1.38)), 8.);
        col.rgb *= vec3(.84, .78, .9);
        col.rgb += vec3(.5, .32, .15) * gold * (.56 + wave);
        col.rgb += vec3(.41, .32, .16) * (1. - show);
        gl_FragColor = vec4(col.rgb, show * smoothstep(.01, .94, col.a));
      }
    `,
  })
  const arch = new Mesh(new PlaneGeometry(height, height), material)
  arch.position.set(0, height * .5 - .03, -distance)
  arch.renderOrder = 1
  scene.add(arch)
  return (travel: number, aspect: number) => {
    arch.visible = travel < distance && distance - travel < far
    // The gate geometry can compile while the painting is still in flight.
    const image = painting.image
    arch.scale.x = image.width / image.height * (entrance ? entryWidth(aspect) : 1)
  }
}

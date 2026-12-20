import {
  AdditiveBlending, DoubleSide, Group, Mesh, PlaneGeometry, ShaderMaterial, Vector3,
} from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import crystal from './shaders/crystal.frag.glsl?raw'
import glimmer from './shaders/glimmer.frag.glsl?raw'

const vertexShader = `
  varying vec3 face, point, eye;
  void main() {
    vec4 p = modelViewMatrix * vec4(position, 1.);
    point = position;
    face = normalMatrix * normal;
    eye = -p.xyz;
    gl_Position = projectionMatrix * p;
  }
`

// Both pieces are modeled in Blender. Keep their facets, metalwork and inner
// star separate so the lighting follows the camera as the object turns.
export async function loadCrystal(url: string) {
  const { scene } = await new GLTFLoader().loadAsync(url)
  const light = { value: 0 }
  const hue = { value: new Vector3(.19, .63, 1) }
  const clock = { value: 0 }
  const group = new Group()
  const uniforms = { uTime: clock, uLight: light, uTint: hue }
  scene.traverse(mesh => {
    if (!(mesh instanceof Mesh)) {
      return
    }
    const glass = mesh.name === 'Glass'
    const gem = mesh.name === 'Sapphire'
    mesh.material = new ShaderMaterial({
      defines: { [mesh.name.toUpperCase()]: 1 },
      uniforms,
      vertexShader,
      fragmentShader: crystal,
      side: DoubleSide,
      depthWrite: !glass,
      transparent: glass,
    })
    mesh.material.forceSinglePass = true
    mesh.renderOrder = glass ? 7 : gem ? 3 : 4
  })
  const halo = new Mesh(new PlaneGeometry(1, 1), new ShaderMaterial({
    uniforms,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 centre = modelViewMatrix[3];
        centre.xy += position.xy * length(modelMatrix[0].xyz);
        gl_Position = projectionMatrix * centre;
      }
    `,
    fragmentShader: glimmer,
    blending: AdditiveBlending,
    transparent: true,
    depthWrite: false,
  }))
  halo.renderOrder = 8
  group.add(scene, halo)
  return { group, model: scene, halo, light, hue: hue.value, clock }
}

export type Crystal = Awaited<ReturnType<typeof loadCrystal>>

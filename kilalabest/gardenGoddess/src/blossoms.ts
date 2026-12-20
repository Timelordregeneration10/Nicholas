import { DoubleSide, Mesh, ShaderMaterial, type Scene } from 'three'
import { instances, type Uniforms } from '@lake/materials'
import { randomSequence, shore } from './story'
import vertexShader from './shaders/flowers.vert.glsl?raw'
import fragmentShader from './shaders/flowers.frag.glsl?raw'

function flowers(uniforms: Uniforms, data: number[], hand: boolean) {
  const material = new ShaderMaterial({
    defines: hand ? { OFFERING: 1 } : {},
    side: DoubleSide, transparent: true, depthWrite: true,
    uniforms, vertexShader, fragmentShader,
  })
  material.forceSinglePass = true
  const mesh = new Mesh(instances(hand ? 16 : 5, hand ? 16 : 6, { plant: data }), material)
  mesh.frustumCulled = false
  mesh.renderOrder = hand ? 0 : 4
  return mesh
}

// One stem, two leaves, a receptacle and nine petals share each root.
// Split the bed into short stretches, so only the nearby plants are skinned.
export function plantBorders(scene: Scene, uniforms: Uniforms, landing = false) {
  const random = randomSequence(717)
  const interval = 5
  const pieces: { mesh: Mesh; start: number }[] = []
  function scatter(start: number) {
    const data: number[] = []
    for (let z = start; z < Math.min(shore, start + interval); z += .11 + random() * .26) {
      for (const side of [-1, 1]) {
        const x = side * ((start < 0 ? 1.29 : 1.46) + random() * .63)
        const height = (start < 0 ? .25 : .4) + random() * .63
        const seed = random()
        for (let part = 0; part < 13; part++) {
          data.push(x, z, height, seed)
        }
      }
    }
    const mesh = flowers(uniforms, data, false)
    pieces.push({ mesh, start })
    scene.add(mesh)
  }
  for (let start = 0; start < shore; start += interval) {
    scatter(start)
  }
  // Append the approach last to preserve the same seeds beyond the arch.
  if (landing) {
    scatter(-interval)
  }
  return (distance: number) => {
    pieces.forEach(({ mesh, start }) => {
      const delta = start - distance
      mesh.visible = delta + interval > .5 && delta < 8
    })
  }
}

export function handFlower(scene: Scene, uniforms: Uniforms) {
  // The three corolla layers open successively from outside to inside.
  const parts = 1 + 9 * 3
  const mesh = flowers(uniforms, Array(parts * 4).fill(0), true)
  scene.add(mesh)
  return mesh
}

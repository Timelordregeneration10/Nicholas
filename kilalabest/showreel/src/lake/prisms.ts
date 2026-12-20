import {
  BatchedMesh, BufferGeometry, Float32BufferAttribute, Object3D, ShaderMaterial, Vector2,
} from 'three'
import { ramp, random, type Point } from '../math'
import type { FloorAssets } from '../scene/assets'
import { type Cell, liftStart, masonry, outline, socketAt, stonePose } from './stones'
import shared from '../scene/light.glsl?raw'
import stone from './stone.glsl?raw'

interface Vertex extends Point {
  z: number
  inset: number
}

function cutStone(cell: Cell) {
  const rand = random(Math.floor(cell.seed * 1_000_000))
  const depth = 0.074 + rand() * 0.036
  const layers = outline(cell).map(point => {
    const dx = point.x - cell.x
    const dy = point.y - cell.y
    const length = Math.hypot(dx, dy)
    const wear = 0.002 + rand() ** 3 * 0.005
    const gap = 0.0012 + rand() * 0.0017
    function corner(inset: number, z: number): Vertex {
      const f = 1 - inset / length
      return { x: dx * f, y: dy * f, z, inset }
    }
    return [
      corner(gap + wear + 0.004, (rand() - 0.5) * 0.0019),
      corner(gap + wear * 0.6, -wear),
      corner(gap, -0.011 - rand() * 0.006),
      corner(gap + rand() * 0.003, -depth + wear),
      corner(gap + wear, -depth),
    ]
  })
  const top = { x: 0, y: 0, z: 0, inset: (cell.outer - cell.inner) * 0.5 }
  const bottom = { ...top, z: -depth }
  const position: number[] = []
  const masonry: number[] = []
  function triangle(a: Vertex, b: Vertex, c: Vertex) {
    for (const v of [a, b, c]) {
      position.push(v.x, v.y, v.z)
      masonry.push(cell.x + v.x, cell.y + v.y, cell.seed, v.inset)
    }
  }
  for (let i = 0; i < layers.length; i++) {
    const a = layers[i]
    const b = layers[(i + 1) % layers.length]
    triangle(top, a[0], b[0])
    triangle(bottom, b[4], a[4])
    for (let j = 0; j < a.length - 1; j++) {
      triangle(a[j], a[j + 1], b[j + 1])
      triangle(a[j], b[j + 1], b[j])
    }
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(position, 3))
  geometry.setAttribute('masonry', new Float32BufferAttribute(masonry, 4))
  geometry.computeVertexNormals()
  return geometry
}

export function createPrisms(assets: FloorAssets, aspect: number) {
  const { cells, diameter } = masonry(aspect)
  const model = new Object3D()
  const sun = new Vector2()
  const uniforms = {
    time: { value: 0 },
    diameter: { value: diameter },
    flight: { value: 0 },
    powered: { value: 0 },
    pointer: { value: sun },
    grain: { value: assets.grit },
    rock: { value: assets.rock },
    relic: { value: assets.relic },
  }
  const material = new ShaderMaterial({
    uniforms,
    vertexShader: `
      #include <batching_pars_vertex>
      attribute vec4 masonry;
      varying vec4 block;
      varying vec3 localPoint, axis, viewNormal, eye;
      varying float lift;
      void main() {
        #include <batching_vertex>
        block = masonry;
        localPoint = position;
        axis = normal;
        vec4 model = modelViewMatrix * batchingMatrix * vec4(position, 1.);
        viewNormal = normalMatrix * mat3(batchingMatrix) * normal;
        eye = -model.xyz;
        lift = batchingMatrix[3].z;
        gl_Position = projectionMatrix * model;
      }
    `,
    fragmentShader: shared + stone,
  })
  // Batch unique masonry instead of cloning an identical bevel for every block.
  const pieces = cells.map(cutStone)
  const total = pieces.reduce((n, piece) => n + piece.getAttribute('position').count, 0)
  const mesh = new BatchedMesh(cells.length, total, 0, material)
  mesh.frustumCulled = mesh.perObjectFrustumCulled = mesh.sortObjects = false
  mesh.name = 'Sunken calendar'
  mesh.position.z = -0.014
  for (const piece of pieces) {
    mesh.addInstance(mesh.addGeometry(piece))
    piece.dispose()
  }
  let previous = -1
  let wasReduced = false
  function update(time: number, flight: number, tip: Point, reduced: boolean) {
    uniforms.time.value = time
    uniforms.flight.value = flight
    uniforms.powered.value = ramp(flight, socketAt, liftStart)
    sun.set(tip.x * aspect, tip.y).multiplyScalar(0.5)
    if (flight === previous && reduced === wasReduced) {
      return
    }
    previous = flight
    wasReduced = reduced
    cells.forEach((cell, i) => {
      const pose = stonePose(cell, flight, reduced)
      mesh.setVisibleAt(i, pose.scale > 0)
      if (!pose.scale) {
        return
      }
      model.position.set(pose.x, pose.y, pose.z)
      model.rotation.set(pose.rx, pose.ry, pose.rz)
      model.scale.setScalar(pose.scale)
      model.updateMatrix()
      mesh.setMatrixAt(i, model.matrix)
    })
  }

  function dispose() {
    mesh.dispose()
    material.dispose()
  }

  return { mesh, update, dispose }
}

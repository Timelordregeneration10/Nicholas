import { BufferGeometry, Group, InstancedMesh, Matrix4, Mesh, ShaderMaterial } from 'three'
import type { Frame } from '../motion'
import { ramp } from '../math'
import type { Assets } from './assets'
import { mooring } from './camera'
import light from './light.glsl?raw'
import fragment from './anchor.frag.glsl?raw'

// Centre lines and stock radii match the forged pieces in model_anchor.py.
// The lower arc of each link touches the inside of the one below it.
const eye = { y: 5.91, radius: .704, stock: .214 }
const link = { half: 2.045, stock: .42 }
const pitch = 2 * (link.half - link.stock)
const first = eye.y + eye.radius - eye.stock + pitch / 2
const count = 10

const vertexShader = /* glsl */ `
  varying vec3 nWorld, point, surface, localNormal;

  void main() {
    vec4 p = vec4(position, 1.);
    vec3 n = normal;
    surface = position;
    localNormal = normal;
    #ifdef USE_INSTANCING
      p = instanceMatrix * p;
      n = mat3(instanceMatrix) * normal;
      surface.y += instanceMatrix[3].y;
    #endif
    nWorld = mat3(modelMatrix) * n;
    vec4 world = modelMatrix * p;
    point = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`

function piece(model: Group, name: string) {
  const part = model.getObjectByName(name)
  if (!(part instanceof Mesh) || !(part.geometry instanceof BufferGeometry)) {
    throw new Error('船锚模型缺少部件 ' + name)
  }
  return part
}

export function createAnchor(assets: Assets) {
  const group = assets.anchor
  group.rotation.set(...mooring.rotation)
  const time = { value: 0 }
  const uniforms = { time, grit: { value: assets.grit }, rock: { value: assets.rock } }
  const iron = new ShaderMaterial({ uniforms, vertexShader, fragmentShader: light + fragment })
  piece(group, 'Iron').material = iron
  piece(group, 'Scale').material = new ShaderMaterial({
    uniforms, defines: { ENCRUSTED: 1 }, vertexShader, fragmentShader: light + fragment,
  })
  const cable = piece(group, 'Cable')
  cable.removeFromParent()
  const links = new InstancedMesh(cable.geometry, iron, count)
  links.name = 'Wrought iron chain'
  links.frustumCulled = false
  group.add(links)
  const matrix = new Matrix4()

  function update(frame: Frame, floorY: number) {
    const { journey, pointer } = frame
    const current = frame.time * .33
    time.value = frame.time
    group.visible = journey.sink < .88
    if (!group.visible) {
      return
    }
    group.position.y = floorY + mooring.offset
    // A short, fixed shackle below, with increasing drift away from the
    // anchor. Rotate around each link's long axis to preserve the contact.
    for (let i = 0; i < count; i++) {
      const reach = ramp(i, 0, 6)
      const angle = current - .24 * i + .64 * journey.position
      const x = reach * (-1.32 + .56 * Math.sin(angle) + .28 * pointer.x)
      const z = reach * (.58 * Math.cos(angle * .83) + .13 * pointer.y)
      // Seen at ±45°, both links keep the width of the original column.
      const facing = (i % 2 ? -1 : 1) * Math.PI / 4 - mooring.rotation[1]
      const twist = facing + .085 * Math.sin(angle - .41) * reach
      matrix.makeRotationY(twist)
      matrix.setPosition(x, first + i * pitch, z)
      links.setMatrixAt(i, matrix)
    }
    links.instanceMatrix.needsUpdate = true
  }
  return { group, update }
}

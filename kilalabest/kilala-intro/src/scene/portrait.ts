import {
  BackSide, Bone, CanvasTexture, DepthTexture, DoubleSide, EqualStencilFunc, Euler,
  Group, Matrix4, MeshDepthMaterial, MeshStandardMaterial, OrthographicCamera,
  Quaternion, Scene, ShaderMaterial, SkinnedMesh, Vector2, Vector3, WebGLRenderTarget,
  type WebGLRenderer,
} from 'three'
import { blinkFrame, type Pointer } from '../motion'
import { eyeX, eyeY, paintFace, paintIris, paintLids } from './paint'
import vertexShader from '../shaders/portrait.vert?raw'
import fragmentShader from '../shaders/portrait.frag?raw'

const SHADOW_SIZE = 1024
const RADIAN = Math.PI / 180
const EYE_HEIGHT = 1.5
const SHOULDER_TURN = -20

function texture(size: number, paint: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const brush = canvas.getContext('2d')
  if (!brush) {
    throw new Error('Cannot paint expression sheet')
  }
  paint(brush)
  const map = new CanvasTexture(canvas)
  map.flipY = false
  return map
}

function skeleton(model: Group) {
  const joints = new Map<string, { bone: Bone; inverse: Quaternion; rest: Quaternion }>()
  model.updateMatrixWorld(true)
  model.traverse(bone => {
    if (bone instanceof Bone && bone.parent) {
      const inverse = bone.parent.getWorldQuaternion(new Quaternion()).invert()
      joints.set(bone.name, { bone, inverse, rest: bone.getWorldQuaternion(new Quaternion()) })
    }
  })
  const angle = new Euler(0, 0, 0, 'ZXY')
  const spin = new Quaternion()
  return (name: string, x: number, y: number, z: number) => {
    const joint = joints.get(name)
    if (!joint) {
      throw new Error('Missing bone ' + name)
    }
    spin.setFromEuler(angle.set(x * RADIAN, y * RADIAN, z * RADIAN))
    joint.bone.quaternion.copy(joint.inverse).multiply(spin).multiply(joint.rest)
  }
}

export function createPortrait(model: Group, prop: Group, viewSize: Vector2) {
  const grip = skeleton(prop)
  const aim = skeleton(model)
  const root = new Scene()
  const pivot = new Group()
  root.add(pivot)
  pivot.add(model, prop)
  prop.position.y = -EYE_HEIGHT
  model.position.y = -EYE_HEIGHT
  model.rotation.y = SHOULDER_TURN * RADIAN

  const light = new OrthographicCamera(-.39, .39, .32, -.67, .1, 1.9)
  const lamp = new Vector3(-.65, .63, .91).normalize()
  light.position.copy(lamp)
  light.lookAt(0, 0, 0)
  light.updateMatrixWorld()
  const projection = new Matrix4().multiplyMatrices(light.projectionMatrix, light.matrixWorldInverse)
  const depth = new WebGLRenderTarget(SHADOW_SIZE, SHADOW_SIZE, {
    depthTexture: new DepthTexture(SHADOW_SIZE, SHADOW_SIZE),
  })
  const shadow = new MeshDepthMaterial({ side: DoubleSide })
  const face = texture(1536, paintFace)
  const lids = texture(2304, paintLids)
  const iris = texture(512, paintIris)
  const uniforms = {
    lamp: { value: lamp },
    sunProjection: { value: projection },
    depthMap: { value: depth.depthTexture },
    viewSize: { value: viewSize },
    face: { value: face },
    iris: { value: iris },
    lids: { value: lids },
    blink: { value: 0 },
    phase: { value: 0 },
    gaze: { value: new Vector2() },
    eyeCenter: { value: new Vector2(eyeX, eyeY) },
  }

  const surfaces: SkinnedMesh[] = []
  pivot.traverse(node => {
    if (node instanceof SkinnedMesh) {
      surfaces.push(node)
    }
  })

  function material(source: MeshStandardMaterial, outline = false) {
    const name = source.name
    const hairColor: unknown = source.userData.hairColor
    const hair = typeof hairColor === 'string'
    if (hair) {
      source.color.set(hairColor)
    }
    const kind = name.toUpperCase()
    return new ShaderMaterial({
      name,
      vertexShader,
      fragmentShader,
      side: outline ? BackSide : DoubleSide,
      stencilWrite: true,
      stencilFunc: EqualStencilFunc,
      stencilRef: 1,
      defines: { [kind]: 1, ...(hair ? { HAIR: 1 } : {}), ...(outline ? { OUTLINE: 1 } : {}) },
      uniforms: {
        ...uniforms,
        paint: { value: source.color.clone().convertLinearToSRGB() },
        pen: { value: name === 'Finger' ? .58 : hair ? .86 : 1 },
      },
    })
  }

  for (const surface of surfaces) {
    const source = surface.material
    if (!(source instanceof MeshStandardMaterial)) {
      throw new Error('Unexpected portrait material')
    }
    surface.material = material(source)
    surface.frustumCulled = false
    if (['Nail', 'Crease', 'Thread', 'Glaze'].includes(source.name)) {
      source.dispose()
      continue
    }
    const outline = surface.clone(false)
    outline.material = material(source, true)
    // Only the painted surface, never its expanded ink outline, casts shadows.
    outline.layers.set(1)
    outline.renderOrder = 1
    surface.parent!.add(outline)
    source.dispose()
  }

  function pose(seconds: number, pointer: Pointer, turn: number, scale: number) {
    const t = seconds
    const breath = Math.sin(t * 1.66)
    const wind = Math.sin(t * 2.18)
    const glance = Math.sin(t * .94)
    uniforms.phase.value = t
    uniforms.blink.value = blinkFrame(t)
    uniforms.gaze.value.set(2.2 + 3.2 * pointer.x + .36 * glance, -.65 + 2.45 * pointer.y)
    pivot.scale.setScalar(scale)
    pivot.rotation.y = turn
    // The shared torso faces forward in freefall. Turn its shoulders to
    // meet the posed arms, while the face still looks at the reader.
    aim('Chest', .28 * breath, 0, .23 * glance)
    aim('ArmL', -6, 0, -5)
    aim('ArmR', 4, 0, 5)
    aim('Neck', 0, -SHOULDER_TURN, 0)
    aim('Head', 1 + .7 * glance + pointer.y, -15 + .55 * breath + pointer.x, 5 - .63 * glance)
    grip('Chest', .28 * breath, 0, .23 * glance)
    grip('Wrist', -.88 * breath, .85 * glance, 2 * wind)
    aim('Crown', 4 * wind, 0, 4 * Math.sin(t * 3.3))
    aim('Fringe', -.6 * wind, .84 * glance, .6 * wind)
    aim('Nape', 1.4 * wind, .86 * breath, 1.7 * glance)
    aim('LockL', -1.2 * breath, .63 * glance, 1.7 * wind)
    aim('LockR', -.96 * glance, .71 * wind, 1.35 * breath)
    aim('TuftL', .6 * breath, .92 * wind, .77 * wind)
    aim('TuftR', .71 * wind, -.82 * glance, -.72 * breath)
  }

  function cast(renderer: WebGLRenderer) {
    root.overrideMaterial = shadow
    renderer.setRenderTarget(depth)
    renderer.clear()
    renderer.render(root, light)
    renderer.setRenderTarget(null)
    root.overrideMaterial = null
  }

  function dispose() {
    const skeletons = new Set(surfaces.map(mesh => mesh.skeleton))
    for (const rig of skeletons) {
      rig.dispose()
    }
    for (const surface of surfaces) {
      surface.geometry.dispose()
    }
    root.traverse(node => {
      if (node instanceof SkinnedMesh && node.material instanceof ShaderMaterial) {
        node.material.dispose()
      }
    })
    shadow.dispose()
    depth.dispose()
    face.dispose()
    iris.dispose()
    lids.dispose()
  }

  return { root, pose, cast, dispose }
}

import {
  BackSide, Bone, CanvasTexture, DepthTexture, DoubleSide, Euler, Group, LessEqualCompare,
  LinearFilter, Matrix4, MeshDepthMaterial, MeshStandardMaterial, NoColorSpace, OrthographicCamera,
  Quaternion, Scene, ShaderMaterial, SkinnedMesh, Vector2, Vector3, Vector4, WebGLRenderTarget,
  type Object3D, type WebGLRenderer,
} from 'three'
import { followThrough, upperBody, waist } from '../bones'
import { degrees, gesture } from '../choreography'
import { eyePosition, faceSize, irisSpan, paintFace, paintIris, type Expression } from '../paint'
import { medallion, type Shot } from '../shot'
import { smooth } from '../timeline'
import vertexShader from '../shaders/character.vert.glsl?raw'
import fragmentShader from '../shaders/character.frag.glsl?raw'

const shadowSize = 1536
const casterLayer = 1
const middleTipLength = .043
const fineDetails = new Set(['Nail', 'Crease', 'Thread', 'Seam'])

function sheet(size: number) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const brush = canvas.getContext('2d')
  if (!brush) {
    throw new Error('Cannot create the expression texture')
  }
  const texture = new CanvasTexture(canvas)
  texture.flipY = false
  return { texture, brush }
}

function expressionSheet() {
  const face = sheet(faceSize)
  const iris = sheet(512)
  paintIris(iris.brush)
  // Premultiplied edges keep the colour of the lashes at distant mip levels.
  face.texture.premultiplyAlpha = true
  const uniforms = {
    uIris: { value: iris.texture },
    uGaze: { value: new Vector4() },
    uIrisSize: { value: new Vector2() },
    uTime: { value: 0 },
  }
  let previous: Expression | undefined
  function draw(expression: Expression, clock: number) {
    const { left, right, y, shade, width, height } = eyePosition(expression)
    uniforms.uGaze.value.set(left, right, y, shade)
    uniforms.uIrisSize.value.set(irisSpan * width, irisSpan * height)
    uniforms.uTime.value = clock
    const { blink, surprise, smile } = expression
    if (!previous || previous.blink !== blink
      || previous.surprise !== surprise || previous.smile !== smile) {
      paintFace(face.brush, expression, false)
      face.texture.needsUpdate = true
      previous = expression
    }
  }
  return { texture: face.texture, uniforms, draw }
}

function lighting(pivot: Scene, view: Vector2, guide: Vector2) {
  const light = new OrthographicCamera(-1, 1, 1, -1, .1, 2.3)
  light.layers.set(casterLayer)
  const depthTexture = new DepthTexture(shadowSize, shadowSize)
  depthTexture.compareFunction = LessEqualCompare
  depthTexture.minFilter = depthTexture.magFilter = LinearFilter
  const depth = new WebGLRenderTarget(shadowSize, shadowSize, { depthTexture })
  const shadow = new MeshDepthMaterial({ side: DoubleSide, colorWrite: false })
  const lights = {
    uLight: { value: new Vector3() }, uEdge: { value: new Vector3() },
    uNight: { value: 0 }, uView: { value: view }, uGuide: { value: guide }, uGlow: { value: 0 },
    uUpdraft: { value: 0 },
    uLightMatrix: { value: new Matrix4() }, uDepth: { value: depth.depthTexture },
  }

  // Follow the hips through every roll. The main camera stays axis-aligned,
  // so the same world-space light drives both the depth pass and the cels.
  function cast(renderer: WebGLRenderer) {
    light.position.copy(pivot.position).addScaledVector(lights.uLight.value, 1.2)
    light.lookAt(pivot.position)
    light.updateMatrixWorld()
    lights.uLightMatrix.value.multiplyMatrices(light.projectionMatrix, light.matrixWorldInverse)
    renderer.setRenderTarget(depth)
    renderer.clear()
    pivot.overrideMaterial = shadow
    try {
      renderer.render(pivot, light)
    } finally {
      pivot.overrideMaterial = null
    }
  }
  return { lights, cast }
}

function tailoring(pivot: Scene, view: Vector2, guide: Vector2) {
  const face = expressionSheet()
  const { lights, cast } = lighting(pivot, view, guide)

  function outline(kind: string, width: number) {
    return new ShaderMaterial({
      name: kind + ' outline',
      defines: { OUTLINE: 1, [kind]: 1 },
      uniforms: { uView: lights.uView, uPen: { value: width } },
      side: BackSide,
      vertexShader, fragmentShader,
    })
  }
  const hairInk = outline('HAIR', .86)
  const faceInk = outline('SKIN', 1)
  const fingerInk = outline('FINGER', .58)
  const clothInk = outline('CLOTH', 1)

  function costume(source: MeshStandardMaterial) {
    const name = source.name
    const hairColor: unknown = source.userData.hairColor
    const defines: Record<string, number> = { [name.toUpperCase()]: 1 }
    const color = source.color.clone()
    let pen = clothInk
    if (typeof hairColor === 'string') {
      color.set(hairColor)
      defines.HAIR = 1
      pen = hairInk
    } else if (name === 'Face' || name === 'Skin') {
      pen = faceInk
    } else if (name === 'Finger') {
      pen = fingerInk
    }
    const map = name === 'Face' ? face.texture : source.map
    if (map) {
      map.colorSpace = NoColorSpace
    }
    const surface = new ShaderMaterial({
      name, defines,
      uniforms: {
        ...lights,
        ...(name === 'Face' ? face.uniforms : {}),
        uColor: { value: color.convertLinearToSRGB() },
        uPrint: { value: map },
      },
      side: DoubleSide,
      vertexShader, fragmentShader,
    })
    return { surface, pen }
  }

  const surfaces: SkinnedMesh[] = []
  pivot.traverse(node => {
    if (node instanceof SkinnedMesh) {
      surfaces.push(node)
    }
  })
  for (const mesh of surfaces) {
    const source = mesh.material
    if (!(source instanceof MeshStandardMaterial)) {
      throw new Error('Unexpected costume material')
    }
    const { surface, pen } = costume(source)
    mesh.material = surface
    mesh.frustumCulled = false
    if (!fineDetails.has(source.name)) {
      const ink = mesh.clone(false)
      ink.material = pen
      ink.renderOrder = 1
      mesh.parent!.add(ink)
      // Ink and tiny surface accents must not cast their own silhouettes.
      mesh.layers.enable(casterLayer)
    }
    source.dispose()
  }

  return { lights, face, cast }
}

function rig(model: Object3D) {
  const bones = new Map<string, { joint: Bone; parentInverse: Quaternion; rest: Quaternion }>()
  model.updateMatrixWorld(true)
  model.traverse(joint => {
    if (joint instanceof Bone) {
      const parentInverse = joint.parent!.getWorldQuaternion(new Quaternion()).invert()
      bones.set(joint.name, { joint, parentInverse, rest: joint.getWorldQuaternion(new Quaternion()) })
    }
  })
  const euler = new Euler(0, 0, 0, 'ZXY')
  const q = new Quaternion()
  function bone(name: string) {
    const data = bones.get(name)
    if (!data) {
      throw new Error(`Rig is missing ${name}`)
    }
    return data
  }
  function rotate(name: string, x: number, y: number, z: number) {
    const { joint, rest, parentInverse } = bone(name)
    q.setFromEuler(euler.set(x * degrees, y * degrees, z * degrees))
    joint.quaternion.copy(parentInverse).multiply(q).multiply(rest)
  }
  return { bone, rotate }
}

export function createPerformer(model: Group, view: Vector2, guide: Vector2) {
  const { bone, rotate } = rig(model)
  const pivot = new Scene()
  pivot.add(model)
  const { lights, face, cast } = tailoring(pivot, view, guide)
  model.position.y = -waist
  const hand = bone('HandR')
  const wristSpace = hand.rest.clone().invert()
  const palmOffset = new Vector3(.014, -.086, .009).applyQuaternion(wristSpace)
  const palm = new Vector3()
  const fingertips = [bone('Tip1R').joint, bone('Tip1L').joint]

  function upper(s: Shot, g: ReturnType<typeof gesture>, tracing = false) {
    pivot.position.set(s.worldX, s.worldY, -medallion)
    pivot.rotation.set(g.root[0] * degrees, g.root[1] * degrees, g.root[2] * degrees, 'ZXY')
    upperBody(s, g, rotate, tracing)
  }

  function trace(s: Shot, points: Vector3[]) {
    upper(s, gesture(s), true)
    for (let i = 0; i < fingertips.length; i++) {
      const joint = fingertips[i]
      joint.updateWorldMatrix(true, false)
      points[i].set(0, middleTipLength, 0).applyMatrix4(joint.matrixWorld)
    }
  }

  function pose(s: Shot) {
    const { ground, t, rush } = s
    const g = gesture(s)
    const { wave } = g
    upper(s, g)
    followThrough(s, g, rotate)
    face.draw(g.face, s.clock)
    const warm = smooth(13.35, 16.9, t) + .09 * wave
    lights.uLight.value.set(-.6 + .87 * Math.sin(t * 1.29) * rush, .65, .85).normalize()
    lights.uEdge.value.set(1, .73 - .12 * warm, .45 + .47 * warm)
    lights.uNight.value = 1 - ground
    lights.uUpdraft.value = s.updraft
    lights.uGlow.value = 1 - .95 * rush
    pivot.updateMatrixWorld(true)
    return palm.copy(palmOffset).applyMatrix4(hand.joint.matrixWorld)
  }
  return { pivot, pose, trace, cast }
}

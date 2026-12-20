import {
  BackSide, CanvasTexture, DepthTexture, DoubleSide, Group, LessEqualCompare,
  LinearFilter, Matrix4, MeshDepthMaterial, MeshStandardMaterial, NoColorSpace, OrthographicCamera,
  Scene, ShaderMaterial, SkinnedMesh, Vector2, Vector3, Vector4, WebGLRenderTarget,
  type WebGLRenderer,
} from 'three'
import type { Ambience } from '../motion'
import { smooth, type Shot } from '../timeline'
import { eyePosition, faceSize, irisSpan, paintFace, paintIris, type Expression } from './paint'
import { createRig } from './rig'
import vertexShader from './character.vert.glsl?raw'
import fragmentShader from './character.frag.glsl?raw'

const shadowSize = 1024
const casterLayer = 1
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
      paintFace(face.brush, expression)
      face.texture.needsUpdate = true
      previous = expression
    }
  }
  return { texture: face.texture, uniforms, draw }
}

export function createLighting(view: Vector2, guide: Vector2) {
  const light = new OrthographicCamera(-1, 1, 1, -1, .1, 3.4)
  light.layers.set(casterLayer)
  const depthTexture = new DepthTexture(shadowSize, shadowSize)
  depthTexture.compareFunction = LessEqualCompare
  depthTexture.minFilter = depthTexture.magFilter = LinearFilter
  const depth = new WebGLRenderTarget(shadowSize, shadowSize, { depthTexture })
  const shadow = new MeshDepthMaterial({ side: DoubleSide, colorWrite: false })
  const lights = {
    uLight: { value: new Vector3() }, uEdge: { value: new Vector3() },
    uNight: { value: 0 }, uView: { value: view }, uGuide: { value: guide }, uGlow: { value: 0 },
    uLightMatrix: { value: new Matrix4() }, uDepth: { value: depth.depthTexture },
  }

  // Both passes use world-aligned lighting.
  function cast(renderer: WebGLRenderer, pivot: Scene) {
    light.position.set(0, 1.17, 0).addScaledVector(lights.uLight.value, 1.6)
    light.lookAt(0, 1.17, 0)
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
  const projection = { uLightMatrix: lights.uLightMatrix, uDepth: lights.uDepth }
  return { lights, cast, projection }
}

type Lights = ReturnType<typeof createLighting>['lights']

// Leave clearance above the elbow. Apply the same deformation to the cloth,
// the facing and the gold trim so the seams stay closed through the bend.
function shortenSleeve(mesh: SkinnedMesh) {
  const { position, skinIndex, skinWeight } = mesh.geometry.attributes
  const arms = mesh.skeleton.bones.map(bone => bone.name === 'ArmL' || bone.name === 'ArmR')
  for (let i = 0; i < position.count; i++) {
    let weight = 0
    for (let j = 0; j < skinIndex.itemSize; j++) {
      if (arms[skinIndex.getComponent(i, j)]) {
        weight += skinWeight.getComponent(i, j)
      }
    }
    if (weight > 0) {
      const x = position.getX(i)
      const y = position.getY(i)
      const shift = .018 * weight * (1 - smooth(1.13, 1.21, y))
      position.setXY(i, x - Math.sign(x) * shift * .15, y + shift)
    }
  }
}

function tailoring(pivot: Scene, lights: Lights) {
  const face = expressionSheet()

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
    if (['Ink', 'Lapel', 'Gold'].includes(source.name)) {
      shortenSleeve(mesh)
    }
    const { surface, pen } = costume(source)
    mesh.material = surface
    mesh.frustumCulled = false
    // Only the draw-order sort needs a centre. Reuse the glTF bounds so
    // revealing the actor doesn't skin every vertex again on the CPU.
    if (mesh.geometry.boundingSphere) {
      mesh.boundingSphere = mesh.geometry.boundingSphere.clone()
    }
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

  return face
}

export function createPerformer(model: Group, lights: Lights) {
  const pivot = new Scene()
  pivot.add(model)
  const poseRig = createRig(model)
  const face = tailoring(pivot, lights)

  function pose(s: Shot, book: Group, motion: Ambience) {
    const { seconds, glance, blink, pulse } = motion
    const { narrow, t } = s
    const { anchor, source, look } = poseRig(s, book, motion)
    face.draw({
      lookX: -.43 + .95 * look - .64 * s.magic + .52 * glance * s.magic,
      lookY: .69 - .8 * look - .27 * narrow * s.magic - .24 * glance * s.magic,
      blink,
      surprise: look * (1 - s.magic) * .3, smile: .33 + .67 * look,
    }, t * 9 + seconds)
    lights.uLight.value.set(-.46, .63, .89).normalize()
    lights.uEdge.value.set(1, .71, .45)
    lights.uGlow.value = s.magic * (.83 + .17 * pulse)
    lights.uNight.value = .46
    pivot.updateMatrixWorld(true)
    return { anchor, source }
  }
  return { pivot, pose }
}

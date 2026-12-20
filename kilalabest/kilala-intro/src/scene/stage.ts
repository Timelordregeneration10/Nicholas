import {
  AlwaysStencilFunc, DoubleSide, EqualStencilFunc, Mesh, MeshBasicMaterial, PerspectiveCamera,
  PlaneGeometry, ReplaceStencilOp, ShaderMaterial, ShapeGeometry, Vector2, WebGLRenderer,
  type IUniform,
} from 'three'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
import { framing, isStacked, mix, portraitPose, type Opening, type Pointer, type Transition } from '../motion'
import screenVertex from '../shaders/screen.vert?raw'
import roomFragment from '../shaders/room.frag?raw'
import finishFragment from '../shaders/finish.frag?raw'
import type { Artwork } from './assets'
import { ART_FOV, FACE_DEPTH, PANEL_HEIGHT, PANEL_WIDTH, fullWidth } from './dimensions'
import type { createPrinting } from './printing'
import { createPortrait } from './portrait'

const MASK_FOV = 32
const PORTRAIT_DEPTH = 4
const MAX_DPR = 1.75

function panel(art: Artwork, name: string) {
  const path = art.panels.paths.find(entry => entry.userData?.node.id === name)
  if (!path) {
    throw new Error('Missing cutout for ' + name)
  }
  const shape = new ShapeGeometry(SVGLoader.createShapes(path))
  shape.translate(-PANEL_WIDTH / 2, -PANEL_HEIGHT / 2, 0)
  const stencil = new MeshBasicMaterial({
    colorWrite: false,
    depthWrite: false,
    depthTest: false,
    side: DoubleSide,
    stencilWrite: true,
    stencilRef: 1,
    stencilFunc: AlwaysStencilFunc,
    stencilZPass: ReplaceStencilOp,
  })
  return new Mesh(shape, stencil)
}

function layer(fragmentShader: string, uniforms: Record<string, IUniform>, transparent = false) {
  const mesh = new Mesh(new PlaneGeometry(), new ShaderMaterial({
    vertexShader: screenVertex,
    fragmentShader,
    uniforms,
    depthTest: false,
    depthWrite: false,
    stencilWrite: true,
    stencilRef: 1,
    stencilFunc: EqualStencilFunc,
    transparent,
  }))
  mesh.frustumCulled = false
  return mesh
}

export function sizeRenderer(renderer: WebGLRenderer, width: number, height: number) {
  const maxPixels = 4_000_000
  renderer.setPixelRatio(Math.min(devicePixelRatio, MAX_DPR, Math.sqrt(maxPixels / (width * height))))
  renderer.setSize(width, height, false)
}

export function createStage(renderer: WebGLRenderer, art: Artwork, print: ReturnType<typeof createPrinting>) {
  const masks = new PerspectiveCamera(MASK_FOV, 1, 0.01, 100)
  const camera = new PerspectiveCamera(ART_FOV, 1, 0.04, 100)
  camera.layers.enable(1)
  const view = new Vector2()
  const portrait = createPortrait(art.portrait, art.prop, view)
  const windowMask = panel(art, 'portrait')
  const lighting = {
    viewport: { value: print.viewport },
    center: { value: new Vector2() },
    span: { value: 1 },
    pointer: { value: new Vector2() },
    pull: { value: 0 },
    turn: { value: 0 },
    time: { value: 0 },
    intensity: { value: 0 },
    stacked: { value: false },
  }
  const room = layer(roomFragment, { ...lighting, artwork: { value: art.room } })
  const finish = layer(finishFragment, lighting, true)

  let width = 1
  let height = 1
  let cardX = 0
  let cardY = 0
  let apertureY = 0
  let startWidth = 1
  let endWidth = 1
  let units = 1

  function setSize(w: number, h: number) {
    width = w
    height = h
    sizeRenderer(renderer, w, h)
    renderer.getDrawingBufferSize(view)
    print.viewport.set(width, height)
    lighting.stacked.value = isStacked(width, height)
    masks.aspect = camera.aspect = width / height
    masks.updateProjectionMatrix()
    camera.updateProjectionMatrix()
  }

  function resize(w: number, h: number, card: DOMRect) {
    setSize(w, h)
    // At a depth of z each screen pixel spans z * units in projected space.
    units = 2 / (height * masks.projectionMatrix.elements[5])
    cardX = card.x + card.width / 2 - w / 2
    cardY = card.y + card.height / 2 - h / 2
    apertureY = card.y + card.width / 2 - h / 2
    endWidth = card.width
    startWidth = fullWidth(w, h)
  }

  function draw(intro: Opening, scene: Transition, pointer: Pointer, seconds = 0) {
    const pose = portraitPose(intro, scene, pointer)
    const printing = intro.erase < 1
    renderer.clear()
    if (printing) {
      print.background(renderer, intro)
    }
    // A nearly edge-on polygon would leave a one-pixel seam across the type.
    if (intro.turn * width < 2) {
      return
    }
    const dx = cardX * scene.dock
    const dy = cardY * scene.dock
    const aperture = mix(startWidth, endWidth, scene.pull)
    const scale = aperture * units * PORTRAIT_DEPTH * pose.modelScale / PANEL_WIDTH
    windowMask.scale.set(scale, -scale, scale)
    windowMask.position.set(
      dx * units * PORTRAIT_DEPTH,
      -apertureY * scene.dock * units * PORTRAIT_DEPTH,
      -PORTRAIT_DEPTH,
    )
    windowMask.rotation.set(0, pose.maskAngle, 0)
    windowMask.rotateX(pose.maskPitch)
    windowMask.rotateY(pose.maskYaw)
    renderer.render(windowMask, masks)

    lighting.center.value.set(.5 + dx / width, .5 - dy / height)
    lighting.span.value = Math.min(Math.max(height, width * .72) * 1.13, aperture * 1.18)
    lighting.pull.value = scene.pull
    lighting.turn.value = pose.modelAngle
    lighting.pointer.value.set(pointer.x, pointer.y)
    lighting.intensity.value = pose.glow
    lighting.time.value = seconds
    const shot = framing(width, height, aperture, endWidth, scene.pull, pointer)
    drawPortrait(shot, pose, pointer, seconds, dx, dy)
    if (printing) {
      print.foreground(renderer)
    }
  }

  type CameraPose = Pick<ReturnType<typeof portraitPose>, 'pitch' | 'yaw' | 'modelAngle' | 'modelScale'>

  function drawPortrait(shot: ReturnType<typeof framing>, pose: CameraPose,
    pointer: Pointer, seconds: number, dx: number, dy: number) {
    renderer.render(room, masks)
    // Keep the orbit and the card independent. The orbit moves around the
    // actual head while the off-axis projection steers it into the clipping path.
    const distance = shot.span * camera.projectionMatrix.elements[5] * .5 + FACE_DEPTH
    camera.rotation.set(-pose.pitch, -pose.yaw, 0, 'YXZ')
    camera.position.set(0, 0, distance).applyQuaternion(camera.quaternion)
    camera.position.x += shot.x
    camera.position.y += shot.y
    camera.projectionMatrix.elements[8] = -2 * dx / width
    camera.projectionMatrix.elements[9] = 2 * dy / height
    portrait.pose(seconds, pointer, pose.modelAngle, pose.modelScale)
    portrait.cast(renderer)
    renderer.render(portrait.root, camera)
    renderer.render(finish, camera)
  }

  // The artbook borrows the same canvas, rig and textures while the opening
  // clock is paused. Clear the full frame into the portrait's stencil layer.
  function study(w: number, h: number, degrees: number, seconds: number) {
    if (w !== width || h !== height) {
      setSize(w, h)
    }
    renderer.state.buffers.stencil.setClear(1)
    renderer.clear()
    renderer.state.buffers.stencil.setClear(0)
    const yaw = degrees * Math.PI / 180
    const pointer = { x: yaw * 1.4, y: 0 }
    lighting.center.value.set(.5, .5)
    lighting.span.value = Math.max(h * 1.1, w * .72)
    lighting.pull.value = 1
    lighting.turn.value = 0
    lighting.pointer.value.set(pointer.x, 0)
    lighting.intensity.value = 0
    lighting.time.value = seconds
    const shot = { x: -.008 + .08 * Math.sin(yaw), y: -.116, span: .756 }
    drawPortrait(shot, { pitch: 0, yaw, modelAngle: 0, modelScale: 1 }, pointer, seconds, 0, 0)
  }

  function dispose() {
    portrait.dispose()
    print.dispose()
    for (const mesh of [windowMask, room, finish]) {
      mesh.geometry.dispose()
      mesh.material.dispose()
    }
    art.room.dispose()
    renderer.dispose()
  }

  function compile() {
    return renderer.compileAsync(portrait.root, camera)
  }

  return { resize, draw, study, compile, dispose, animated: true }
}

import { type Group, SkinnedMesh } from 'three'
import upper from '../kilala-fall/src/art/kilala.glb?upper'
import rest from '../kilala-fall/src/art/kilala.glb?rest'
import { loadModel } from './model'

export function loadUpper(progress?: (event: ProgressEvent) => void) {
  return loadModel(upper, progress)
}

function surfaces(model: Group) {
  const parts: SkinnedMesh[] = []
  model.traverse(node => {
    if (node instanceof SkinnedMesh) {
      parts.push(node)
    }
  })
  return parts
}

// Both parts are exported from the same file with identical joint indices.
// Each scene gets a fresh skeleton. Only the compressed downloads are shared.
export async function loadActor() {
  const [body, limbs] = await Promise.all([loadUpper(), loadModel(rest)])
  const [torso] = surfaces(body.scene)
  const pieces = surfaces(limbs.scene)
  if (!torso?.parent || !pieces.length) {
    throw new Error('绮罗罗的模型缺少身体或四肢')
  }
  for (const mesh of pieces) {
    mesh.bind(torso.skeleton, torso.bindMatrix)
    torso.parent.add(mesh)
  }
  return body.scene
}

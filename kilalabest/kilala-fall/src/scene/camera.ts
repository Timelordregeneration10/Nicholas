import { PerspectiveCamera } from 'three'
import { medallion, type Shot } from '../shot'

export function frameCamera(camera: PerspectiveCamera, s: Shot) {
  camera.aspect = s.aspect
  camera.fov = 2 * Math.atan(.5 / s.focal) * 180 / Math.PI
  camera.position.set(s.shift, s.eye, s.distance - medallion)
  camera.updateProjectionMatrix()
  camera.projectionMatrix.elements[8] = -2 * s.axisX / s.aspect
  camera.projectionMatrix.elements[9] = -2 * s.axisY
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
  camera.updateMatrixWorld()
}

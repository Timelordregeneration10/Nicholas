import { Vector3, type PerspectiveCamera } from 'three'
import type { Crystal } from '../../../story/props'
import type { Shot } from '../shot'
import { mix, smooth, windowed } from '../timeline'

const height = .205

export function vessel(flask: Crystal) {
  const { group, model, halo } = flask
  const target = new Vector3()
  halo.position.set(0, .086, .073)
  halo.scale.setScalar(.51)
  function update(s: Shot, camera: PerspectiveCamera, palm: Vector3) {
    const { t, clock, follow } = s
    const appear = smooth(17.25, 18.37, t)
    group.visible = appear > 0 && follow < .89
    if (!group.visible) {
      return
    }
    const catchUp = smooth(19.81, 21.64, t)
    const drift = smooth(17.4, 20.46, t)
    const arc = Math.sin(drift * Math.PI)
    const x = mix(.29, .31, drift) - .064 * arc
    const y = mix(.78, .45, drift) - .32 * arc
    const apparent = mix(.088, .215, arc) * mix(.75, 1, s.wide)
    const distance = s.focal * height / apparent
    group.position.set(
      camera.position.x + ((x - .5) * s.aspect - s.axisX) * distance / s.focal,
      camera.position.y + (.5 - y - s.axisY) * distance / s.focal - height * .5,
      camera.position.z - distance,
    )
    const settle = windowed(t, 20.8, 21.53, 21.6, 22.4)
    target.copy(palm)
    target.y += .011 + .014 * (1 - settle) + .005 * Math.sin(clock * 3.)
    target.z += .017
    group.position.lerp(target, catchUp)
    group.scale.setScalar(appear)
    model.rotation.set(
      (.78 - 1.1 * drift) * (1 - catchUp),
      (t - 21.64) * mix(2.1, .25, catchUp) - 2.6 * follow,
      (.9 - drift * 1.3) * (1 - catchUp) + .065 * Math.sin(3.1 * clock),
    )
    flask.clock.value = clock
    flask.light.value = .37 + .38 * (1 - catchUp) + 1.15 * settle
  }
  return { group, update }
}

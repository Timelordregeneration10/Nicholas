import { compose } from '@garden/story'
import { medallion, type Shot } from './shot'
import { mix, smooth, track } from './timeline'

// The actor stands just before the garden origin. In the last shot we
// pass her left shoulder and continue down the same path in first person.
export const threshold = medallion + .48
const rail = track([0, 0], [.32, .081], [.55, .27], [.75, .63], [.93, .977], [1, 1])
const dolly = track([0, 0], [.29, .026], [.58, .35], [.7, .46], [.8, .31], [.91, .09], [1, 0])

export function crossThreshold(s: Shot, follow: number, time: number, reduced: boolean) {
  s.follow = follow
  if (follow === 0) {
    return
  }
  const path = compose({
    progress: 0, speed: 0, panX: s.panX, panY: s.panY, time, reduced,
  }, s.aspect).path
  const lift = smooth(0, .82, follow)
  const aim = smooth(.37, 1, follow)
  s.shift = mix(s.shift, path.shift, smooth(.12, .59, follow)) - dolly(follow)
  s.eye = mix(s.eye, path.eye, lift) + .096 * Math.sin(lift * Math.PI)
  s.distance = mix(s.distance, medallion - threshold - path.distance, rail(follow))
  s.focal = mix(s.focal, path.focal, smooth(.21, 1, follow))
  s.axisX = mix(s.axisX, path.yaw, aim)
  s.axisY = mix(s.axisY, .5 - path.horizon, aim)
}

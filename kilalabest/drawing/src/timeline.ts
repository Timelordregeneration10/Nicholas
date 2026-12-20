export const mix = (a: number, b: number, t: number) => a + (b - a) * t

export function smooth(a: number, b: number, value: number) {
  const t = Math.max(0, Math.min(1, (value - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

export const turns = [[.27, .365], [.386, .481], [.502, .597]] as const

export const closingStart = .625
export const actorStart = .679
const gestureStart = .817
const closed = .931

export function timeline(t: number, aspect: number) {
  const narrow = aspect < .88 ? 1 : 0
  const pull = smooth(.096, .25, t)
  const close = .7 * smooth(closingStart, gestureStart, t) + .3 * smooth(.65, closed, t)
  const reveal = .9 * smooth(.666, .84, t) + .1 * smooth(.8, closed, t)
  const gesture = smooth(gestureStart, .967, t)
  const magic = smooth(.877, .995, t)
  const wave = Math.sin(17 * t)
  const pages = turns.map(([a, b]) => smooth(a, b, t))
  const lift = pages.reduce((sum, page) => sum + Math.sin(page * Math.PI), 0)
  const openHeight = Math.max(.439, .524 / aspect) + .037 * lift
  const finalHeight = narrow ? Math.max(1.24, .762 / aspect) : Math.max(.935, 1.06 / aspect)
  const startHeight = Math.min(.112, .11 / aspect)
  const height = mix(mix(startHeight, openHeight, pull), finalHeight, reveal)
  return {
    t, pages, narrow, close, reveal, gesture, magic, height, pull,
    white: 1 - smooth(.003, .095, t),
    actor: smooth(actorStart, .736, t),
    lettering: smooth(.914, .989, t),
    spineX: mix(-.14, -.109, reveal),
    spineY: mix(1.12, 1.141, reveal),
    pitch: mix((-.17 + .059 * wave) * pull, -.17, reveal),
    yaw: mix(.148 * Math.sin(14 * t) * pull, .128, reveal),
    roll: mix((.041 * wave - .021) * pull, .363, smooth(.66, .815, t)),
    targetX: mix(mix(.069 + .017 * smooth(.03, .19, t), 0, pull), .10 * close, close),
    targetY: mix(.036, -.009, pull) + .029 * lift,
  }
}

export type Shot = ReturnType<typeof timeline>

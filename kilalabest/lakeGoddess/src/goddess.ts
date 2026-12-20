import {
  BufferGeometry, DoubleSide, Float32BufferAttribute, Group, Mesh,
  PlaneGeometry, ShaderMaterial,
} from 'three'
import { instances, type Art, type Uniforms } from './materials'
import { randomSequence, smooth, type Shot } from './motion'
import bodyVertex from './shaders/body.vert.glsl?raw'
import bodyFragment from './shaders/body.frag.glsl?raw'
import trainVertex from './shaders/mantle.vert.glsl?raw'
import trainFragment from './shaders/mantle.frag.glsl?raw'
import wingVertex from './shaders/wing.vert.glsl?raw'
import wingFragment from './shaders/wing.frag.glsl?raw'
import lightFragment from './shaders/light.frag.glsl?raw'

// Along each rachis: atlas x, upper silhouette, lower silhouette. Following
// the curves lets the vanes bend in space without stretching their tips.
const plumage = [
  [
    [20, 328, 336], [70, 309, 325], [120, 297, 316], [170, 272, 328],
    [220, 260, 342], [270, 244, 348], [320, 243, 357], [370, 243, 359],
    [470, 245, 364], [570, 249, 368], [670, 260, 366], [770, 260, 360],
    [870, 251, 353], [970, 239, 339], [1070, 226, 316], [1170, 206, 285],
    [1270, 178, 242], [1320, 161, 215], [1370, 140, 185], [1420, 114, 149],
    [1470, 82, 106], [1502, 54, 76], [1522, 27, 32],
  ],
  [
    [55, 631, 639], [120, 609, 626], [170, 594, 618], [220, 559, 640],
    [270, 513, 655], [320, 497, 669], [420, 482, 672], [520, 469, 675],
    [620, 474, 675], [720, 485, 684], [820, 487, 675], [920, 492, 672],
    [1020, 492, 654], [1120, 481, 632], [1220, 468, 598], [1320, 452, 550],
    [1370, 439, 515], [1420, 424, 474], [1450, 410, 437], [1475, 391, 395],
  ],
  [
    [123, 912, 919], [170, 888, 907], [220, 871, 893], [270, 833, 903],
    [320, 785, 942], [370, 765, 962], [470, 751, 978], [570, 752, 991],
    [670, 762, 992], [770, 781, 987], [870, 805, 970], [970, 826, 943],
    [1020, 830, 923], [1070, 828, 895], [1120, 818, 861], [1170, 797, 813],
    [1190, 783, 787],
  ],
]

// Quills and tips are anchored in the local plane of the extended wing.
// The coverts use a continuous curved skin above the free flight feathers.
const shafts = [
  [175, 1098, 390, 1252, 2], [220, 1050, 573, 1204, 2],
  [265, 1020, 704, 1105, 2], [280, 959, 823, 1025, 1],
  [349, 936, 967, 860, 1], [420, 868, 1068, 742, 1],
  [466, 808, 1146, 588, 0], [512, 749, 1190, 422, 0],
  [548, 680, 1229, 250, 0], [581, 629, 1210, 48, 0],
]

function wings(skin: number) {
  const positions: number[] = []
  const uvs: number[] = []
  const feathers: number[] = []
  const faces: number[] = []
  const drops: number[] = []
  const emitters: number[] = []

  function connect(index: number, stride: number) {
    const prev = index - stride
    faces.push(prev - 1, index - 1, index, prev - 1, index, prev)
  }

  const random = randomSequence(913)
  const water = randomSequence(114)
  const divisions = 6
  const width = 1190
  const height = 1322
  for (const side of [-1, 1]) {
    for (const [ax, ay, bx, by, kind] of shafts) {
      const plume = plumage[kind]
      const start = plume[0][0]
      const length = plume[plume.length - 1][0] - start
      const seed = random()
      const dx = bx - ax
      const dy = by - ay
      // The droplets use the same tip coordinates and phase as their quill.
      for (let i = 0; i < 8; i++) {
        emitters.push(side, 1, seed, water() - .5)
        drops.push(bx / width, 1 - by / height, water(), water())
      }
      plume.forEach(([x, top, bottom], j) => {
        const breadth = bottom - top + 10
        const t = (x - start) / length
        for (let k = 0; k <= divisions; k++) {
          const v = k / divisions - .5
          const curve = v * breadth / length * 1.14 - Math.sin(Math.PI * t) * .063
          if (k > 0 && j > 0) connect(positions.length / 3, divisions + 1)
          positions.push((ax + dx * t + dy * curve) / width, 1 - (ay + dy * t - dx * curve) / height, -.018)
          uvs.push(x / 1536, 1 - ((top + bottom) / 2 - v * breadth) / 1024)
          feathers.push(side, t, seed, v)
        }
      })
    }
    for (let j = 0; j <= skin; j++) {
      for (let i = 0; i <= skin; i++) {
        if (i > 0 && j > 0) connect(positions.length / 3, skin + 1)
        positions.push(i / skin, j / skin, 0)
        uvs.push(i / skin, j / skin)
        feathers.push(side, 0, 0, 0)
      }
    }
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setAttribute('uv', new Float32BufferAttribute(uvs, 2))
  geometry.setAttribute('feather', new Float32BufferAttribute(feathers, 4))
  geometry.setIndex(faces)
  return { geometry, droplets: instances(1, 1, { drop: drops, feather: emitters }) }
}

export function createGoddess(art: Art, shared: Uniforms) {
  const rig = new Group()
  const pose = {
    uVanish: { value: 0 },
    uStride: { value: 0 }, uTrain: { value: 0 }, uOpen: { value: 0 },
    uLift: { value: 0 }, uReach: { value: 1 }, uBlink: { value: 0 },
  }
  function layer(geometry: BufferGeometry, vertexShader: string, fragmentShader: string, order: number) {
    const material = new ShaderMaterial({
      uniforms: {
        ...shared, ...pose,
        uBody: { value: art.guardian }, uMantle: { value: art.mantle }, uPlume: { value: art.plume },
        uWing: { value: art.wing },
      },
      vertexShader, fragmentShader,
      side: DoubleSide, transparent: true, depthWrite: false,
    })
    material.forceSinglePass = true
    const part = new Mesh(geometry, material)
    part.renderOrder = order
    part.frustumCulled = false
    rig.add(part)
    return part
  }
  const wing = wings(80)
  const full = {
    wing: wing.geometry,
    mantle: new PlaneGeometry(1, 1, 88, 44),
    body: new PlaneGeometry(1, 1, 146, 196),
  }
  let compact: typeof full | undefined
  const flight = layer(full.wing, wingVertex, wingFragment, 2)
  const spray = layer(wing.droplets, wingVertex, lightFragment, 2.5)
  spray.material.defines = { BEADS: 1 }
  const mantle = layer(full.mantle, trainVertex, trainFragment, 3)
  const body = layer(full.body, bodyVertex, bodyFragment, 4)

  function setCompact(enabled: boolean) {
    if (enabled && !compact) {
      compact = {
        wing: wings(32).geometry,
        mantle: new PlaneGeometry(1, 1, 44, 22),
        body: new PlaneGeometry(1, 1, 68, 98),
      }
    }
    const mesh = enabled && compact ? compact : full
    flight.geometry = mesh.wing
    mantle.geometry = mesh.mantle
    body.geometry = mesh.body
  }

  function update(shot: Shot) {
    pose.uVanish.value = shot.vanish
    rig.visible = shot.rise > -.05 && shot.vanish < 1
    spray.visible = shot.frame > 20 && shot.frame < 51
    rig.position.set(0, shot.rise - 1, -shot.distance)
    pose.uStride.value = shot.stride
    pose.uTrain.value = shot.train
    pose.uOpen.value = shot.open
    pose.uLift.value = shot.lift
    pose.uReach.value = shot.reach
    const blink = Math.abs((shot.time + 2) % 5.86 - 3.25)
    const awake = smooth(19, 31, shot.frame)
    pose.uBlink.value = 1 - awake * smooth(.018, .126, blink)
  }
  return { rig, update, setCompact }
}

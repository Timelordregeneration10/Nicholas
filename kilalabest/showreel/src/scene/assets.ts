import { BufferAttribute, BufferGeometry, Mesh, MirroredRepeatWrapping, RepeatWrapping, TextureLoader } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { works } from '../works'
import mooring from '../art/anchor.glb?url'
import jelly from '../art/jellyfish.glb?url'
import cloud from '../art/flora.bin?url'
import matcap from '../art/matcap.jpg'
import glass from '../art/glass-normal.png'
import grain from '../art/grain-normal.webp'
import sand from '../art/sand.webp'
import { skyTexture as space } from '../../../story/sky'
import calendar from '../art/relic.webp'
import tuff from '../art/tuff.webp'
import shore from '../../../lakeGoddess/public/scene/skyline.webp'

async function geometry(url: string) {
  const { scene } = await new GLTFLoader().loadAsync(url)
  const mesh = scene.children[0]
  if (!(mesh instanceof Mesh) || !(mesh.geometry instanceof BufferGeometry)) {
    throw new Error('模型缺少网格')
  }
  return mesh.geometry
}

async function flowers() {
  const response = await fetch(cloud)
  if (!response.ok) {
    throw new Error('无法加载花朵点云')
  }
  const data = await response.arrayBuffer()
  const bytes = new Uint8Array(data)
  const coords = new Int16Array(data)
  // Each point has three signed 16-bit coordinates followed by RGB and phase.
  const stride = 10
  const count = bytes.length / stride
  if (!Number.isInteger(count)) {
    throw new Error('花朵点云数据不完整')
  }
  const position = new Float32Array(count * 3)
  const tint = new Uint8Array(count * 4)
  for (let i = 0; i < count; i++) {
    const offset = i * stride
    for (let j = 0; j < 3; j++) {
      position[i * 3 + j] = coords[offset / 2 + j] / 512
    }
    tint.set(bytes.subarray(offset + 6, offset + stride), i * 4)
  }
  const points = new BufferGeometry()
  points.setAttribute('position', new BufferAttribute(position, 3))
  points.setAttribute('tint', new BufferAttribute(tint, 4, true))
  return points
}

export async function loadAssets() {
  const loader = new TextureLoader()
  const [anchor, bell, flora, covers, maps] = await Promise.all([
    new GLTFLoader().loadAsync(mooring),
    geometry(jelly),
    flowers(),
    Promise.all(works.map(item => loader.loadAsync(item.cover))),
    Promise.all([matcap, glass, grain, sand, calendar, tuff, shore]
      .map(url => loader.loadAsync(url))),
  ])
  const [metal, normal, grit, sediment, relic, rock, skyline] = maps
  for (const texture of [grit, normal]) {
    texture.wrapS = texture.wrapT = RepeatWrapping
  }
  for (const texture of [sediment, rock]) {
    texture.wrapS = texture.wrapT = MirroredRepeatWrapping
  }
  return {
    anchor: anchor.scene, bell, flora, covers, metal, normal, grit, sediment, space, relic, rock, skyline,
  }
}

export type Assets = Awaited<ReturnType<typeof loadAssets>>

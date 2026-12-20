import {
  BufferAttribute, BufferGeometry, ImageLoader, Mesh, MirroredRepeatWrapping, RepeatWrapping, Texture, TextureLoader,
} from 'three'
import { withLocal } from '../../../story/cdn'
import { loadModel } from '../../../story/model'
import { cardOpacity } from '../motion'
import { works } from '../works'
import mooring from '../art/anchor.glb?url'
import jelly from '../art/jellyfish.glb?url'
import cloud from '../art/flora.bin?scene'
import matcap from '../art/matcap.jpg?scene'
import glass from '../art/glass-normal.png?scene'
import grain from '../art/grain-normal.webp?scene'
import sand from '../art/sand.webp?scene'
import { skyTexture as space } from '../../../story/sky'
import calendar from '../art/relic.webp?scene'
import tuff from '../art/tuff.webp?scene'
import shore from '../../../lakeGoddess/public/scene/skyline.webp?scene'

async function geometry(url: string) {
  const { scene } = await loadModel(url)
  const mesh = scene.children[0]
  if (!(mesh instanceof Mesh) || !(mesh.geometry instanceof BufferGeometry)) {
    throw new Error('模型缺少网格')
  }
  return mesh.geometry
}

async function flowers(url: string) {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error('无法加载花朵点云')
  }
  const data = await response.arrayBuffer()
  const bytes = new Uint8Array(data)
  // Each point has three signed 16-bit coordinates followed by RGB and phase.
  const stride = 10
  const count = bytes.length / stride
  if (!count || !Number.isInteger(count)) {
    throw new Error('花朵点云数据不完整')
  }
  const coords = new Int16Array(data)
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

const loader = new TextureLoader()

function loadTexture(url: string) {
  return withLocal(url, source => loader.loadAsync(source))
}

export async function loadAssets(entry: number, report?: (fraction: number) => void) {
  const images = new ImageLoader()
  const covers = works.map(() => new Texture())
  async function cover(index: number) {
    const texture = covers[index]
    texture.image = await withLocal(works[index].cover, source => images.loadAsync(source))
    texture.needsUpdate = true
    return texture
  }
  const indices = works.map((_, i) => i)
  const visible = indices.filter(i => cardOpacity(Math.abs(i - entry)) > 0)
  const surfaces = [matcap, glass, grain, tuff, shore]
  const models = [loadModel(mooring), geometry(jelly), withLocal(cloud, flowers)] as const
  const total = models.length + visible.length + surfaces.length
  let completed = 0
  async function track<T>(request: Promise<T>) {
    const result = await request
    completed++
    report?.(.5 * completed / total)
    return result
  }
  const [anchor, bell, flora, first, maps] = await Promise.all([
    track(models[0]),
    track(models[1]),
    track(models[2]),
    Promise.all(visible.map(index => track(cover(index)))),
    Promise.all(surfaces.map(url => track(loadTexture(url)))),
  ])
  const [metal, normal, grit, rock, skyline] = maps
  for (const texture of [grit, normal]) {
    texture.wrapS = texture.wrapT = RepeatWrapping
  }
  rock.wrapS = rock.wrapT = MirroredRepeatWrapping
  return {
    anchor: anchor.scene, bell, flora, covers, first, metal, normal, grit, rock, skyline,
    remaining: () => Promise.all(indices.filter(i => !visible.includes(i)).map(cover)),
  }
}

export async function loadFloor() {
  const [sediment, relic] = await Promise.all([loadTexture(sand), loadTexture(calendar)])
  sediment.wrapS = sediment.wrapT = MirroredRepeatWrapping
  return { sediment, space, relic }
}

export type Assets = Awaited<ReturnType<typeof loadAssets>>
export type FloorAssets = Assets & Awaited<ReturnType<typeof loadFloor>>

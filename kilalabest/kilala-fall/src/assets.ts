import { MirroredRepeatWrapping, Texture } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { loadCrystal } from '../../story/props'
import bottle from '../../story/art/flask.glb?url'
import model from './art/kilala.glb?url'
import dawn from './art/dawn.webp'
import eye from './art/eye.webp'
import vapor from './art/vapor.webp'
import eden from '@garden/art/eden.webp'
import marble from '@garden/art/marble.webp'
import arcade from '@garden/art/arcade.webp'
import roses from '@garden/art/roses.webp'
import wisteria from '@garden/art/wisteria.webp'
import sylph from '@garden/art/sylph.webp'

const sources = { dawn, eye, vapor, eden, marble, arcade, roses, wisteria, sylph }
export type Paintings = Record<keyof typeof sources, Texture>

export async function loadKilala() {
  const gltf = await new GLTFLoader().loadAsync(model)
  return gltf.scene
}

export async function loadAssets(report: (progress: number) => void) {
  const art = {} as Paintings
  const names = Object.keys(sources) as (keyof Paintings)[]
  let count = 0
  const advance = () => report(++count / (names.length + 1))
  const textures = names.map(async name => {
    const image = new Image()
    image.src = sources[name]
    await image.decode()
    const texture = new Texture(image)
    texture.needsUpdate = true
    art[name] = texture
    advance()
  })
  const [flask, actor] = await Promise.all([loadCrystal(bottle), loadKilala().then(scene => {
    advance()
    return scene
  }), ...textures])
  art.marble.wrapT = MirroredRepeatWrapping
  return { art, actor, flask }
}

export type Assets = Awaited<ReturnType<typeof loadAssets>>

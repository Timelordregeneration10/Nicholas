import { MirroredRepeatWrapping, Texture } from 'three'
import { loadActor } from '../../story/actor'
import { loadCrystal } from '../../story/props'
import bottle from '../../story/art/flask.glb?url'
import dawn from './art/dawn.webp?scene'
import eye from './art/eye.webp?scene'
import vapor from './art/vapor.webp?scene'
import eden from '@garden/art/eden.webp?scene'
import marble from '@garden/art/marble.webp?scene'
import arcade from '@garden/art/arcade.webp?scene'
import roses from '@garden/art/roses.webp?scene'
import wisteria from '@garden/art/wisteria.webp?scene'
import sylph from '@garden/art/sylph.webp?scene'

const sky = { dawn, eye, vapor, sylph }
const approach = { arcade, eden, marble, roses, wisteria }
export type Paintings = Record<keyof typeof sky | keyof typeof approach, Texture>

async function fill(art: Paintings, sources: Partial<Record<keyof Paintings, string>>) {
  await Promise.all(Object.entries(sources).map(async ([name, url]) => {
    const image = new Image()
    image.src = url
    await image.decode()
    const texture = art[name as keyof Paintings]
    texture.image = image
    texture.needsUpdate = true
  }))
}

export async function loadAssets() {
  const art = {} as Paintings
  for (const name of Object.keys({ ...sky, ...approach }) as (keyof Paintings)[]) {
    art[name] = new Texture()
  }
  art.marble.wrapT = MirroredRepeatWrapping
  const [actor] = await Promise.all([loadActor(), fill(art, sky)])
  return { actor, art }
}

// The arches, flask and flower beds first appear well after the clouds.
export async function loadLanding(art: Paintings) {
  const [flask] = await Promise.all([loadCrystal(bottle), fill(art, approach)])
  const textures = (Object.keys(approach) as (keyof typeof approach)[]).map(name => art[name])
  return { flask, textures }
}

export type Assets = Awaited<ReturnType<typeof loadAssets>>

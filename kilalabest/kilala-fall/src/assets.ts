import { MirroredRepeatWrapping, Texture } from 'three'
import { loadActor } from '../../story/actor'
import { decodeImage } from '../../story/prewarm'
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

async function fill(art: Paintings, sources: Partial<Record<keyof Paintings, string>>, loaded: () => void) {
  await Promise.all(Object.entries(sources).map(async ([name, url]) => {
    const image = await decodeImage(url)
    const texture = art[name as keyof Paintings]
    texture.image = image
    texture.needsUpdate = true
    loaded()
  }))
}

export function loadAssets() {
  const art = {} as Paintings
  for (const name of Object.keys({ ...sky, ...approach }) as (keyof Paintings)[]) {
    art[name] = new Texture()
  }
  art.marble.wrapT = MirroredRepeatWrapping
  const count = Object.keys(art).length
  let completed = 0
  let report: ((fraction: number) => void) | undefined
  function loaded() {
    completed++
    report?.(completed / count)
  }
  let landing: ReturnType<typeof loadLanding> | undefined
  const landingAssets = () => landing ??= loadLanding(art, loaded)
  const flight = Promise.all([loadActor(), fill(art, sky, loaded)]).then(([actor]) => ({
    actor, art, landingAssets,
  }))
  async function preload(update: (fraction: number) => void) {
    report = update
    try {
      report(completed / count)
      await Promise.all([flight, landingAssets()])
    } finally {
      report = undefined
    }
  }
  return { flight, preload }
}

// The arches, flask and flower beds first appear well after the clouds.
async function loadLanding(art: Paintings, loaded: () => void) {
  const [flask] = await Promise.all([loadCrystal(bottle), fill(art, approach, loaded)])
  const textures = (Object.keys(approach) as (keyof typeof approach)[]).map(name => art[name])
  return { flask, textures }
}

export type Assets = Awaited<ReturnType<typeof loadAssets>['flight']>

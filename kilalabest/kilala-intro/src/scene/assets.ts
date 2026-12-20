import { NoColorSpace, TextureLoader } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
import portraitUrl from '../art/kirara.glb?url'
import panelPaths from '../art/panels.svg?raw'
import backgroundUrl from '../art/clubroom.webp'
import inkUrl from '../art/pattern.webp'
import logoUrl from '../art/kila.svg'

export async function loadArtwork(report: (value: number) => void) {
  const image = new TextureLoader()
  const panels = new SVGLoader().parse(panelPaths)
  let completed = 0
  async function track<T>(task: Promise<T>, weight: number) {
    const value = await task
    completed += weight
    report(completed)
    return value
  }

  const [portrait, room, pattern, logo] = await Promise.all([
    track(new GLTFLoader().loadAsync(portraitUrl), 0.58),
    track(image.loadAsync(backgroundUrl), 0.18),
    track(image.loadAsync(inkUrl), 0.11),
    track(image.loadAsync(logoUrl), 0.04),
    track(document.fonts.ready, 0.04),
  ])
  for (const map of [room, pattern, logo]) {
    map.colorSpace = NoColorSpace
  }
  return { portrait: portrait.scene, panels, room, pattern, logo }
}

export type Artwork = Awaited<ReturnType<typeof loadArtwork>>

import { NoColorSpace, TextureLoader } from 'three'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
import { withLocal } from '../../../story/cdn'
import { loadModel } from '../../../story/model'
import { loadUpper } from '../../../story/actor'
import propUrl from '../art/kirara.glb?prop'
import panelPaths from '../art/panels.svg?raw'
import backgroundUrl from '../art/clubroom-preview.webp'
import inkUrl from '../art/pattern.webp'
import logoUrl from '../art/kila.svg'

export function loadArtwork(report: (value: number) => void) {
  const image = new TextureLoader()
  let completed = 0
  let model = 0
  function progress(fraction: number) {
    model = fraction * .52
    report(completed + model)
  }
  async function texture(url: string, weight: number) {
    const map = await withLocal(url, source => image.loadAsync(source))
    map.colorSpace = NoColorSpace
    completed += weight
    report(completed + model)
    return map
  }

  // Fetch the two printing plates and both parts of the portrait together.
  const plates = Promise.all([texture(inkUrl, .23), texture(logoUrl, .01)])
  const prop = loadModel(propUrl).then(({ scene }) => {
    completed += .12
    report(completed + model)
    return scene
  })
  const portrait = loadUpper(event => {
    if (event.lengthComputable && event.total > 0) {
      progress(Math.min(1, event.loaded / event.total))
    }
  }).then(({ scene }) => {
    progress(1)
    return scene
  })
  const artwork = Promise.all([portrait, prop, texture(backgroundUrl, .12)])
    .then(([portrait, prop, room]) => {
      const panels = new SVGLoader().parse(panelPaths)
      return { portrait, prop, panels, room }
    })
  return { plates, artwork }
}

export type Artwork = Awaited<ReturnType<typeof loadArtwork>['artwork']>

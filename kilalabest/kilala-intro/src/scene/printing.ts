import {
  EqualStencilFunc, LinearMipmapLinearFilter, Mesh, OrthographicCamera, PlaneGeometry,
  ShaderMaterial, Vector2, WebGLRenderer, WebGLRenderTarget,
} from 'three'
import { SPRITE_LAST, type Opening } from '../motion'
import type { Artwork } from './assets'
import { plateCell } from './dimensions'
import screenVertex from '../shaders/screen.vert?raw'
import letterpressFragment from '../shaders/letterpress.frag?raw'
import inkFragment from '../shaders/ink.frag?raw'

const IMPRINT_SIZE = 512

export function createPrinting(art: Artwork) {
  const camera = new OrthographicCamera()
  const geometry = new PlaneGeometry()
  const viewport = new Vector2()
  const cell = new Vector2()
  const interval = new Vector2()
  const drop = { value: 0 }
  const imprint = new WebGLRenderTarget(IMPRINT_SIZE, IMPRINT_SIZE, {
    depthBuffer: false,
    minFilter: LinearMipmapLinearFilter,
    generateMipmaps: true,
  })

  function makePlate(paper: boolean) {
    const material = new ShaderMaterial({
      vertexShader: screenVertex,
      fragmentShader: letterpressFragment,
      uniforms: {
        sheet: { value: art.pattern },
        letters: { value: art.logo },
        viewport: { value: viewport },
        cell: { value: cell },
        interval: { value: interval },
        drop,
        paper: { value: paper },
      },
      transparent: !paper,
      depthTest: false,
      depthWrite: false,
      stencilWrite: !paper,
      stencilFunc: EqualStencilFunc,
      stencilRef: 1,
    })
    return new Mesh(geometry, material)
  }

  const paper = makePlate(true)
  const white = makePlate(false)
  const black = new Mesh(geometry, new ShaderMaterial({
    vertexShader: screenVertex,
    fragmentShader: inkFragment,
    uniforms: {
      imprint: { value: imprint.texture },
      viewport: { value: viewport },
    },
    transparent: true,
    depthTest: false,
    depthWrite: false,
  }))

  function background(renderer: WebGLRenderer, intro: Opening) {
    const frame = plateCell(Math.min(intro.sprite, SPRITE_LAST))
    cell.set(frame.x, frame.y)
    interval.set(intro.erase, intro.ink)
    drop.value = intro.drop
    renderer.setRenderTarget(imprint)
    renderer.render(paper, camera)
    renderer.setRenderTarget(null)
    renderer.render(black, camera)
  }

  function foreground(renderer: WebGLRenderer) {
    renderer.render(white, camera)
  }

  function dispose() {
    imprint.dispose()
    geometry.dispose()
    paper.material.dispose()
    black.material.dispose()
    white.material.dispose()
    art.logo.dispose()
    art.pattern.dispose()
  }

  return { viewport, background, foreground, dispose }
}

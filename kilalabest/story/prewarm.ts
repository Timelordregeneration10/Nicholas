import type { Texture, WebGLRenderer } from 'three'

export function nextFrame() {
  return new Promise<void>(resolve => requestAnimationFrame(() => resolve()))
}

// The first frame of a dissolve must not also upload an entire gallery.
// Use the lead-in to transfer one painting per frame. Three reuses it when
// the material becomes visible. A direct chapter jump still draws immediately.
export function prewarm(renderer: WebGLRenderer, textures: Texture[], ready?: () => void) {
  let index = 0
  let frame = textures.length ? requestAnimationFrame(next) : 0
  function next() {
    if (renderer.getContext().isContextLost()) {
      return
    }
    renderer.initTexture(textures[index++])
    if (index < textures.length) {
      frame = requestAnimationFrame(next)
    } else if (ready) {
      frame = requestAnimationFrame(ready)
    }
  }
  return () => cancelAnimationFrame(frame)
}

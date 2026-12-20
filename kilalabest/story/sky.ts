import { CanvasTexture, LinearFilter } from 'three'

// Freeze the visible star positions at each crossing. A canvas copy made
// immediately after drawing also works with preserveDrawingBuffer disabled.
export const sky = document.createElement('canvas')
export const skyTexture = new CanvasTexture(sky)
skyTexture.generateMipmaps = false
skyTexture.minFilter = LinearFilter

export function capture(canvas: HTMLCanvasElement) {
  // Immutable GL storage cannot be updated in place when rotating the
  // viewport. Both consumers will bind the resized texture on their next draw.
  if (sky.width !== canvas.width || sky.height !== canvas.height) {
    skyTexture.dispose()
  }
  sky.width = canvas.width
  sky.height = canvas.height
  sky.getContext('2d')!.drawImage(canvas, 0, 0)
  skyTexture.needsUpdate = true
}

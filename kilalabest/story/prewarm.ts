import type { Texture, WebGLRenderer } from 'three'
import { withLocal } from './cdn'

export function nextFrame() {
  return new Promise<void>(resolve => requestAnimationFrame(() => resolve()))
}

// Keep the actual requests for the last two chapters. Decode on approach,
// without allocating their full-size canvases or WebGL contexts at startup.
const images = new Map<string, HTMLImageElement>()

export function prefetchImages(urls: string[], priority: 'high' | 'low') {
  for (const url of urls) {
    if (images.has(url)) {
      continue
    }
    const image = new Image()
    image.crossOrigin = 'anonymous'
    image.fetchPriority = priority
    images.set(url, image)
    image.onerror = () => {
      // A speculative failure must allow a fresh request on entry.
      images.delete(url)
      console.warn('图片预取失败，进入场景时重试', url)
    }
    image.src = url
  }
}

export function decodeImage(url: string) {
  return withLocal(url, decode)
}

async function decode(url: string) {
  let image = images.get(url)
  if (image) {
    images.delete(url)
    image.onerror = null
  } else {
    image = new Image()
    image.crossOrigin = 'anonymous'
    image.src = url
  }
  await image.decode()
  return image
}

// Let the loader keep painting while the GPU finishes the rehearsal.
// Waiting with a zero timeout never blocks the browser's main thread.
export async function waitForGPU(renderer: WebGLRenderer) {
  const gl = renderer.getContext()
  if (!('fenceSync' in gl)) {
    return nextFrame()
  }
  const fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
  if (!fence) {
    throw new Error('无法确认场景预绘状态')
  }
  try {
    gl.flush()
    let status = gl.clientWaitSync(fence, 0, 0)
    while (status === gl.TIMEOUT_EXPIRED && !gl.isContextLost()) {
      await nextFrame()
      status = gl.clientWaitSync(fence, 0, 0)
    }
    if (status === gl.WAIT_FAILED || gl.isContextLost()) {
      throw new Error('场景预绘中断')
    }
  } finally {
    gl.deleteSync(fence)
  }
}

// A later shot may finish loading while a previous one is on screen.
// Surface a failure to the player only when it needs this resource.
export function task<T>(promise: Promise<T>) {
  let result: T | undefined
  let failure: Error | undefined
  promise.then(value => {
    result = value
  }, error => {
    failure = error instanceof Error ? error : new Error(String(error))
  })
  return () => {
    if (failure) {
      throw failure
    }
    return result
  }
}

// Spread each batch across frames, with a completion signal for the loader.
export async function prewarm(renderer: WebGLRenderer, textures: Texture[], cancelled?: () => boolean) {
  for (const texture of textures) {
    if (cancelled?.()) {
      return false
    }
    await nextFrame()
    if (cancelled?.()) {
      return false
    }
    if (renderer.getContext().isContextLost()) {
      throw new Error('贴图上传时 WebGL 上下文已丢失')
    }
    renderer.initTexture(texture)
  }
  return true
}

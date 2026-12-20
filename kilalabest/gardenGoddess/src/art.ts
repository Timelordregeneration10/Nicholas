import { lakeNames as lake } from '@lake/art'
import { withLocal } from '../../story/cdn'
import { task } from '../../story/prewarm'
import { chapters, entry, lakeReveal, waterStart } from './story'

const garden = [
  'eden', 'aether', 'nocturne', 'flora', 'aura', 'asteria',
  'roses', 'jasmine', 'iris', 'marble', 'arcade', 'wisteria', 'sylph',
] as const

// Import only the final paintings. The source drawings and the lake reference
// movie never enter the bundle. Vite fingerprints both gardens' dependencies.
const urls = import.meta.glob<string>(
  ['./art/*.webp', '../../lakeGoddess/public/scene/*.webp'],
  { eager: true, query: '?scene', import: 'default' },
)

export type GardenName = typeof garden[number]
type Name = GardenName | typeof lake[number]
const shared: Name[] = ['eden', 'roses', 'marble', 'arcade', 'wisteria', 'sylph']

export function readImage(image: HTMLImageElement, address: string, signal: AbortSignal) {
  return withLocal(address, url => decode(image, url, signal), signal)
}

async function decode(image: HTMLImageElement, address: string, signal: AbortSignal) {
  signal.throwIfAborted()
  const cancel = () => image.removeAttribute('src')
  signal.addEventListener('abort', cancel)
  try {
    image.crossOrigin = 'anonymous'
    image.src = address
    await image.decode()
    return image
  } finally {
    signal.removeEventListener('abort', cancel)
  }
}

export async function readTexture(address: string, signal: AbortSignal, name: Name) {
  // Use the same image cache as the descent for the six shared paintings.
  if (shared.includes(name) || typeof createImageBitmap !== 'function') {
    return readImage(new Image(), address, signal)
  }
  return withLocal(address, url => readBitmap(url, signal), signal)
}

async function readBitmap(address: string, signal: AbortSignal) {
  const response = await fetch(address, { signal })
  if (!response.ok) {
    throw new Error('无法加载花园贴图 ' + response.status + ' ' + address)
  }
  // WebGL ignores its pixel-store orientation for ImageBitmap. Have the
  // image decoder do the conversion off the animation thread instead.
  const blob = await response.blob()
  try {
    return await createImageBitmap(blob, {
      imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none',
    })
  } catch (error) {
    if (signal.aborted) {
      throw error
    }
    console.warn('浏览器不支持此贴图的位图解码，改用普通图像', error)
    // Reuse the bytes we already have when trying the browser's other decoder.
    const url = URL.createObjectURL(blob)
    try {
      return await decode(new Image(), url, signal)
    } finally {
      URL.revokeObjectURL(url)
    }
  }
}

export function loadArt<T>(
  initial: number, create: () => T,
  read: (target: T, url: string, signal: AbortSignal, name: Name) => Promise<unknown>,
  omit: Name[] = [],
) {
  const controller = new AbortController()
  const { signal } = controller
  function slots<Key extends string>(names: readonly Key[]) {
    return Object.fromEntries(names.map(name => [name, create()])) as Record<Key, T>
  }
  const art = { garden: slots(garden), lake: slots(lake) }
  const pictures = { ...art.garden, ...art.lake }
  const requests: Partial<Record<Name, Promise<void>>> = {}

  async function load(name: Name) {
    if (omit.includes(name)) {
      return
    }
    const directory = name in art.garden ? './art' : '../../lakeGoddess/public/scene'
    const path = `${directory}/${name}.webp`
    const address = urls[path]
    if (!address) {
      throw new Error(`Missing painting: ${path}`)
    }
    await read(pictures[name], address, signal, name)
  }

  // A jump can start a later group immediately, even if the preceding
  // download is still in flight. Only the visible groups can block a frame.
  function batch(names: Name[], next?: () => void) {
    let status: (() => boolean | undefined) | undefined
    function start() {
      if (!status && !signal.aborted) {
        const images = names.map(name => requests[name] ??= load(name))
        status = task(Promise.all(images).then(() => true).finally(next))
      }
    }
    return { start, ready: () => status?.() ?? false }
  }
  const flask = batch(['flask'])
  const shore = batch(['skyline', 'guardian', 'mantle', 'plume', 'wing', 'blooms', 'butterfly'])
  const night = batch(['nocturne', 'iris', 'asteria'], shore.start)
  const clouds = batch(['flora', 'aether', 'jasmine', 'aura'], night.start)
  const entrance = batch(['flask', 'butterfly', ...shared], clouds.start)

  async function preload(report: (fraction: number) => void) {
    for (const group of [entrance, clouds, night, shore, flask]) {
      group.start()
    }
    const images = Object.values(requests)
    let completed = 0
    await Promise.all(images.map(async image => {
      await image
      if (!signal.aborted) {
        report(++completed / images.length)
      }
    }))
  }

  function ready(progress: number) {
    const required = progress < waterStart ? [entrance] : [shore]
    if (progress < waterStart) {
      // Each gate reveals the next landscape through its opening.
      if (progress >= entry.crossing) {
        required.push(clouds)
      }
      if (progress >= chapters[1].at) {
        required.push(night)
      }
      if (progress > lakeReveal) {
        required.push(shore)
      }
    } else if (progress < 1) {
      required.push(flask)
    }
    for (const group of required) {
      group.start()
    }
    const complete = required.every(group => group.ready())
    // Coming back from the lake, prepare the walk after the water is visible.
    if (complete && progress >= waterStart && progress < 1) {
      entrance.start()
    }
    return complete
  }
  ready(initial)
  return { ...art, ready, preload, dispose: () => controller.abort() }
}

import { lakeNames as lake, type Painting, type Pictures } from '@lake/art'

const garden = [
  'eden', 'aether', 'nocturne', 'flora', 'aura', 'asteria',
  'roses', 'jasmine', 'iris', 'marble', 'arcade', 'wisteria', 'sylph',
] as const

// Import only the final paintings. The source drawings and the lake reference
// movie never enter the bundle. Vite fingerprints both gardens' dependencies.
const urls = import.meta.glob<string>(
  ['./art/*.webp', '../../lakeGoddess/public/scene/*.{webp,png}'],
  { eager: true, query: '?url', import: 'default' },
)

export type Garden<T extends Painting = HTMLImageElement> = Record<typeof garden[number], T>
export type Art<T extends Painting = HTMLImageElement> = { garden: Garden<T>; lake: Pictures<T> }

export async function readImage(address: string) {
  const image = new Image()
  image.src = address
  await image.decode()
  return image
}

export async function readTexture(address: string) {
  if (typeof createImageBitmap !== 'function') {
    return readImage(address)
  }
  const response = await fetch(address)
  if (!response.ok) {
    throw new Error('无法加载花园贴图 ' + response.status + ' ' + address)
  }
  // WebGL ignores its pixel-store orientation for ImageBitmap. Have the
  // image decoder do the conversion off the animation thread instead.
  try {
    return await createImageBitmap(await response.blob(), {
      imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none',
    })
  } catch (error) {
    console.warn('浏览器不支持此贴图的位图解码，改用普通图像', error)
    return readImage(address)
  }
}

export async function loadArt<T extends Painting>(read: (address: string) => Promise<T>): Promise<Art<T>> {
  async function load<Key extends string>(directory: string, names: readonly Key[]) {
    const result = {} as Record<Key, T>
    await Promise.all(names.map(async name => {
      const path = `${directory}/${name}.${name === 'flask' ? 'png' : 'webp'}`
      const address = urls[path]
      if (!address) {
        throw new Error(`Missing painting: ${path}`)
      }
      result[name] = await read(address)
    }))
    return result
  }
  const [gardenArt, lakeArt] = await Promise.all([
    load('./art', garden),
    load('../../lakeGoddess/public/scene', lake),
  ])
  return { garden: gardenArt, lake: lakeArt }
}

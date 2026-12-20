import { decodeImage, prefetchImages } from '../../story/prewarm'
import { sky } from '../../story/sky'
import { games } from './games'

const textures = import.meta.glob<string>('./art/*.webp', {
  eager: true,
  query: '?scene',
  import: 'default',
})

export function prefetch() {
  prefetchImages(Object.values(textures), 'high')
}

async function decode(name: string) {
  const source = textures['./art/' + name]
  if (!source) {
    throw new Error('找不到贴图 ' + name)
  }
  return decodeImage(source)
}

export async function loadArt() {
  const [ruins, sea, covers] = await Promise.all([
    decode('cavern.webp'),
    decode('tempest.webp'),
    Promise.all(games.map(game => decode(game.art))),
    document.fonts.load('16px Book', '游戏图鉴'),
    document.fonts.load('16px Ink', '鸣潮'),
  ])
  return { sky, ruins, sea, covers }
}

export type Art = Awaited<ReturnType<typeof loadArt>>

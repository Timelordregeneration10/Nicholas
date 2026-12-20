import catalog from './catalog.json'
import { connectSeries } from './series'
import { isStatus, type Anime, type Status } from './media'

export const ORDINARY_SCORE = 9.5
export const HIGH_SCORE = 9.6
export const PERFECT_SCORE = 10
export const { user, date } = catalog

export const library: Anime[] = catalog.entries.map(item => {
  const status = item.status
  if (!isStatus(status)) {
    throw new Error(`Unknown list status: ${status}`)
  }
  return { ...item, status }
})

export const { direct, series } = connectSeries(library)

export const genres: Record<string, string> = {
  Action: '动作', Adventure: '冒险', Comedy: '喜剧', Drama: '剧情',
  Ecchi: '轻情色', Fantasy: '奇幻', Hentai: '成人', Horror: '恐怖',
  'Mahou Shoujo': '魔法少女', Mecha: '机战', Music: '音乐', Mystery: '悬疑',
  Psychological: '心理', Romance: '恋爱', 'Sci-Fi': '科幻', 'Slice of Life': '日常',
  Sports: '运动', Supernatural: '超自然', Thriller: '惊悚',
}

export const formats: Record<string, string> = {
  TV: 'TV', TV_SHORT: '短篇', MOVIE: '剧场版', SPECIAL: '特别篇', ONA: 'ONA', OVA: 'OVA',
}

export const topics = [
  { name: '奇幻', color: '#ab91ff' },
  { name: '恋爱', color: '#ff8ebc' },
  { name: '动作', color: '#ffb574' },
  { name: '科幻', color: '#64d9ff' },
  { name: '悬疑', color: '#769cff' },
  { name: '日常', color: '#70ebcd' },
] as const
export type Topic = typeof topics[number]

// The map needs one stable colour per star. The full genre list stays searchable.
export function topicFor(item: Anime): Topic {
  const has = (...keys: string[]) => keys.some(key => item.genres.includes(key))
  if (has('Sci-Fi', 'Mecha')) {
    return topics[3]
  }
  if (has('Mystery', 'Horror', 'Thriller', 'Psychological')) {
    return topics[4]
  }
  if (has('Action', 'Sports')) {
    return topics[2]
  }
  if (has('Romance')) {
    return topics[1]
  }
  if (has('Fantasy', 'Adventure', 'Supernatural', 'Mahou Shoujo')) {
    return topics[0]
  }
  return topics[5]
}

export function isHigh(item: Anime) {
  return (item.score ?? 0) >= HIGH_SCORE
}

export function displayScore(score: number | null) {
  return score === null ? '未评分' : score.toFixed(1)
}

export function summary(items: Anime[]) {
  const rated = items.filter(item => item.score !== null)
  const sum = rated.reduce((total, item) => total + (item.score ?? 0), 0)
  return {
    total: items.length,
    high: rated.filter(isHigh).length,
    rated: rated.length,
    average: rated.length ? (sum / rated.length).toFixed(2) : '—',
    completed: items.filter(item => item.status === 'COMPLETED').length,
    repeated: items.filter(item => item.repeat > 0).length,
  }
}

export interface Filters {
  topic?: Topic
  status?: Status
  rating?: 'high' | 'perfect' | 'unrated' | 'ordinary'
  year?: number
  format?: string
  repeated?: boolean
}

export function matches(item: Anime, filter: Filters) {
  if ((filter.topic && filter.topic !== topicFor(item)) ||
      (filter.status && filter.status !== item.status) ||
      (filter.year && filter.year !== item.year) ||
      (filter.format && filter.format !== item.format) ||
      (filter.repeated && !item.repeat)) {
    return false
  }
  switch (filter.rating) {
    case 'high':
      return isHigh(item)
    case 'perfect':
      return item.score === PERFECT_SCORE
    case 'ordinary':
      return item.score !== null && !isHigh(item)
    case 'unrated':
      return item.score === null
    default:
      return true
  }
}

function normalize(text: string) {
  return text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')
}

const index = new Map(library.map(item => {
  const titles = [item.title, item.native, item.english ?? '', item.romaji, ...item.aliases]
  const keywords = [item.studio, item.year, item.id, ...item.genres, ...item.genres.map(key => genres[key])]
  return [item, { titles: titles.map(normalize), keywords: normalize(keywords.join(' ')) }]
}))

export function search(input: string, items = library) {
  const query = normalize(input)
  if (!query) {
    return items
  }
  const score = input.trim().match(/^(\d{1,2}\.\d)分?$/)
  if (score) {
    return items.filter(item => item.score === Number(score[1]))
  }
  const terms = input.trim().split(/\s+/).map(normalize).filter(Boolean)
  const results = []
  for (const item of items) {
    const record = index.get(item)!
    let rank = 0
    if (record.titles.includes(query)) {
      rank = 4
    } else if (record.titles.some(title => title.startsWith(query))) {
      rank = 3
    } else if (record.titles.some(title => title.includes(query))) {
      rank = 2
    } else if (terms.every(term => record.keywords.includes(term) ||
        record.titles.some(title => title.includes(term)))) {
      rank = 1
    }
    if (!rank && query.length > 1) {
      for (const linked of series.get(item)!) {
        if (index.get(linked)!.titles.some(title => title.includes(query))) {
          rank = 0.5
          break
        }
      }
    }
    if (rank) {
      results.push({ item, rank })
    }
  }
  return results.sort((a, b) => b.rank - a.rank || byScore(a.item, b.item)).map(result => result.item)
}

export function byScore(a: Anime, b: Anime) {
  return (b.score ?? 0) - (a.score ?? 0) || (b.community ?? 0) - (a.community ?? 0) || a.id - b.id
}

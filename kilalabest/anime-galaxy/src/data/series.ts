import links from './links.json'
import { relationTypes, type Anime } from './media'

export interface Relation {
  item: Anime
  kind: string
}

export function connectSeries(items: Anime[]) {
  const byId = new Map(items.map(item => [item.id, item]))
  const direct = new Map<Anime, Relation[]>()
  const adjacent = new Map(items.map(item => [item, new Set<Anime>()]))

  for (const [from, kind, to] of links) {
    const source = byId.get(Number(from))
    const destination = byId.get(Number(to))
    if (!source || !destination || !Object.hasOwn(relationTypes, kind)) {
      continue
    }
    const relations = direct.get(source) ?? []
    relations.push({ item: destination, kind: relationTypes[kind] })
    direct.set(source, relations)
    adjacent.get(source)!.add(destination)
    adjacent.get(destination)!.add(source)
  }

  // Share searchable aliases within a connected series, keeping each displayed
  // title and each direct relationship exactly as returned for that entry.
  const series = new Map<Anime, Set<Anime>>()
  for (const item of items) {
    if (series.has(item)) {
      continue
    }
    const component = new Set([item])
    for (const member of component) {
      series.set(member, component)
      for (const other of adjacent.get(member)!) {
        component.add(other)
      }
    }
  }
  return { direct, series }
}

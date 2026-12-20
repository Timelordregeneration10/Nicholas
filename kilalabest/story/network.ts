type Connection = { saveData?: boolean, downlink?: number }
type Transfer = Pick<PerformanceResourceTiming, 'startTime' | 'responseEnd' | 'transferSize' | 'encodedBodySize'>

// Count overlapping requests together. A single slow texture may just have
// shared a fast link with other downloads. Cached responses tell us nothing.
const sampleBytes = 180_000
const compactBelow = 200_000

export function slowLink(entries: Transfer[], connection?: Connection) {
  if (connection?.saveData) {
    return true
  }
  let bytes = 0
  let start = Infinity
  let end = 0
  for (const entry of entries) {
    if (entry.transferSize > 0 && entry.encodedBodySize > 0) {
      bytes += entry.encodedBodySize
      start = Math.min(start, entry.startTime)
      end = Math.max(end, entry.responseEnd)
    }
  }
  if (bytes >= sampleBytes && end > start) {
    return bytes * 1000 < compactBelow * (end - start)
  }
  return !!connection?.downlink && connection.downlink * 125_000 < compactBelow
}

export const connection = (globalThis.navigator as Navigator & { connection?: Connection } | undefined)?.connection
let compact = false

// Decide once after the intro, before importing any later scenes. Shared
// textures must use the same URL on both sides of a transition.
export function measureConnection() {
  const entries = performance.getEntriesByType('resource') as PerformanceResourceTiming[]
  compact = slowLink(entries.filter(entry => entry.name.startsWith(location.origin + '/')), connection)
}

export function compactAssets() {
  return compact
}

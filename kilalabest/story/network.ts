type Connection = { saveData?: boolean, downlink?: number }
type Transfer = Pick<PerformanceResourceTiming, 'startTime' | 'responseEnd' | 'transferSize' | 'encodedBodySize'>

// Count overlapping requests together. A single slow texture may just have
// shared a fast link with other downloads. Cached responses tell us nothing.
const sampleBytes = 180_000
const compactBelow = 200_000
const compactKey = 'kilala.compact'

export function slowLink(entries: Transfer[], connection?: Connection, previouslyCompact = false) {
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
  return previouslyCompact || (!!connection?.downlink && connection.downlink * 125_000 < compactBelow)
}

export const connection = (globalThis.navigator as Navigator & { connection?: Connection } | undefined)?.connection
let compact = false

// Decide before importing any later scenes. If the portrait came from
// cache, reuse this tab's lightweight set until a fresh sample is available.
export function measureConnection() {
  const entries = performance.getEntriesByType('resource') as PerformanceResourceTiming[]
  const local = entries.filter(entry => entry.name.startsWith(location.origin + '/'))
  try {
    compact = slowLink(local, connection, sessionStorage.getItem(compactKey) === '1')
    sessionStorage.setItem(compactKey, compact ? '1' : '0')
  } catch {
    // Storage can be disabled even when the page can use the HTTP cache.
    compact = slowLink(local, connection)
  }
}

export function compactAssets() {
  return compact
}

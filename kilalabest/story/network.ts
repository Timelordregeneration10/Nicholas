import { cdnBase } from './cdn'

type Connection = { saveData?: boolean, downlink?: number }
type Transfer = Pick<PerformanceResourceTiming, 'startTime' | 'responseEnd' | 'transferSize' | 'encodedBodySize'>

const sampleBytes = 180_000
const compactBelow = 200_000
const compactKey = 'kilala.compact'

// Select the source before filtering cached or opaque transfers. Even if
// Timing-Allow-Origin is missing, the speed of the site's JS is unrelated.
export function assetTransfers(entries: (Transfer & { name: string })[], origin: string) {
  const cdn = entries.filter(entry => entry.name.startsWith(cdnBase))
  if (cdn.length) {
    return cdn
  }
  return entries.filter(entry => entry.name.startsWith(origin + '/'))
}

// Count overlapping requests together and exclude the idle gap between
// HTML preloads and model downloads while the site scripts are in flight.
export function slowLink(entries: Transfer[], connection?: Connection, previouslyCompact = false) {
  if (connection?.saveData) {
    return true
  }
  let bytes = 0
  let duration = 0
  let end = 0
  for (const entry of [...entries].sort((a, b) => a.startTime - b.startTime)) {
    if (entry.transferSize > 0 && entry.encodedBodySize > 0) {
      bytes += entry.encodedBodySize
      duration += Math.max(0, entry.responseEnd - Math.max(end, entry.startTime))
      end = Math.max(end, entry.responseEnd)
    }
  }
  if (bytes >= sampleBytes && duration > 0) {
    return bytes * 1000 < compactBelow * duration
  }
  return previouslyCompact || (!!connection?.downlink && connection.downlink * 125_000 < compactBelow)
}

export const connection = (globalThis.navigator as Navigator & { connection?: Connection } | undefined)?.connection
let compact = false

// Decide before importing any later scenes. If the portrait came from
// cache, reuse this tab's lightweight set until a fresh sample is available.
export function measureConnection() {
  const entries = performance.getEntriesByType('resource') as PerformanceResourceTiming[]
  const assets = assetTransfers(entries, location.origin)
  try {
    compact = slowLink(assets, connection, sessionStorage.getItem(compactKey) === '1')
    sessionStorage.setItem(compactKey, compact ? '1' : '0')
  } catch {
    // Storage can be disabled even when the page can use the HTTP cache.
    compact = slowLink(assets, connection)
  }
}

export function compactAssets() {
  return compact
}

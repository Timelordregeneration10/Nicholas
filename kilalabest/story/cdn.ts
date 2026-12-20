export const cdnBase = 'https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/'
export const cdnPrefix = 'kilalabest-'

// Only our own flat, fingerprinted files have a matching copy on Pages.
export function localAsset(url: string) {
  if (url.startsWith(cdnBase + cdnPrefix)) {
    const file = url.slice(cdnBase.length)
    if (/^[\w.-]+$/.test(file)) {
      return (import.meta.env?.BASE_URL ?? './') + 'assets/' + file
    }
  }
}

export function retryMedia(element: HTMLImageElement | HTMLAudioElement) {
  function retry() {
    const local = localAsset(element.src)
    if (local) {
      element.src = local
    }
  }
  element.addEventListener('error', retry)
  // The HTML parser may finish the clubroom request before JS starts.
  if (element instanceof HTMLImageElement && element.complete && !element.naturalWidth) {
    retry()
  }
}

export async function withLocal<T>(url: string, load: (source: string) => Promise<T>, signal?: AbortSignal) {
  try {
    return await load(url)
  } catch (error) {
    const local = localAsset(url)
    if (!local || signal?.aborted) {
      throw error instanceof Error ? error : new Error(String(error))
    }
    console.warn('CDN 资源不可用，重试站点副本', url, error)
    try {
      return await load(local)
    } catch (failure) {
      throw failure instanceof Error ? failure : new Error(String(failure))
    }
  }
}

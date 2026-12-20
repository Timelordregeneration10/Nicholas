import { task } from './prewarm'

function orientation() {
  return innerWidth >= innerHeight ? 'wide' : 'tall'
}

function load(id: number | string, layout: string) {
  const image = new Image()
  image.src = import.meta.env.BASE_URL + 'stills/' + layout + '-' + id + '.jpg'
  return image
}

// The descent can start on a single frame. Reserve the connection for
// the opening shot before decoding the rest of the sequence in parallel.
export async function stills(ids: readonly (number | string)[], progressive = false) {
  let layout = orientation()
  let requested = layout
  let images = ids.slice(0, progressive ? 1 : ids.length).map(id => load(id, layout))
  await Promise.all(images.map(image => image.decode()))
  const pending = ids.slice(images.length).map(id => {
    const image = load(id, layout)
    images.push(image)
    return task(image.decode().then(() => true))
  })

  // Keep the current set on screen until every image in the new
  // orientation has decoded. Rotating back cancels a pending swap.
  function current() {
    const next = orientation()
    if (next !== requested) {
      requested = next
      if (next !== layout) {
        const result = ids.map(id => load(id, next))
        Promise.all(result.map(image => image.decode())).then(() => {
          if (next === requested) {
            images = result
            pending.length = 0
            layout = next
          }
        }).catch(error => console.warn('分镜切换失败，保留当前画面', error))
      }
    }
    return images
  }

  function ready(index: number) {
    current()
    return !pending.length || index === 0 || !!pending[index - 1]?.()
  }

  return { current, ready }
}

function orientation() {
  return innerWidth >= innerHeight ? 'wide' : 'tall'
}

function load(ids: readonly (number | string)[], layout: string) {
  return Promise.all(ids.map(async id => {
    const image = new Image()
    image.src = import.meta.env.BASE_URL + 'stills/' + layout + '-' + id + '.jpg'
    await image.decode()
    return image
  }))
}

// Keep the last complete set on screen until every image in the new
// orientation has decoded. Rotating back cancels a pending swap.
export async function stills(ids: readonly (number | string)[]) {
  let layout = orientation()
  let requested = layout
  let images = await load(ids, layout)
  return () => {
    const next = orientation()
    if (next !== requested) {
      requested = next
      if (next !== layout) {
        load(ids, next).then(result => {
          if (next === requested) {
            images = result
            layout = next
          }
        }).catch(error => console.warn('分镜切换失败，保留当前画面', error))
      }
    }
    return images
  }
}

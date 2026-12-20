import { works } from './works'
import { type Journey } from './motion'
import type { Point } from './math'

const path = '#/work'
const middle = { x: 0.5, y: 0.5 }

export function href(slug: string) {
  return path + '/' + slug
}

function current() {
  const route = location.hash.replace(/\/$/, '')
  return works.findIndex(work => href(work.slug) === route)
}

export function routing(journey: Journey, sync: () => void, project: (i: number, keyboard: boolean) => void) {
  history.scrollRestoration = 'manual'
  function open(index: number, point: Point) {
    if (journey.inProject || journey.sink > 0.12) {
      return
    }
    journey.open(index, point)
    sync()
    const state = { anchor: journey.position, fromGallery: true }
    history.pushState(state, '', href(works[index].slug))
    project(index, document.activeElement?.matches(':focus-visible') === true)
  }

  function close() {
    if (!journey.inProject || journey.closing) {
      return
    }
    journey.close()
    if (history.state?.fromGallery) {
      history.back()
    } else {
      history.replaceState(null, '', path)
    }
  }

  function read(initial: boolean) {
    const index = current()
    if (index >= 0) {
      const saved: unknown = history.state?.anchor
      const anchor = typeof saved === 'number' && Math.abs(saved - index) <= 1.26 ? saved : index
      const switching = journey.inProject && journey.selected !== index
      if (switching) {
        journey.close()
        journey.update(0, true)
      }
      journey.seek(anchor, true)
      const instant = initial || switching
      journey.open(index, middle, instant)
      project(index, false)
    } else {
      journey.close()
    }
    if (index >= 0) {
      sync()
    }
  }
  addEventListener('popstate', () => read(false))
  read(true)
  return { open, close }
}

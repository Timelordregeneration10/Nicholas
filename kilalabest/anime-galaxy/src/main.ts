import { host, root, body } from './page'
import { siteTitle, type Player } from '../../story/layer'
import { byScore, direct, library, user } from './data/library'
import type { Anime } from './data/media'
import { Galaxy } from './sky/galaxy'
import { Finder, Shelf } from './ui/catalog'
import { hideDetails, setupGuide, showDetails } from './ui/detail'
import { get, hydrateIcons, iconButton, notify, poster, pressed } from './ui/dom'
import { FilterPanel, renderSummary } from './ui/filters'
import { Sound } from './ui/sound'

hydrateIcons()
get('username').textContent = user.name
get<HTMLAnchorElement>('profile').href = 'https://anilist.co/user/' + user.name + '/animelist'
renderSummary(library)
setupGuide()

const sound = new Sound()
const shelf = new Shelf(item => inspect(item), updateRandom)
const galaxy = new Galaxy(item => {
  if (item) {
    inspect(item)
  } else {
    dismiss()
  }
})
const filter = new FilterPanel(applyFilters)
const finder = new Finder({
  items: () => visible,
  prepare: () => filter.close(),
  inspect,
  library: query => mode(true, query),
})
const guide = get<HTMLDialogElement>('guide')
const randomButton = get<HTMLButtonElement>('random')
let visible = library
let browsing = false
let immersive = false
let selected: Anime | null = null
let navigation: Anime[] = []
let returnFocus: HTMLElement | null = null

function activeItems() {
  return browsing ? shelf.items : visible
}

function updateRandom() {
  randomButton.disabled = !activeItems().length
}

function syncMode() {
  const showShelf = browsing && selected === null
  body.classList.toggle('browsing', showShelf)
  body.classList.toggle('inspecting', !!selected)
  pressed(get('map-mode'), !browsing)
  pressed(get('grid-mode'), browsing)
  get('no-results').hidden = browsing || !!visible.length
  shelf.show(showShelf)
  galaxy.suspend(showShelf)
  updateRandom()
}

function closeMenus() {
  filter.close()
  finder.close()
}

function immersion(on: boolean, hint = '按 H 或 Esc 恢复界面') {
  if (immersive === on) {
    return
  }
  immersive = on
  body.classList.toggle('immersive', on)
  get('restore-ui').hidden = !on
  if (on) {
    galaxy.canvas.focus({ preventScroll: true })
    notify(hint)
  } else {
    get('notice').hidden = true
  }
}

function mode(grid: boolean, query?: string) {
  immersion(false)
  closeMenus()
  dismiss()
  if (grid && (!browsing || query !== undefined)) {
    shelf.list(visible, query)
  }
  browsing = grid
  syncMode()
}

function applyFilters(items: Anime[]) {
  dismiss()
  visible = items
  renderSummary(visible)
  galaxy.filter(visible)
  if (browsing) {
    shelf.list(visible, shelf.query)
  }
  syncMode()
}

function home() {
  mode(false)
  filter.set({})
  galaxy.reset()
}

function inspect(item: Anime, source?: Anime[]) {
  immersion(false)
  closeMenus()
  if (!selected) {
    returnFocus = root.activeElement instanceof HTMLElement ? root.activeElement : null
    navigation = source ?? (browsing ? shelf.items : [...visible].sort(byScore))
  } else if (source || !navigation.includes(item)) {
    navigation = source ?? [...visible].sort(byScore)
  }
  const opening = !selected
  selected = item
  syncMode()
  const connected = (direct.get(item) ?? []).filter(link => visible.includes(link.item))
  galaxy.select(item, connected)
  showDetails(item, navigation.length > 1, connected, inspect)
  if (opening) {
    get('close-detail').focus({ preventScroll: true })
  }
  document.title = item.title + ' · AniGalaxy'
  history.replaceState(null, '', '#anime/' + item.id)
  sound.chime(item.id)
}

function dismiss() {
  if (selected) {
    selected = null
    hideDetails()
    galaxy.select(null)
    syncMode()
    if (!location.hash.startsWith('#/work/')) {
      document.title = siteTitle
    }
    if (location.hash.startsWith('#anime/')) {
      history.replaceState(null, '', location.href.split('#')[0])
    }
    if (returnFocus?.isConnected && !finder.open && !filter.open) {
      returnFocus.focus({ preventScroll: true })
    }
    returnFocus = null
  }
}

function route() {
  const match = /^#anime\/(\d+)$/.exec(location.hash)
  const item = match && library.find(entry => entry.id === Number(match[1]))
  if (item) {
    if (!visible.includes(item)) {
      filter.set({})
    }
    inspect(item, [...visible].sort(byScore))
  } else {
    dismiss()
  }
}

function step(delta: number) {
  if (selected && navigation.length > 1) {
    const next = (navigation.indexOf(selected) + delta + navigation.length) % navigation.length
    inspect(navigation[next])
  }
}

function randomStar() {
  const items = activeItems()
  if (!items.length) {
    return
  }
  const candidates = items.length > 1 ? items.filter(item => item !== selected) : items
  inspect(candidates[Math.floor(Math.random() * candidates.length)])
}

get('restore-ui').addEventListener('click', () => immersion(false))
get('filter').addEventListener('click', () => {
  finder.close()
  dismiss()
  filter.toggle()
})
get('map-mode').addEventListener('click', () => mode(false))
get('grid-mode').addEventListener('click', () => mode(true))
get('random').addEventListener('click', randomStar)
get('home').addEventListener('click', home)
get('show-all').addEventListener('click', home)
get('close-detail').addEventListener('click', dismiss)
get('previous').addEventListener('click', () => step(-1))
get('next').addEventListener('click', () => step(1))
window.addEventListener('hashchange', route)

// Scrolling the catalogue, a synopsis or a search list should not leave
// the galaxy. Keep native scrolling inside these panels, including on iOS.
function panelGesture(event: Event) {
  const target = event.target
  if (guide.open || (target instanceof Element &&
    target.closest('#library, #detail, #suggestions, #filters'))) {
    event.stopPropagation()
  }
}
root.addEventListener('wheel', panelGesture, { passive: true })
root.addEventListener('touchstart', panelGesture, { passive: true })

root.addEventListener('pointerdown', event => {
  const target = event.target
  if (!(target instanceof Element)) {
    return
  }
  if (target === galaxy.canvas && (filter.open || finder.open)) {
    // A tap outside a menu dismisses it without selecting a star underneath.
    event.stopPropagation()
  }
  if (filter.open && !target.closest('#filter, #filters')) {
    filter.close()
  }
  if (finder.open && !target.closest('.search-wrap')) {
    finder.close()
  }
}, { capture: true })

document.addEventListener('keydown', event => {
  if (host.inert) {
    return
  }
  if (event.metaKey || event.ctrlKey || event.altKey || event.isComposing || guide.open) {
    return
  }
  if (event.key === 'Escape') {
    if (immersive) {
      immersion(false)
    } else if (finder.open || filter.open) {
      closeMenus()
    } else if (selected) {
      dismiss()
    } else if (browsing) {
      mode(false)
    } else {
      galaxy.reset()
    }
    return
  }
  if (event.composedPath()[0] instanceof HTMLInputElement || event.composedPath()[0] instanceof HTMLSelectElement) {
    return
  }
  if (event.key === '/') {
    event.preventDefault()
    immersion(false)
    finder.openSearch()
  } else if (filter.open || finder.open) {
    return
  } else if (selected) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      step(event.key === 'ArrowLeft' ? -1 : 1)
    }
  } else if (!browsing) {
    if (event.key === '+' || event.key === '=') {
      galaxy.zoom(1.32)
    } else if (event.key === '-') {
      galaxy.zoom(1 / 1.32)
    } else if (event.key === '0') {
      galaxy.reset()
    } else if (event.key.toLowerCase() === 'h' && !event.repeat) {
      immersion(!immersive)
    } else if (event.key === '?') {
      guide.showModal()
    }
  }
})

const fullscreen = get('fullscreen')
if (!document.fullscreenEnabled) {
  iconButton('fullscreen', 'EyeOff', '隐藏界面')
  fullscreen.classList.add('immersion-only')
}
fullscreen.addEventListener('click', async () => {
  if (!document.fullscreenEnabled) {
    immersion(true, '点击右上角的眼睛恢复界面')
    return
  }
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen()
    } else {
      await document.documentElement.requestFullscreen()
    }
  } catch {
    if (document.fullscreenElement || selected || browsing) {
      notify('浏览器未能切换全屏模式')
    } else {
      immersion(true, '浏览器限制全屏，已隐藏界面。点击右上角恢复')
    }
  }
})
document.addEventListener('fullscreenchange', () => {
  const full = !!document.fullscreenElement
  if (!full) {
    immersion(false)
  }
  iconButton('fullscreen', full ? 'Minimize' : 'Maximize', full ? '退出全屏' : '全屏')
})

const ready = galaxy.start().then(() => {
  galaxy.capture()
  galaxy.suspend(true)
  route()
})

export async function start(): Promise<Player> {
  await ready
  let active = false
  function freeze() {
    if (active) {
      mode(false)
      galaxy.capture()
      galaxy.suspend(true)
      active = false
    }
  }
  return {
    ready() {
      galaxy.syncSize()
      return true
    },
    draw({ ui }) {
      body.style.setProperty('--ui', String(ui))
      if (ui < .05) {
        // Hold the exact last view through the two crossfades, including
        // user rotation, filtering and zoom in either scroll direction.
        freeze()
      } else if (!active) {
        active = true
        const avatar = get('avatar')
        if (!avatar.firstElementChild) {
          avatar.append(poster(user.avatar, '', true))
        }
        syncMode()
      }
    },
    sound: on => sound.toggle(on),
    sleep: freeze,
  }
}

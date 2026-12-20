import { body } from '../page'
import { byScore, displayScore, formats, search, topicFor } from '../data/library'
import { statuses, type Anime } from '../data/media'
import { countLabel, element, get, icon, poster } from './dom'

function scoreFor(anime: Anime) {
  const score = element('span', 'score')
  if (anime.score !== null) {
    score.append(icon('Star'))
  } else {
    score.classList.add('empty')
  }
  score.append(displayScore(anime.score))
  return score
}

export function cover(anime: Anime, lazy = false) {
  const wrap = element('span', 'cover')
  wrap.style.setProperty('--tone', topicFor(anime).color)
  if (anime.adult) {
    wrap.classList.add('mature')
    wrap.append(element('span', 'age', '18+'))
  } else {
    const image = poster(anime.cover, anime.title + ' 封面')
    if (lazy) {
      image.loading = 'lazy'
    }
    wrap.append(image)
  }
  return wrap
}

export function smallMeta(anime: Anime) {
  const format = anime.format ? formats[anime.format] ?? anime.format : null
  return [anime.year, format, anime.episodes && anime.format !== 'MOVIE' ? anime.episodes + ' 集' : null]
    .filter(Boolean).join(' · ') || '待公布'
}

function sorted(items: Anime[], order: string) {
  const copy = items.slice()
  switch (order) {
    case 'score':
      return copy.sort(byScore)
    case 'new':
      return copy.sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || byScore(a, b))
    case 'early':
      return copy.sort((a, b) => (a.year ?? Infinity) - (b.year ?? Infinity) || byScore(a, b))
    case 'name':
      return copy.sort((a, b) => a.title.localeCompare(b.title, 'zh-CN'))
    default:
      return copy
  }
}

const pageSize = 48

export class Shelf {
  private readonly grid = get('grid')
  private readonly scroller = get('library')
  private readonly order = get<HTMLSelectElement>('order')
  private readonly more = get('more')
  private readonly choose: (item: Anime) => void
  private inputs: Anime[] = []
  private rendered = 0
  private lastScroll = 0
  query = ''
  items: Anime[] = []

  constructor(choose: (item: Anime) => void, private readonly onListChange: () => void) {
    this.choose = choose
    this.order.addEventListener('change', () => this.list(this.inputs, this.query))
    this.more.addEventListener('click', () => this.append())
    get('clear-query').addEventListener('click', () => this.list(this.inputs))
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting) && this.rendered < this.items.length) {
        this.append()
      }
    }, { root: this.scroller, rootMargin: '460px' })
    observer.observe(this.more)
  }

  list(items: Anime[], query = '') {
    this.query = query
    this.inputs = items
    this.items = sorted(search(query, items), this.order.value)
    get('library-total').textContent = countLabel(this.items.length)
    const clear = get('clear-query')
    clear.hidden = !query
    clear.querySelector('span')!.textContent = query
    this.scroller.scrollTop = this.lastScroll = this.rendered = 0
    this.grid.replaceChildren()
    this.append()
    if (!this.items.length) {
      const message = element('p', 'shelf-empty', '没有匹配的番剧，试试其他关键词或筛选条件。')
      this.grid.append(message)
    }
    this.onListChange()
  }

  show(visible: boolean) {
    if (visible) {
      this.scroller.hidden = false
      this.scroller.scrollTop = this.lastScroll
    } else if (!this.scroller.hidden) {
      this.lastScroll = this.scroller.scrollTop
      this.scroller.hidden = true
    }
  }

  private append() {
    const batch = document.createDocumentFragment()
    for (const item of this.items.slice(this.rendered, this.rendered + pageSize)) {
      const card = element('button', 'anime')
      card.title = item.title
      const frame = cover(item, true)
      frame.append(scoreFor(item))
      const description = [item.year, item.format && formats[item.format], statuses[item.status]]
        .filter(Boolean).join(' · ')
      card.append(frame, element('strong', '', item.title), element('span', 'sub', description))
      card.addEventListener('click', () => this.choose(item))
      batch.append(card)
      this.rendered++
    }
    this.grid.append(batch)
    this.more.hidden = this.rendered >= this.items.length
  }
}

interface SearchActions {
  items(): Anime[]
  prepare(): void
  inspect(anime: Anime, matches: Anime[]): void
  library(query: string): void
}

export class Finder {
  private readonly input = get<HTMLInputElement>('search')
  private readonly results = get('results')
  private readonly panel = get('suggestions')
  private readonly actions: SearchActions
  private entries: Anime[] = []
  private matches: Anime[] = []
  private current = -1

  constructor(actions: SearchActions) {
    this.actions = actions
    this.input.addEventListener('focus', () => this.openSearch())
    this.input.parentElement!.addEventListener('click', event => {
      if (event.target instanceof Element && !event.target.closest('button')) {
        this.openSearch()
      }
    })
    this.input.addEventListener('input', () => this.render())
    this.input.addEventListener('keydown', event => this.key(event))
    get('search-mobile').addEventListener('click', () => this.openSearch())
    get('clear-search').addEventListener('click', () => this.close())
    get('see-results').addEventListener('click', () => this.viewAll())
  }

  get open() {
    return !this.panel.hidden
  }

  openSearch() {
    if (!this.open) {
      this.actions.prepare()
      body.classList.add('show-search')
      this.panel.hidden = false
      this.input.setAttribute('aria-expanded', 'true')
      this.render()
    }
    this.input.focus()
  }

  close() {
    if (this.open) {
      this.input.value = ''
      this.input.blur()
      this.input.removeAttribute('aria-activedescendant')
      this.input.setAttribute('aria-expanded', 'false')
      this.panel.hidden = true
      body.classList.remove('show-search')
    }
  }

  private viewAll() {
    const query = this.input.value.trim()
    this.close()
    this.actions.library(query)
  }

  private key(event: KeyboardEvent) {
    if (event.isComposing || !this.entries.length) {
      return
    }
    if (event.key === 'Enter') {
      event.preventDefault()
      if (event.shiftKey) {
        this.viewAll()
      } else {
        this.select(this.entries[Math.max(0, this.current)])
      }
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault()
      const length = this.entries.length
      const delta = event.key === 'ArrowUp' ? -1 : 1
      this.current = this.current < 0 ? (delta > 0 ? 0 : length - 1) : (this.current + delta + length) % length
      this.results.querySelectorAll('[role="option"]').forEach((option, i) => {
        option.setAttribute('aria-selected', String(this.current === i))
      })
      const active = this.results.children[this.current]
      this.input.setAttribute('aria-activedescendant', active.id)
      active.scrollIntoView({ block: 'nearest' })
    }
  }

  private select(anime: Anime) {
    this.close()
    this.actions.inspect(anime, this.matches)
  }

  private render() {
    const query = this.input.value.trim()
    const items = this.actions.items()
    const matches = query ? search(query, items) : items.filter(item => !item.adult).sort(byScore)
    this.matches = matches
    this.entries = matches.slice(0, 6)
    this.results.replaceChildren()
    this.current = -1
    this.input.removeAttribute('aria-activedescendant')
    get('search-label').textContent = query ? '搜索结果 · 含关联番剧' : '评分优先'
    get('search-total').textContent = query ? countLabel(matches.length) + ' 部' : '中文 / 原名 / 罗马字'
    get('see-results').hidden = !matches.length
    if (!this.entries.length) {
      this.results.append(element('p', 'search-empty', '暂无结果，试试原名或英文名'))
    }
    this.entries.forEach((item, i) => {
      const button = element('button', 'result')
      button.id = 'found-' + i
      button.setAttribute('role', 'option')
      button.setAttribute('aria-selected', 'false')
      const info = element('span', 'result-info')
      info.append(element('strong', '', item.title), element('small', '', smallMeta(item)))
      button.append(cover(item), info, scoreFor(item))
      button.addEventListener('click', () => this.select(item))
      this.results.append(button)
    })
  }
}

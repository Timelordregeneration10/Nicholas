import {
  formats, HIGH_SCORE, library, matches, PERFECT_SCORE, summary, topics, type Filters,
} from '../data/library'
import { statuses, type Anime } from '../data/media'
import { countLabel, element, get, pressed } from './dom'

const ratingNames = {
  high: `高分 ≥ ${HIGH_SCORE}`,
  perfect: `满分 ${PERFECT_SCORE}`,
  ordinary: `低于 ${HIGH_SCORE}`,
  unrated: '未评分',
}

function entriesOf<K extends string>(labels: Record<K, string>) {
  return Object.entries(labels) as [K, string][]
}

function describe(filter: Filters) {
  return [
    filter.rating && ratingNames[filter.rating],
    filter.status && statuses[filter.status],
    filter.topic?.name, filter.year,
    filter.format && (formats[filter.format] ?? filter.format),
    filter.repeated && '重看',
  ].filter(Boolean)
}

function dot(color: string) {
  const symbol = element('span', 'dot')
  symbol.style.setProperty('--tone', color)
  return symbol
}

export function renderSummary(items: Anime[]) {
  const result = summary(items)
  get('total').textContent = countLabel(result.total)
  get('high').textContent = countLabel(result.high)
  get('mean').textContent = result.average
}

export class FilterPanel {
  private readonly panel = get('filters')
  private readonly year = get<HTMLSelectElement>('year')
  private readonly format = get<HTMLSelectElement>('format')
  private readonly repeat = get<HTMLInputElement>('repeat')
  private readonly apply = get<HTMLButtonElement>('apply-filter')
  private readonly groups: Array<() => void> = []
  private readonly changed: (items: Anime[]) => void
  private draft: Filters = {}
  private current: Filters = {}

  constructor(changed: (items: Anime[]) => void) {
    this.changed = changed
    get('cutoff').textContent = '≥ ' + HIGH_SCORE
    get('only-high').addEventListener('click', () => {
      this.set({ ...this.current, rating: this.current.rating === 'high' ? undefined : 'high' })
    })
    this.choices('ratings', 'rating', entriesOf(ratingNames))
    this.choices('statuses', 'status', entriesOf(statuses)
      .filter(([key]) => library.some(item => item.status === key)))
    this.choices('categories', 'topic', topics.map(topic => [topic, topic.name]))
    const years = [...new Set(library.flatMap(item => item.year ? [item.year] : []))]
    this.year.add(new Option('全部年份', ''))
    for (const year of years.sort((a, b) => b - a)) {
      this.year.add(new Option(String(year), String(year)))
    }
    this.format.add(new Option('全部形式', ''))
    for (const [key, label] of Object.entries(formats)) {
      if (library.some(item => item.format === key)) {
        this.format.add(new Option(label, key))
      }
    }

    this.panel.addEventListener('change', () => {
      this.draft.year = Number(this.year.value) || undefined
      this.draft.format = this.format.value || undefined
      this.draft.repeated = this.repeat.checked
      this.preview()
    })
    for (const topic of topics) {
      const button = element('button')
      button.style.setProperty('--tone', topic.color)
      button.append(dot(topic.color), topic.name)
      button.title = '筛选' + topic.name + '星色'
      button.addEventListener('click', () => {
        this.set({ ...this.current, topic: this.current.topic === topic ? undefined : topic })
      })
      get('topics').append(button)
    }
    get('close-filter').addEventListener('click', () => this.close())
    get('reset-filter').addEventListener('click', () => {
      this.draft = {}
      this.preview()
    })
    this.apply.addEventListener('click', () => this.set(this.draft))
    get('clear-filters').addEventListener('click', () => this.set({}))
    get('shelf-reset').addEventListener('click', () => this.set({}))
    this.refresh()
  }

  get open() {
    return !this.panel.hidden
  }

  toggle() {
    if (this.open) {
      this.close()
      return
    }
    this.draft = { ...this.current }
    this.preview()
    this.panel.hidden = false
    get('filter').setAttribute('aria-expanded', 'true')
    get('close-filter').focus({ preventScroll: true })
  }

  close() {
    this.panel.hidden = true
    get('filter').setAttribute('aria-expanded', 'false')
  }

  set(filter: Filters) {
    this.close()
    this.current = filter
    this.refresh()
    this.changed(library.filter(anime => matches(anime, this.current)))
  }

  private choices<K extends 'rating' | 'topic' | 'status'>(
    id: string,
    key: K,
    options: [NonNullable<Filters[K]>, string][],
  ) {
    const buttons = [[undefined, '全部'] as const, ...options].map(([value, label]) => {
      const button = element('button')
      if (typeof value === 'object') {
        button.append(dot(value.color))
      }
      button.append(label)
      button.addEventListener('click', () => {
        this.draft = { ...this.draft, [key]: value }
        this.preview()
      })
      get(id).append(button)
      return { button, value }
    })
    this.groups.push(() => {
      for (const { button, value } of buttons) {
        pressed(button, this.draft[key] === value)
      }
    })
  }

  private preview() {
    for (const update of this.groups) {
      update()
    }
    this.year.value = this.draft.year?.toString() ?? ''
    this.format.value = this.draft.format ?? ''
    this.repeat.checked = !!this.draft.repeated
    const count = library.filter(item => matches(item, this.draft)).length
    this.apply.textContent = count ? `查看 ${countLabel(count)} 部番剧` : '没有匹配的番剧'
    this.apply.disabled = !count
  }

  private refresh() {
    const labels = describe(this.current)
    const onlyHigh = this.current.rating === 'high'
    pressed(get('only-high'), onlyHigh)
    get('only-high').title = onlyHigh ? '取消高分筛选' : '只看高分番剧'
    get('total-label').textContent = labels.length ? '匹配番剧' : '番剧总数'
    const badge = get('filter').querySelector('b')!
    badge.hidden = !labels.length
    badge.textContent = String(labels.length)
    get('clear-filters').hidden = get('shelf-reset').hidden = !labels.length
    get('clear-filters').querySelector('span')!.textContent = labels.join(' · ')
    get('topics').querySelectorAll('button').forEach((button, i) => {
      pressed(button, this.current.topic === topics[i])
    })
  }
}

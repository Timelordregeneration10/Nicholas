import {
  date, displayScore, genres, HIGH_SCORE, isHigh, library, ORDINARY_SCORE, PERFECT_SCORE, summary, topicFor, user,
} from '../data/library'
import { statuses, type Anime } from '../data/media'
import type { Relation } from '../data/series'
import { cover, smallMeta } from './catalog'
import { countLabel, element, get, icon, type Glyph } from './dom'

function external(href: string, text: string) {
  const link = element('a', 'outbound', text)
  link.href = href
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
  link.append(icon('ArrowUpRight'))
  return link
}

function entry(name: string, value: string) {
  const row = element('div')
  row.append(element('dt', '', name), element('dd', '', value))
  return row
}

function rating(item: Anime) {
  const wrapper = element('div', 'personal-rating')
  const line = element('div', 'rating-value')
  if (item.score === null) {
    line.classList.add('not-rated')
    line.append('未评分')
  } else {
    line.append(icon('Star'), displayScore(item.score), element('small', '', '/ 10'))
  }
  wrapper.append(element('div', 'rating-label', '我的评分'), line)
  if (isHigh(item)) {
    wrapper.append(element('span', 'high-badge', item.score === PERFECT_SCORE ? '满分' : '高分'))
  }
  const community = item.community === null ? '暂无' : item.community + ' / 100'
  wrapper.append(element('div', 'community', 'AniList 均分 ' + community))
  return wrapper
}

export function showDetails(
  item: Anime,
  canMove: boolean,
  related: Relation[],
  choose: (item: Anime) => void,
) {
  const panel = get('detail')
  const content = get('detail-content')
  const topic = topicFor(item)
  panel.style.setProperty('--tone', topic.color)
  const hero = element('div', 'poster-row')
  hero.append(cover(item), rating(item))
  const names = element('div', 'names')
  const heading = element('h2', '', item.title)
  heading.id = 'detail-title'
  names.append(heading)
  const alternate = item.native !== item.title ? item.native : item.english ?? item.romaji
  if (alternate !== item.title) {
    names.append(element('p', '', alternate))
  }
  const tags = element('div', 'genres')
  const group = element('span', 'topic', topic.name + '星')
  group.prepend(element('i', 'dot'))
  tags.append(group)
  for (const genre of item.genres) {
    const label = genres[genre] ?? genre
    if (label !== topic.name) {
      tags.append(element('span', '', label))
    }
  }
  const about = element('dl', 'about')
  about.append(entry('播出信息', smallMeta(item)))
  if (item.studio) {
    about.append(entry('动画制作', item.studio))
  }
  if (item.duration) {
    const unit = item.episodes === 1 || item.format === 'MOVIE' ? ' 分钟' : ' 分钟 / 集'
    about.append(entry('时长', item.duration + unit))
  }
  const progress = statuses[item.status] + '  ·  ' + item.progress + ' / ' + (item.episodes ?? '?') + ' 集'
  about.append(entry('观看进度', progress))
  if (item.repeat) {
    about.append(entry('重看次数', item.repeat + ' 次'))
  }
  const link = external('https://anilist.co/anime/' + item.id, '在 AniList 查看')
  content.replaceChildren(hero, names, tags, about)
  if (related.length) {
    const row = element('div', 'related')
    for (const relation of related) {
      const button = element('button')
      button.title = relation.item.title
      button.append(element('span', '', relation.kind), element('strong', '', relation.item.title), icon('ChevronRight'))
      button.addEventListener('click', () => choose(relation.item))
      row.append(button)
    }
    content.append(row)
  }
  content.append(link)
  get<HTMLButtonElement>('previous').disabled = get<HTMLButtonElement>('next').disabled = !canMove
  get('scrim').hidden = false
  panel.hidden = false
  panel.scrollTop = 0
  content.scrollTop = 0
}

export function hideDetails() {
  get('detail').hidden = get('scrim').hidden = true
}

export function setupGuide() {
  const guide = get<HTMLDialogElement>('guide')
  const stats = summary(library)
  get('guide-owner').textContent =
    `每颗星代表 ${user.name} 收藏的一部番剧。共 ${countLabel(stats.total)} 部，其中 ${countLabel(stats.rated)} 部有个人评分。`
  const rules: [string, string, string][] = [
    ['bright', '亮度', `评分越高越亮。${ORDINARY_SCORE} 是普通亮度，${HIGH_SCORE} 起为高分，未评分的星最暗。`],
    ['color', '星色', '每部番剧按题材归入一种星色。点星查看详情，沿连线探索前传、续作与番外。'],
    ['radius', '大小', '集数越多，星体越大。未公布集数的作品按常规季番显示。'],
    ['ring', '星环', `带环的星表示重看过的作品，当前共 ${stats.repeated} 部。`],
  ]
  for (const [type, title, description] of rules) {
    const row = element('div', 'guide-row')
    const text = element('div')
    text.append(element('strong', '', title), element('p', '', description))
    row.append(element('span', 'sample ' + type), text)
    get('how-stars-work').append(row)
  }
  const moves: [string, string, Glyph][] = [
    ['拖动旋转', '双指或 Shift + 滚轮缩放，按住 Shift 拖动平移。', 'Orbit'],
    ['点星查看', '用 ← → 切换番剧，Esc 退出详情。', 'Scan'],
    ['搜索番剧', '按 / 搜片名、系列、评分、年份或制作公司。', 'Search'],
    ['沉浸模式', '按 H 隐藏或恢复界面，Esc 可退出。', 'Eye'],
  ]
  for (const [title, description, glyph] of moves) {
    const row = element('div', 'move-row')
    row.append(icon(glyph), element('strong', '', title), element('span', '', description))
    get('how-to-move').append(row)
  }
  const source = get<HTMLAnchorElement>('source')
  source.href = get<HTMLAnchorElement>('profile').href
  source.querySelector('span')!.textContent = 'AniList  ·  ' + date
  get('help').addEventListener('click', () => guide.showModal())
  get('close-guide').addEventListener('click', () => guide.close())
  guide.addEventListener('click', event => {
    if (event.target === guide) {
      const rect = guide.getBoundingClientRect()
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) {
        guide.close()
      }
    }
  })
}

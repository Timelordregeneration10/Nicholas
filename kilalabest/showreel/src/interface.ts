import { siteTitle } from '../../story/layer'
import { root, body } from './page'
import { clamp, damp, ramp, type Point } from './math'
import { cardPose, type Frame, type Hover, type Plate } from './motion'
import { works, type Work } from './works'

export function el<T extends HTMLElement = HTMLElement>(selector: string) {
  const node = root.querySelector<T>(selector)
  if (!node) {
    throw new Error(`缺少界面元素 ${selector}`)
  }
  return node
}

export function number(n: number) {
  return String(n).padStart(2, '0')
}

function show(element: HTMLElement, alpha: number, locked = false) {
  const inert = locked || alpha < 0.3
  if (element.inert !== inert) {
    element.inert = inert
  }
  const opacity = String(Math.round(1000 * alpha) / 1000)
  if (element.style.opacity === opacity) {
    return
  }
  element.style.opacity = opacity
  element.style.visibility = alpha < 0.002 ? 'hidden' : 'visible'
}

function createLink(item: Work, url: string, open: (point: Point) => void) {
  const link = document.createElement('a')
  link.href = url
  link.className = 'card'
  link.dataset.slug = item.slug
  link.ariaLabel = `查看${item.name} · ${item.title}`
  link.draggable = false
  link.innerHTML = `
    <span class="lettering">
      <span class="title"></span>
      <span class="caption"><span></span></span>
    </span>
    <span class="open">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19L19 5H6M19 5V18" /></svg>
    </span>
  `
  link.querySelector('.title')!.textContent = item.title
  const caption = link.querySelector('.caption')!
  caption.prepend(item.medium)
  caption.querySelector('span')!.textContent = item.year
  const hover: Hover = { strength: 0, x: 0, y: 0 }
  let over = false
  let x = 0
  let y = 0
  function point(event: MouseEvent) {
    return { x: clamp(event.offsetX / link.offsetWidth), y: clamp(event.offsetY / link.offsetHeight) }
  }
  link.onpointermove = event => {
    over = event.pointerType !== 'touch'
    const local = point(event)
    x = 2 * local.x - 1
    y = 2 * local.y - 1
  }
  link.onpointerleave = () => {
    over = false
  }
  link.onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }
    event.preventDefault()
    open(event.detail ? point(event) : { x: 0.5, y: 0.5 })
  }

  function tilt({ dt, reduced }: Frame) {
    if (reduced) {
      hover.strength = hover.x = hover.y = 0
      return hover
    }
    hover.strength = damp(hover.strength, over ? 1 : 0, 8, dt)
    hover.x = damp(hover.x, x * hover.strength, 10, dt)
    hover.y = damp(hover.y, y * hover.strength, 10, dt)
    return hover
  }

  function place(plate: Plate, frame: Frame, chosen: boolean) {
    const { pose, distance, alpha, lettering, pass } = plate
    const { width, height, journey } = frame
    const { x, y, yaw, pitch, roll, focal } = pose
    link.hidden = alpha < 0.001
    if (link.hidden) {
      over = false
      return
    }
    const base = Math.min(width * 0.87, height * 0.89)
    const scale = pose.width / base
    link.style.width = base + 'px'
    link.style.height = base * pose.height / pose.width + 'px'
    link.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) perspective(${focal}px)
      rotateZ(${roll}deg) rotateY(${yaw}deg) rotateX(${pitch}deg) scale(${scale})`
    link.style.zIndex = chosen ? '20' : String(14 - Math.round(distance * 10))
    link.style.opacity = String(alpha)
    link.style.setProperty('--label', String(lettering / alpha))
    const details = (1 - ramp(distance, 0.49, 0.92)) * (1 - ramp(journey.sink, 0.05, 0.27))
    link.style.setProperty('--face', String(details))
    link.style.setProperty('--pass', String(1 + 3 * pass * pass))
    link.style.pointerEvents = !journey.inProject && journey.sink < 0.12 && distance < 1.26 ? 'auto' : 'none'
    link.tabIndex = distance < 0.51 ? 0 : -1
  }

  return { link, tilt, place }
}

interface Handlers {
  href(slug: string): string
  open(index: number, hit: Point): void
  seek(position: number): void
  close(): void
}

export function createInterface(handlers: Handlers) {
  const gallery = el('#gallery')
  const index = el('#index')
  const list = el('#index ol')
  const pager = el('#pager')
  const header = el('header')
  const depth = el('#depth')
  const metres = el('#metres')
  const shore = el('#shore')
  const brush = el('#brush')
  const socket = el('#socket')
  const release = el('#release')
  const again = el('#again')
  const surface = el('#surface')
  const detail = el('#detail')
  const close = el('#close')
  const descend = el('#descend')
  const current = el('#current')
  const next = el<HTMLButtonElement>('#next')
  const previous = el<HTMLButtonElement>('#previous')
  const announce = el('#live')
  const cards = works.map((item, i) => {
    const card = createLink(item, handlers.href(item.slug), hit => handlers.open(i, hit))
    gallery.append(card.link)
    const li = document.createElement('li')
    const button = document.createElement('button')
    const ordinal = document.createElement('small')
    ordinal.textContent = number(i + 1)
    button.append(ordinal, item.title)
    button.onclick = () => handlers.seek(i)
    li.append(button)
    list.append(li)
    return { ...card, button }
  })
  el('#total').textContent = number(cards.length)
  close.onclick = el('#return').onclick = handlers.close

  let active = -1
  let lastSelection = -1
  let keyboardFocus = false
  let atBottom = false
  let inSpace = false
  function project(selected: number, fromKeyboard: boolean) {
    keyboardFocus = fromKeyboard
    const item = works[selected]
    document.title = `${item.title} · Showreel`
    el('#title').textContent = item.title
    el('#meta').textContent = `${item.name}  /  ${item.medium}  /  ${item.year}`
    el('#description').textContent = item.description
    detail.inert = false
    gallery.inert = true
    close.focus({ preventScroll: true })
    lastSelection = selected
  }

  function update(frame: Frame, revealed: number) {
    const { journey } = frame
    const { inProject, selected, phase, position, last, sink, flight } = journey
    const opacity = (1 - ramp(phase, 0, 0.26)) * (1 - ramp(sink, 0.01, 0.33))
    const chosen = selected >= 0 ? selected : Math.min(last, Math.round(position))
    if (active !== chosen) {
      active = chosen
      const work = works[chosen]
      body.style.setProperty('--accent', work.accent)
      current.textContent = number(chosen + 1)
      cards.forEach(({ button }, i) => button.setAttribute('aria-current', String(chosen === i)))
      next.ariaLabel = active === last ? '前往湖底' : '下一件作品'
      announce.textContent = `${work.name}，第 ${active + 1} 件，共 ${cards.length} 件`
    }
    previous.disabled = position < 0.01
    show(index, opacity, inProject)
    show(pager, opacity, inProject)
    show(descend, (1 - ramp(phase, 0, 0.26)) * (1 - ramp(sink, 0.71, 0.84)), inProject)
    show(header, (1 - ramp(phase, 0, 0.29)) * (1 - ramp(flight, 0, .26)), inProject)
    show(depth, (1 - ramp(phase, 0, 0.23)) * (1 - ramp(flight, 0.04, 0.35)))
    depth.style.setProperty('--shift', (position * 184) % 7 + 'px')
    const reading = `${String(Math.round(Math.min(position, journey.floor) * 40)).padStart(3, '0')} m`
    if (metres.textContent !== reading) {
      metres.textContent = reading
    }
    gallery.inert = inProject || sink > 0.12
    detail.style.setProperty('--details', String(ramp(phase, 0.58, 0.97)))
    detail.inert = !inProject || journey.closing
    if (!inProject && lastSelection >= 0) {
      if (!location.hash.startsWith('#anime/')) {
        document.title = siteTitle
      }
      if (keyboardFocus) {
        cards[lastSelection].link.focus({ preventScroll: true })
      }
      lastSelection = -1
    }

    show(shore, ramp(sink, 0.83, 0.94) * (1 - ramp(flight, 0, .26)))
    const finished = flight > 0.9
    if (journey.atFloor && !journey.exposed && !atBottom) {
      announce.textContent = '已到湖底。拂去泥沙，将雷姆留下的宝石嵌入石盘，或按向下方向键。'
    } else if (finished && !inSpace) {
      announce.textContent = '已进入番剧星系。向上滚动返回宝石，向下滚动前往游戏。'
    }
    atBottom = journey.atFloor
    inSpace = finished
    surface.hidden = finished
    socket.hidden = !journey.nearBed
    brush.hidden = journey.exposed || !journey.nearBed
    brush.style.setProperty('--revealed', String(revealed))
    const headingUp = journey.target < journey.floor && !journey.nearBed
    release.hidden = !journey.exposed || flight > 0.075 || headingUp
    again.hidden = !finished
    return cards.map(({ tilt, place }, i) => {
      const plate = cardPose(frame, i, tilt(frame))
      place(plate, frame, i === selected)
      return plate
    })
  }

  return { project, update }
}

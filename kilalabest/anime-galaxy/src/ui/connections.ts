import { root } from '../page'
import { topicFor } from '../data/library'
import type { Relation } from '../data/series'
import type { View } from '../sky/view'
import { clamp } from '../sky/math'
import { element, get } from './dom'

export interface Destination extends Relation {
  index: number
}

interface Route {
  index: number
  line: SVGPathElement
  beam: SVGPathElement
  pin: HTMLButtonElement
}

export class Connections {
  private readonly container = get('connections')
  private readonly paths = root.querySelector<SVGSVGElement>('#paths')!
  private readonly labels = get('destinations')
  private readonly routes: Route[] = []

  set(links: Destination[], choose: (index: number) => void) {
    this.container.hidden = !links.length
    this.paths.replaceChildren()
    this.labels.replaceChildren()
    this.routes.length = 0
    for (const { item, kind, index } of links) {
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      const color = topicFor(item).color
      line.setAttribute('stroke', color)
      line.setAttribute('pathLength', '1')
      const beam = line.cloneNode() as SVGPathElement
      beam.classList.add('beam')
      this.paths.append(line, beam)
      const pin = element('button', 'related-pin')
      pin.style.setProperty('--tone', color)
      pin.title = item.title
      pin.setAttribute('aria-label', kind + ' ' + item.title)
      pin.append(element('span', '', kind))
      pin.addEventListener('click', () => choose(index))
      this.labels.append(pin)
      this.routes.push({ index, line, beam, pin })
    }
  }

  draw(view: View, selected: number) {
    const { x, y } = view.points[selected]
    const { width, height, mobile } = view
    for (const { index, line, beam, pin } of this.routes) {
      const next = view.points[index]
      const dx = next.x - x
      const dy = next.y - y
      const space = Math.hypot(dx, dy)
      const arc = clamp(110 / Math.max(1, space), 0.08, 0.25)
      const cx = (x + next.x) * 0.5 + dy * arc
      const cy = (y + next.y) * 0.5 - dx * arc
      const curve = `M${x},${y} Q${cx},${cy} ${next.x},${next.y}`
      line.setAttribute('d', curve)
      beam.setAttribute('d', curve)
      pin.hidden = space < 54 || next.x < 13 || next.y < 14 || next.x > width - 13 || next.y > height - 14
      pin.classList.toggle('above', dy > 0 && (!mobile || next.y > height * 0.36))
      pin.style.translate = `${next.x}px ${next.y}px`
    }
  }
}

import type { Player } from '../../story/layer'
import { stills } from '../../story/stills'
import { smooth, timeline, turns } from './timeline'
import type { viewer } from './viewer'

export async function paper(root: ShadowRoot, locate: ReturnType<typeof viewer>['locate']): Promise<Player> {
  const contact = root.querySelector<HTMLAnchorElement>('#contact')!
  const viewport = root.querySelector<HTMLElement>('#viewport')!
  const white = root.querySelector<HTMLElement>('#white')!
  const cue = root.querySelector<HTMLElement>('#scroll')!
  const spreads = Array.from({ length: turns.length + 1 }, (_, i) => 'spread' + i)
  const frames = await stills([10, 11, ...spreads])
  let displayed: HTMLImageElement[] = []
  let previous = -1
  return {
    draw({ book, resized }) {
      const images = frames.current()
      if (previous === book && !resized && displayed === images) {
        return
      }
      const [closed, farewell, ...leaves] = images
      const portrait = farewell.naturalWidth < farewell.naturalHeight
      if (displayed !== images) {
        displayed.forEach(image => image.remove())
        displayed = images
        for (const image of [...leaves, closed, farewell]) {
          image.alt = ''
          image.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none'
          viewport.insertBefore(image, contact)
        }
        leaves[0].style.transformOrigin = '66% 50%'
        contact.style.left = portrait ? '51%' : '72.8%'
        contact.style.top = portrait ? '16.2%' : '37.1%'
        contact.style.fontSize = portrait ? '6.9vw' : '4.6dvh'
      }
      previous = book
      const s = timeline(book, innerWidth / innerHeight)
      white.style.opacity = String(s.white)
      cue.style.opacity = String((1 - s.white) * Math.max(0, 1 - book * 12))
      // The first pull-back ends on the title spread, before any leaf turns.
      leaves[0].style.transform = 'scale(' + (1 + 1.85 * (1 - s.pull)) + ')'
      const spread = s.pages.filter(turn => turn === 1).length
      leaves.forEach((leaf, i) => {
        leaf.hidden = i < spread || i > spread + 1
        leaf.style.opacity = String(i > spread ? s.pages[i - 1] : 1)
      })
      locate(s, (button, side) => {
        const offset = (side === 0 ? -1 : 1) * (portrait ? 20 : 15)
        button.style.left = (50 + offset) + '%'
        button.style.top = '50%'
        button.style.width = portrait ? '37%' : '27%'
        button.style.height = portrait ? '27%' : '57%'
      })
      closed.style.opacity = String(smooth(.65, .78, book))
      farewell.style.opacity = String(s.gesture)
      contact.hidden = s.lettering === 0
      contact.inert = s.lettering < .3
      contact.style.opacity = String(s.lettering)
    },
  }
}

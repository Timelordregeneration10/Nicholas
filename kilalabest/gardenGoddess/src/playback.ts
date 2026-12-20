import { chapters, type Frame } from './story'

export function captions(root: ShadowRoot) {
  const opening = root.querySelector<HTMLElement>('#opening')!
  const caption = root.querySelector<HTMLElement>('#greeting')!
  let current = -1
  function fade(node: HTMLElement, alpha: number) {
    const opacity = alpha.toFixed(3)
    if (!node.style.opacity || Number(opacity) !== Number(node.style.opacity)) {
      node.style.opacity = opacity
      node.style.visibility = alpha > 0 ? 'visible' : 'hidden'
      node.style.transform = `translate(-50%, -50%) translateY(${(1 - alpha) * 12}px)`
    }
  }
  return (frame: Frame) => {
    if (current !== frame.chapter) {
      current = frame.chapter
      const chapter = chapters[current]
      caption.dataset.place = String(current)
      caption.querySelector('h2')!.textContent = chapter.title
      caption.querySelector('p')!.textContent = chapter.verse
      caption.querySelector('#latin')!.textContent = chapter.latin
    }
    fade(opening, frame.intro)
    fade(caption, frame.message)
  }
}

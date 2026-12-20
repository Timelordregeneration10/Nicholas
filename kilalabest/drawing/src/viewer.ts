import { Vector3, type Group, type PerspectiveCamera } from 'three'
import { retryMedia } from '../../story/cdn'
import { paintings } from './prints'
import type { Shot } from './timeline'

const originals = import.meta.glob<string>('../../public/{content,maze/*}.jpg', {
  eager: true,
  query: '?original',
  import: 'default',
})

export function viewer(root: ShadowRoot) {
  const dialog = root.querySelector<HTMLDialogElement>('#original')!
  const art = dialog.querySelector('img')!
  const number = dialog.querySelector('output')!
  retryMedia(art)
  let current = 0
  function display(index: number) {
    current = (index + paintings.length) % paintings.length
    art.src = originals['../../public/' + paintings[current]]
    art.alt = current ? '迷宫手绘 ' + current : '开篇手绘'
    art.classList.remove('zoom')
    number.textContent = (current + 1) + ' / ' + paintings.length
  }
  function open(index: number) {
    display(index)
    dialog.showModal()
    document.documentElement.classList.add('reading')
  }
  art.onclick = () => art.classList.toggle('zoom')
  dialog.onclose = () => document.documentElement.classList.remove('reading')
  dialog.onclick = event => {
    if (event.target === dialog) {
      dialog.close()
    }
  }
  dialog.onkeydown = event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      display(current + (event.key === 'ArrowLeft' ? -1 : 1))
    }
  }
  dialog.querySelector<HTMLButtonElement>('#back')!.onclick = () => display(current - 1)
  dialog.querySelector<HTMLButtonElement>('#forward')!.onclick = () => display(current + 1)
  dialog.querySelector<HTMLButtonElement>('#close')!.onclick = () => dialog.close()

  // Project each open leaf into the viewport. Disable its hit area while
  // the sheet curls, when a flat rectangle would hit the wrong drawing.
  const pages = Array.from(root.querySelectorAll<HTMLButtonElement>('.enlarge'))
  const point = new Vector3()
  function locate(s: Shot, place: (button: HTMLButtonElement, side: number) => void) {
    const spread = s.pages.filter(turn => turn === 1).length
    const turning = s.pages.some(turn => turn > 0 && turn < 1)
    pages.forEach((button, side) => {
      const index = spread * 2 + side - 1
      button.hidden = index < 0 || s.pull < .8 || turning || s.close > 0
      if (button.hidden) {
        return
      }
      button.ariaLabel = '查看原画 ' + (index + 1)
      button.onclick = () => open(index)
      place(button, side)
    })
  }
  function project(s: Shot, book: Group, camera: PerspectiveCamera) {
    locate(s, (button, side) => {
      point.set(side ? .107 : -.107, 0, .006)
      book.localToWorld(point).project(camera)
      button.style.left = 50 * (1 + point.x) + '%'
      button.style.top = 50 * (1 - point.y) + '%'
      button.style.width = 18 / s.height + 'dvh'
      button.style.height = 26 / s.height + 'dvh'
      button.style.rotate = -s.roll + 'rad'
    })
  }
  return { locate, project }
}

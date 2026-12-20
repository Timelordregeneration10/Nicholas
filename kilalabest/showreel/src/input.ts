import { el } from './interface'

export function fullscreenControl() {
  const button = el('#fullscreen')
  const note = el('#screen-note')
  let dismiss = 0
  if (!document.fullscreenEnabled) {
    button.hidden = true
    return
  }
  button.onclick = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else {
        await document.documentElement.requestFullscreen()
      }
    } catch (error) {
      console.warn('全屏不可用', error)
      // A browser may reject one request even when it advertises support.
      // Keep the control available for a later gesture.
      note.textContent = document.fullscreenElement ? '请按 Esc 退出全屏' : '浏览器暂未允许全屏'
      note.hidden = false
      window.clearTimeout(dismiss)
      dismiss = window.setTimeout(() => {
        note.hidden = true
      }, 2600)
    }
  }
  document.addEventListener('fullscreenchange', () => {
    note.hidden = true
    const entered = Boolean(document.fullscreenElement)
    button.ariaLabel = button.title = entered ? '退出全屏' : '进入全屏'
    button.querySelector('path')!.setAttribute('d', entered
      ? 'M9 4V9H4M20 9H15V4M15 20V15H20M4 15H9V20'
      : 'M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15')
  })
}

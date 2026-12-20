import { retryMedia } from '../../story/cdn'
import { toggleSound } from '../../story/sound'
import { effect, suspendAudio } from './sound'
import { element } from './ui'
import { PROJECT_AT } from './motion'
import poster from './art/bloom.webp'
import room from './art/clubroom.webp'
import sheet from './art/sheet.png'

const pages = [
  { id: 'design', image: sheet, title: '绮罗罗·伯恩斯坦　/　角色设定' },
  { id: 'room', image: room, title: 'GJ 部　/　放学后的社团教室' },
  { id: 'poster', image: poster, title: '坠入花庭　/　短片海报' },
]
const MIN_SWIPE = 42

function onClick(selector: string, handle: (button: HTMLElement) => void) {
  document.querySelectorAll<HTMLElement>(selector).forEach(button => {
    button.addEventListener('click', () => handle(button))
  })
}

function gallery(dialog: HTMLDialogElement, study: (available: boolean) => void) {
  const image = element<HTMLImageElement>('#artbook img')
  retryMedia(image)
  const caption = element('#artbook figcaption')
  const sheetView = element('#artbook figure')
  let index = 0
  function show(n: number) {
    index = (n + pages.length) % pages.length
    const page = pages[index]
    study(page.id === 'design')
    image.src = page.image
    image.alt = page.title
    caption.textContent = '0' + (index + 1) + ' / 0' + pages.length + '　' + page.title
  }
  onClick('#artbook .next', () => show(index + 1))
  onClick('#artbook .previous', () => show(index - 1))
  dialog.addEventListener('close', () => study(false))
  let down: PointerEvent | undefined
  sheetView.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch') {
      down = event.isPrimary ? event : undefined
    }
  })
  sheetView.addEventListener('pointercancel', () => {
    down = undefined
  })
  sheetView.addEventListener('pointerup', event => {
    if (down?.pointerId !== event.pointerId) {
      return
    }
    const dx = event.clientX - down.clientX
    const dy = event.clientY - down.clientY
    down = undefined
    if (Math.abs(dx) > Math.max(MIN_SWIPE, Math.abs(dy))) {
      show(index + (dx > 0 ? -1 : 1))
    }
  })
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      show(index + (event.key === 'ArrowLeft' ? -1 : 1))
    }
  })
  return (id?: string) => {
    show(Math.max(0, pages.findIndex(page => page.id === id)))
    dialog.showModal()
  }
}

export function initControls(jump: (progress: number) => void, skip: () => void,
  replay: () => void, pause: (value: boolean) => void, study: (available: boolean) => void) {
  const directory = element<HTMLDialogElement>('#directory')
  const album = element<HTMLDialogElement>('#artbook')
  retryMedia(element<HTMLImageElement>('.clubroom img'))
  const openBook = gallery(album, study)

  function sync() {
    suspendAudio(document.hidden || element('#story').inert)
    pause(document.hidden || album.open)
  }

  for (const dialog of [directory, album]) {
    dialog.querySelector('.close')?.addEventListener('click', () => dialog.close())
    dialog.addEventListener('click', event => {
      if (event.target === dialog) {
        dialog.close()
      }
    })
    dialog.addEventListener('close', sync)
  }
  onClick('.burger', () => {
    directory.showModal()
    effect('open')
  })
  directory.addEventListener('close', () => effect('close'))
  onClick('[data-start]', () => {
    directory.close()
    jump(0)
  })
  onClick('[data-project]', () => {
    directory.close()
    jump(PROJECT_AT)
  })
  onClick('[data-replay]', () => {
    directory.close()
    replay()
  })
  function openArt(id?: string) {
    directory.close()
    openBook(id)
    sync()
  }
  onClick('[data-art]', button => openArt(button.dataset.art))
  document.querySelectorAll('.chapters button, #directory nav > *').forEach(node => {
    node.addEventListener('mouseenter', () => effect('hover'))
  })

  document.addEventListener('visibilitychange', sync)
  sync()

  onClick('#skip', skip)
  window.addEventListener('keydown', event => {
    if (element('#story').inert || directory.open || album.open || event.altKey || event.ctrlKey || event.metaKey) {
      return
    }
    if (document.documentElement.classList.contains('loading')) {
      if (event.key === 'Escape') {
        skip()
      }
      return
    }
    if (event.code === 'KeyM' && !event.repeat) {
      toggleSound()
      return
    }
  })
  return openArt
}

import { retryMedia } from '../../story/cdn'
import { selectTrack, toggleSound } from '../../story/sound'
import { TITLE_AT } from './motion'
import { compose } from './score'
import openUrl from './audio/menu-open.mp3'
import closeUrl from './audio/menu-close.mp3'
import hoverUrl from './audio/hover.mp3'
import sheenUrl from './audio/sheen.mp3'
import openingUrl from './audio/opening.mp3'
import textUrl from './audio/text.mp3'

function track(url: string, volume: number, loop = false) {
  const audio = new Audio()
  retryMedia(audio)
  audio.preload = 'none'
  audio.src = url
  audio.volume = volume
  audio.loop = loop
  return audio
}

const sounds = {
  opening: track(openingUrl, 0.54),
  text: track(textUrl, 0.18, true),
  open: track(openUrl, 0.48),
  close: track(closeUrl, 0.48),
  hover: track(hoverUrl, 0.32),
  sheen: track(sheenUrl, 0.33),
}

const switches = document.querySelectorAll<HTMLButtonElement>('[data-audio]')
let context: AudioContext | undefined
let enabled = false
let suspended = false
let time = -1
let typing = false

async function play(clip: HTMLAudioElement) {
  try {
    await clip.play()
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError' && clip.paused) {
      return
    }
    console.warn('Sound playback failed', error)
  }
}

export function effect(name: keyof typeof sounds) {
  if (enabled && !suspended) {
    const clip = sounds[name]
    clip.currentTime = 0
    void play(clip)
  }
}

async function sync() {
  try {
    if (!enabled || suspended) {
      Object.values(sounds).forEach(audio => audio.pause())
      await context?.suspend()
      return
    }
    if (!context) {
      context = new AudioContext()
      const current = context
      void compose().then(score => {
        const music = current.createBufferSource()
        music.buffer = score
        music.loop = true
        music.connect(current.destination)
        music.start()
      }).catch(error => console.warn('Cannot render the score', error))
    }
    await context.resume()
    if (typing) {
      effect('text')
    }
  } catch (error) {
    console.warn('Audio unavailable', error)
    enabled = false
  }
}

export function introSound(on: boolean) {
  enabled = on
  void sync()
}

export function suspendAudio(value: boolean) {
  if (suspended !== value) {
    suspended = value
    void sync()
  }
}

export function updateSound(seconds: number, writing: boolean) {
  if (time < 0 && seconds >= 0 && seconds < 0.5) {
    effect('opening')
  }
  if (time < TITLE_AT && seconds >= TITLE_AT) {
    sounds.opening.pause()
  }
  time = seconds
  if (typing !== writing) {
    typing = writing
    if (writing) {
      effect('text')
    } else {
      sounds.text.pause()
    }
  }
}

export function initSound() {
  selectTrack(introSound)
  document.querySelectorAll('.sound').forEach(node => {
    for (const delay of [-0.61, -0.38, -1.12, -0.25, -0.87]) {
      const bar = document.createElement('i')
      bar.style.setProperty('--delay', delay + 's')
      node.appendChild(bar)
    }
  })
  switches.forEach(button => button.addEventListener('click', toggleSound))
}

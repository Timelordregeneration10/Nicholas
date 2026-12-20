import { clamp, random } from './math'
import type { Journey } from './motion'
import { el } from './interface'
import { socketAt } from './lake/stones'

// A local hydrophone soundscape. No decoding, network or autoplay.
function createSoundscape() {
  const audio = new AudioContext()
  const master = audio.createGain()
  master.gain.value = 0
  master.connect(audio.destination)
  const rand = random(783)
  const buffer = audio.createBuffer(2, audio.sampleRate * 5, audio.sampleRate)
  for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
    const samples = buffer.getChannelData(channel)
    for (let i = 0; i < samples.length; i++) {
      samples[i] = rand() * 2 - 1
    }
  }
  const hiss = audio.createBufferSource()
  hiss.buffer = buffer
  hiss.loop = true
  const sea = audio.createBiquadFilter()
  sea.type = 'lowpass'
  sea.frequency.value = 300
  const surf = audio.createGain()
  surf.gain.value = 0.21
  hiss.connect(sea).connect(surf).connect(master)
  hiss.start()

  const pads = [55, 82.41, 110.06, 164.81].map((frequency, i) => {
    const note = audio.createOscillator()
    note.frequency.value = frequency
    const gain = audio.createGain()
    gain.gain.value = 0.046 / (1 + i)
    note.connect(gain).connect(master)
    note.start()
    return gain
  })

  function ring(frequency: number, delay = 0, volume = 0.047) {
    const note = audio.createOscillator()
    const envelope = audio.createGain()
    const start = audio.currentTime + delay
    note.frequency.setValueAtTime(frequency, start)
    note.frequency.exponentialRampToValueAtTime(frequency * 1.015, start + 0.28)
    envelope.gain.setValueAtTime(0.0001, start)
    envelope.gain.exponentialRampToValueAtTime(volume, start + 0.054)
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + 2.9)
    note.connect(envelope).connect(master)
    note.start(start)
    note.stop(start + 3)
  }

  let seated = false
  let lastIndex = -1
  let previous = 0
  let inside = false
  function update(journey: Journey, stirring: number, dt: number) {
    const { position, dive, flight } = journey
    const speed = clamp(Math.abs(previous - position) / dt / 3)
    const t = audio.currentTime
    const index = Math.round(position)
    if (lastIndex !== index) {
      lastIndex = index
      const notes = [329.63, 440, 493.88, 246.94, 369.99, 554.37]
      ring(notes[index % notes.length], 0, 0.036)
      if (flight > 0.63) {
        ring(659.25, 0.21)
        ring(987.77, 0.51, 0.019)
      }
    }
    const locked = flight >= socketAt
    if (locked && !seated) {
      ring(493.88, 0, .085)
      ring(739.99, .096, .068)
      ring(987.77, .23, .057)
    }
    seated = locked
    if (inside !== journey.inProject) {
      inside = journey.inProject
      ring(inside ? 164.81 : 329.63)
      ring(inside ? 220 : 493.88, 0.15)
    }
    const rush = Math.sin(dive * Math.PI) * 0.8 + speed + stirring * 0.79
    sea.frequency.setTargetAtTime(243 + 720 * rush + 960 * stirring, t, 0.16)
    surf.gain.setTargetAtTime((0.24 + 0.23 * rush) * (1 - 0.83 * flight), t, 0.12)
    pads.forEach((pad, i) => {
      const gain = (0.041 + 0.018 * Math.sin(t * (0.42 + i * 0.13))) / (i + 1)
      pad.gain.setTargetAtTime(gain * (1.2 + dive), t, 0.19)
    })
    previous = position
  }

  return { audio, master, update }
}

export function soundControl() {
  const button = el('#sound')
  const label = el('#sound-label')
  let score: ReturnType<typeof createSoundscape> | undefined
  let enabled = false
  let suspendTimer = 0

  async function toggle(on: boolean) {
    score ??= createSoundscape()
    const { audio, master } = score
    window.clearTimeout(suspendTimer)
    enabled = on
    if (enabled) {
      await audio.resume()
    } else {
      // Allow the gain to decay before suspending the audio graph.
      suspendTimer = window.setTimeout(() => {
        if (!enabled) {
          audio.suspend().catch(unavailable)
        }
      }, 850)
    }
    master.gain.setTargetAtTime(enabled ? 0.72 : 0, audio.currentTime, 0.13)
    button.setAttribute('aria-pressed', String(enabled))
    button.ariaLabel = enabled ? '关闭声音' : '开启声音'
    label.textContent = enabled ? 'Sound on' : 'Sound off'
  }
  function unavailable(error: unknown) {
    enabled = false
    button.hidden = true
    console.warn('声音不可用', error)
  }
  button.hidden = typeof AudioContext === 'undefined'
  document.addEventListener('visibilitychange', () => {
    if (score) {
      const playing = enabled && !document.hidden
      const task = playing ? score.audio.resume() : score.audio.suspend()
      task.catch(unavailable)
    }
  })
  function update(journey: Journey, stirring: number, dt: number) {
    if (enabled) {
      score?.update(journey, stirring, dt)
    }
  }
  return { update, setEnabled: (on: boolean) => toggle(on).catch(unavailable) }
}

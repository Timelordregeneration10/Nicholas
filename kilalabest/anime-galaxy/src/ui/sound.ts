import { get, notify, pressed } from './dom'

const notes = [130.81, 196, 246.94, 293.66, 392, 493.88, 587.33]

export class Sound {
  private ctx?: AudioContext
  private output?: GainNode
  private enabled = false
  private readonly button = get('sound')

  constructor() {
    document.addEventListener('visibilitychange', () => {
      if (this.enabled) {
        this.update()
      }
    })
  }

  // Only construct the audio graph after an explicit gesture.
  private init() {
    const ctx = new AudioContext()
    this.ctx = ctx
    const output = ctx.createGain()
    output.gain.value = 0
    this.output = output
    output.connect(ctx.destination)
    notes.slice(0, 5).forEach((frequency, i) => {
      const oscillator = ctx.createOscillator()
      oscillator.frequency.value = frequency / 2
      oscillator.detune.value = (i % 2 ? -1 : 1) * (i + 0.5)
      const volume = ctx.createGain()
      const base = 0.026 / (i + 1) ** 0.44
      volume.gain.value = base
      const lfo = ctx.createOscillator()
      const modulator = ctx.createGain()
      lfo.frequency.value = 0.025 + i * 0.009
      modulator.gain.value = base * 0.78
      lfo.connect(modulator).connect(volume.gain)
      const stereo = ctx.createStereoPanner()
      stereo.pan.value = (i - 2) * 0.32
      oscillator.connect(volume).connect(stereo).connect(output)
      oscillator.start()
      lfo.start()
    })
  }

  toggle(on: boolean) {
    if (!this.ctx && on) {
      try {
        this.init()
      } catch {
        notify('浏览器暂不支持音效')
        return
      }
    }
    this.enabled = on
    this.update()
    pressed(this.button, on)
    const title = on ? '关闭星空音效' : '开启星空音效'
    this.button.setAttribute('aria-label', title)
    this.button.title = title
  }

  private update() {
    const ctx = this.ctx
    if (!ctx || !this.output) {
      return
    }
    const playing = this.enabled && !document.hidden
    this.output.gain.setTargetAtTime(playing ? 1 : 0, ctx.currentTime, 0.14)
    if (playing) {
      ctx.resume().catch(() => {
        this.toggle(false)
        notify('浏览器未能启动音效')
      })
    } else {
      window.setTimeout(() => {
        if (document.hidden || !this.enabled) {
          void ctx.suspend()
        }
      }, 650)
    }
  }

  chime(id: number) {
    const ctx = this.ctx
    if (!this.enabled || !ctx || !this.output) {
      return
    }
    const frequency = notes[id % notes.length] * 2
    const tone = ctx.createOscillator()
    const gain = ctx.createGain()
    tone.frequency.value = frequency
    const t = ctx.currentTime
    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime(0.042, t + 0.025)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.85)
    tone.connect(gain).connect(this.output)
    tone.start(t)
    tone.stop(t + 2)
  }
}

import { clamp, ease, mix, seeded } from './math'
import { LAST_STOP, MAP_START } from './story'
import type { Story } from './story'

function voices(context: BaseAudioContext) {
  const random = seeded(1846)
  const mixBus = context.createGain()
  mixBus.gain.value = 0
  mixBus.connect(context.destination)
  const reverb = context.createConvolver()
  const impulse = context.createBuffer(2, context.sampleRate * 3, context.sampleRate)
  for (let channel = 0; channel < impulse.numberOfChannels; channel++) {
    const samples = impulse.getChannelData(channel)
    for (let i = 0; i < samples.length; i++) {
      samples[i] = (random() * 2 - 1) * Math.pow(1 - i / samples.length, 3)
    }
  }
  reverb.buffer = impulse
  const wet = context.createGain()
  wet.gain.value = 0.5
  reverb.connect(wet).connect(mixBus)

  const bed = context.createGain()
  bed.gain.value = 0
  bed.connect(mixBus)
  bed.connect(reverb)
  for (const [i, frequency] of [73.42, 110, 146.8, 220.2, 293.7, 440.4].entries()) {
    const node = context.createOscillator()
    const volume = context.createGain()
    const swell = context.createOscillator()
    const level = context.createGain()
    node.frequency.value = frequency
    volume.gain.value = 0.122 / (i + 1)
    swell.frequency.value = 0.054 + i * 0.033
    level.gain.value = 0.8 * volume.gain.value
    swell.connect(level).connect(volume.gain)
    node.connect(volume).connect(bed)
    swell.start()
    node.start()
  }

  const wind = context.createBufferSource()
  const noise = context.createBuffer(1, 2 * context.sampleRate, context.sampleRate)
  const air = noise.getChannelData(0)
  for (let i = 0; i < air.length; i++) {
    air[i] = random() * 2 - 1
  }
  wind.loop = true
  wind.buffer = noise
  const filter = context.createBiquadFilter()
  filter.type = 'lowpass'
  filter.Q.value = 3.2
  const whoosh = context.createGain()
  whoosh.gain.value = 0
  wind.connect(filter).connect(whoosh).connect(mixBus)
  wind.start()

  const blade = context.createGain()
  blade.gain.value = 0
  blade.connect(mixBus)
  const bass = context.createOscillator()
  bass.frequency.value = 55
  bass.connect(blade)
  bass.start()
  const edge = context.createOscillator()
  const overtone = context.createGain()
  overtone.gain.value = 0.089
  edge.connect(overtone).connect(blade)
  edge.start()

  function bell(hz: number, start: number) {
    for (const [pitch, gain] of [[1, 0.074], [2.01, 0.021], [3.97, 0.011]]) {
      const chime = context.createOscillator()
      const amp = context.createGain()
      chime.frequency.value = hz * pitch
      amp.gain.setValueAtTime(0, start)
      amp.gain.linearRampToValueAtTime(gain, start + 0.022)
      amp.gain.exponentialRampToValueAtTime(0.00001, start + 2.1)
      chime.connect(amp)
      amp.connect(mixBus)
      amp.connect(reverb)
      chime.start(start)
      chime.stop(start + 2.2)
    }
  }
  return { bed, mixBus, filter, whoosh, bell, blade, bass, edge }
}

/** Schedule the same soundscape on a live or offline Web Audio context. */
export function soundtrack(context: BaseAudioContext) {
  const audio = voices(context)
  let lastTime = 0
  let lastBell = -1
  let lastStop = -1
  let previous: number | undefined

  return (story: Story, now = context.currentTime, resume = false) => {
    const { t, frame, slide } = story
    const inMap = t > MAP_START - 0.08 && t <= LAST_STOP
    const stop = inMap ? Math.round(slide) : -1
    if (stop !== lastStop && stop >= 0 && now - lastBell > 0.16) {
      const pitches = [293.66, 329.63, 440, 493.88, 587.33]
      audio.bell(pitches[stop % pitches.length], now)
      lastBell = now
    }
    lastStop = stop

    const distance = previous === undefined || resume ? 0 : Math.abs(t - previous)
    const rate = distance / Math.max(now - lastTime, 1 / 80)
    const velocity = clamp(rate * 0.4)
    const space = 1 - ease(0.45, 2.8, t)
    const map = ease(4.84, MAP_START, t)
    const combat = ease(LAST_STOP - 0.17, LAST_STOP + 0.86, t)
    const impact = Math.exp(-((frame - 5) ** 2) / 9) + Math.exp(-((frame - 35) ** 2) / 13) +
      0.61 * Math.exp(-((frame - 48) ** 2) / 8)
    audio.bed.gain.setTargetAtTime((0.65 - 0.23 * space + map * 0.18) * (1 - combat), now, 0.16)
    audio.filter.frequency.setTargetAtTime(235 + 330 * map + combat * (760 + 1300 * impact), now, 0.047)
    const moving = mix(0.05, 0.23 + 0.18 * impact, combat)
    const still = (0.05 + 0.04 * space) * (1 - combat)
    const gain = audio.whoosh.gain
    gain.cancelScheduledValues(now)
    gain.setTargetAtTime(still + moving * velocity, now, 0.014)
    gain.setTargetAtTime(still, now + 0.035, 0.052)
    const charged = ease(7, 24, frame) * (1 - ease(25, 31, frame))
    audio.bass.frequency.setTargetAtTime(64 + 33 * charged - 24 * impact, now, 0.035)
    audio.edge.frequency.setTargetAtTime(440 + 330 * charged + 110 * impact, now, 0.052)
    const strike = audio.blade.gain
    strike.cancelScheduledValues(now)
    strike.setTargetAtTime((0.14 + 0.31 * impact) * combat * velocity, now, 0.012)
    strike.setTargetAtTime(0, now + 0.033, 0.049)
    audio.mixBus.gain.setTargetAtTime(0.58 * (1 - ease(50, 55, frame)), now, 0.058)
    lastTime = now
    previous = t
  }
}

/** The oscillators start only after a click or key press. */
export function makeSound(button: HTMLButtonElement, notice: HTMLElement) {
  let context: AudioContext | undefined
  let play: ReturnType<typeof soundtrack> | undefined
  let active = false
  let current: Story | undefined

  function update(story: Story) {
    current = story
    if (active) {
      play?.(story)
    }
  }

  function setEnabled(on: boolean) {
    active = on
    button.setAttribute('aria-pressed', String(active))
    button.title = active ? '关闭音效 (M)' : '开启音效 (M)'
    button.setAttribute('aria-label', button.title)
    try {
      context ??= new AudioContext()
      play ??= soundtrack(context)
      setVisible(!document.hidden)
      if (active && current) {
        play(current, context.currentTime, true)
      }
      notice.textContent = ''
    } catch (error) {
      active = false
      button.setAttribute('aria-pressed', 'false')
      notice.textContent = '无法切换音效'
      console.error(error)
    }
  }

  function setVisible(visible: boolean) {
    if (context) {
      const change = active && visible ? context.resume() : context.suspend()
      void change.catch(error => console.error(error))
    }
  }

  const visibility = () => setVisible(!document.hidden)
  document.addEventListener('visibilitychange', visibility)
  function dispose() {
    document.removeEventListener('visibilitychange', visibility)
    context?.close().catch(error => console.error(error))
  }
  return { update, setEnabled, dispose }
}

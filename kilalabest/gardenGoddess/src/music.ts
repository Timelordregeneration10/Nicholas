import { clamp, entry, randomSequence, release, smooth, windowed } from './story'

// Variations on a D major pentatonic theme, with a little more motion in
// the colonnade. Rests keep the melody separate from the visitor's bells.
const melodies = [
  [5, 7, 9, -1, 8, 7, 5, -1, 6, -1, 4, 2, 3, -1, -1, -1],
  [3, 5, 7, 8, 9, 7, 6, 5, 4, 6, 8, 10, 11, 9, 7, 6],
  [9, -1, 11, 12, 10, -1, -1, 7, 8, -1, 6, 4, 5, -1, -1, -1],
  [5, 7, 9, -1, 10, -1, 8, 7, 6, -1, 3, 6, 5, -1, -1, -1],
]
const chords = [
  [0, 7, 14, 16], [-3, 4, 7, 14], [-5, 2, 7, 11], [0, 7, 12, 16],
]
const step = 60 / 72 / 2
const accents = [entry.crossing, .171, .342, .423, .602, .738, .812, .888, .972]
const frequency = (semitones: number) => 146.832 * 2 ** (semitones / 12)

function note(degree: number) {
  return frequency([0, 2, 4, 7, 9][degree % 5] + 12 * Math.floor(degree / 5))
}

export function createScore(context: BaseAudioContext) {
  const random = randomSequence(109)
  const output = context.createGain()
  output.gain.value = 0
  const limiter = context.createDynamicsCompressor()
  limiter.threshold.value = -13
  limiter.ratio.value = 3
  output.connect(limiter).connect(context.destination)

  function noise(seconds: number, decay: number) {
    const size = Math.round(seconds * context.sampleRate)
    const buffer = context.createBuffer(2, size, context.sampleRate)
    for (let channel = 0; channel < 2; channel++) {
      const data = buffer.getChannelData(channel)
      for (let i = 0; i < size; i++) {
        data[i] = (2 * random() - 1) * (1 - i / size) ** decay
      }
    }
    return buffer
  }

  const room = context.createConvolver()
  const far = context.createGain()
  room.buffer = noise(3.9, 3.3)
  far.gain.value = .58
  room.connect(far).connect(output)
  const delay = context.createDelay(1)
  const echo = context.createGain()
  delay.delayTime.value = step * 1.5
  echo.gain.value = .19
  delay.connect(echo)
  echo.connect(room)
  echo.connect(output)

  const breeze = context.createBufferSource()
  const filter = context.createBiquadFilter()
  const wind = context.createGain()
  const air = context.createBiquadFilter()
  breeze.buffer = noise(6.8, 0)
  breeze.loop = true
  air.type = 'highpass'
  air.frequency.value = 170
  filter.type = 'lowpass'
  filter.frequency.value = 610
  wind.gain.value = .037
  breeze.connect(air).connect(filter).connect(wind).connect(output)
  breeze.start()

  function tone(bus: AudioNode, hz: number, now: number, amplitude: number,
    attack: number, duration: number, detune = 0) {
    const osc = context.createOscillator()
    const gain = context.createGain()
    osc.frequency.value = hz
    osc.detune.value = detune
    gain.gain.setValueAtTime(0, now)
    gain.gain.linearRampToValueAtTime(amplitude, now + attack)
    gain.gain.exponentialRampToValueAtTime(.00001, now + duration)
    osc.connect(gain).connect(bus)
    osc.start(now)
    osc.stop(now + duration + .02)
  }

  // A short curved pitch envelope for birdsong and individual water drops.
  // The same clock works for live playback and an offline audio render.
  function call(pan: number, t: number, length: number, level: number,
    start: number, peak: number, end: number) {
    const voice = context.createOscillator()
    const gain = context.createGain()
    const position = context.createStereoPanner()
    position.pan.value = pan
    voice.frequency.setValueAtTime(start, t)
    voice.frequency.exponentialRampToValueAtTime(peak, t + .41 * length)
    voice.frequency.exponentialRampToValueAtTime(end, t + length)
    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime(level, t + .13 * length)
    gain.gain.exponentialRampToValueAtTime(.00001, t + length)
    voice.connect(gain).connect(position)
    position.connect(output)
    position.connect(room)
    voice.start(t)
    voice.stop(t + length + .01)
  }

  function birds(time: number, pan: number) {
    call(pan, time, .24, .006, 1386, 2112, 1804)
    call(pan, time + .17, .16, .0048, 1837, 1962, 1340)
    call(pan, time + .28, .32, .004, 1416, 2230, 1829)
    call(-.82 * pan, time + 1.13, .29, .0031, 1129, 1702, 1203)
    call(-.82 * pan, time + 1.32, .23, .0032, 1200, 1738, 1520)
  }

  function drop(time: number, pan: number, level: number) {
    call(pan, time, .142, level, 418, 998, 1350)
    call(pan, time, .098, level * .6, 254, 343, 497)
    call(pan * .72, time + .174, .109, level * .47, 772, 1440, 1866)
  }

  function pluck(hz: number, pan: number, gain: number, time: number, glass = false) {
    const position = context.createStereoPanner()
    position.pan.value = clamp(pan, -1, 1)
    position.connect(room)
    position.connect(delay)
    position.connect(output)
    const speed = glass ? .049 : .014
    tone(position, hz, time, gain, speed, glass ? 4.5 : 3.4)
    tone(position, hz * 2.003, time, gain * .28, speed * .7, 1.84)
    tone(position, hz * (glass ? 3.94 : 3.009), time, gain * .079, speed, 1.17)
    tone(position, hz * 4.01, time, gain * .035, .009, .62)
  }

  function strings(key: number, time: number) {
    const chord = chords[key]
    const position = context.createStereoPanner()
    position.pan.value = .19 * Math.sin(time * .29)
    position.connect(room)
    position.connect(output)
    chord.forEach((pitch, i) => {
      const amplitude = .054 / (i + 1)
      const base = frequency(pitch)
      tone(position, base, time, amplitude, 1.45, 9.9, -3.2)
      tone(position, base, time + .16, amplitude * .65, 1.62, 10.2, 3.8)
      tone(position, base * 2, time, amplitude * .22, .94, 6.8)
    })
    tone(position, frequency(chord[0] - 12), time, .04, 1.24, 8.7)
  }

  let index = 0
  let next = 0
  let last = -1
  let previous = 0
  let accent = -1
  let bell = 0

  function chime(x: number) {
    const octave = [9, 10, 12, 11, 8, 7, 6, 5]
    const pan = x * 1.6 - .8
    if (previous > .724) {
      drop(context.currentTime, pan, .045)
    }
    pluck(note(octave[bell++ % octave.length]), pan, .098, context.currentTime, true)
  }

  function update(p: number, speed: number, now = context.currentTime) {
    if (now - last < .033) {
      return
    }
    const region = p < .207 ? 0 : p < .456 ? 1 : p < .748 ? 2 : 3
    const emerge = windowed(p, .8, .831, .852, .899)
    const gust = windowed(p, .041, .078, .089, .117)
      + windowed(p, .184, .23, .257, .298) + windowed(p, .381, .443, .478, .554)
    const rush = clamp(Math.abs(speed) * 2.7 + .65 * gust + .76 * emerge)
    filter.frequency.setTargetAtTime(555 + 1510 * rush + 190 * Math.sin(now * .64), now, .22)
    const surf = smooth(.675, .782, p)
    wind.gain.setTargetAtTime(.033 + .031 * surf + .014 * Math.cos(.92 * now) + .094 * rush, now, .24)
    if (now + .09 >= next) {
      next = Math.max(now, next)
      if (index % 8 === 0) {
        strings((region + index / 8) % chords.length, next)
      }
      if (region === 0 && index % 16 === 2) {
        birds(next, index % 32 === 2 ? -.66 : .67)
      }
      const key = melodies[region][index % 16]
      if (key >= 0) {
        const pan = Math.cos(index * .723) * .39
        const strength = (.057 + .027 * random()) * (index % 4 ? .72 : 1)
        pluck(note(key), pan, strength, next, region === 2)
      }
      index++
      next += step
    }

    if (last >= 0 && previous < release.to && p >= release.to) {
      drop(now, 0, .094)
    }
    if (last >= 0 && now - accent > .48 && accents.some(point => previous < point && p >= point)) {
      const notes = region === 1 ? [5, 7, 8, 10, 12, 14] : [7, 9, 10, 12]
      notes.forEach((degree, i) => {
        pluck(note(degree), -.41 + .19 * i, .058 - .005 * i, now + .105 * i, true)
      })
      accent = now
    }
    previous = p
    last = now
  }

  return { volume: output.gain, chime, update }
}

export function createMusic(button: HTMLButtonElement) {
  let context: AudioContext | undefined
  let score: ReturnType<typeof createScore> | undefined
  let enabled = false
  let timer = 0

  function report(error: unknown) {
    enabled = false
    button.disabled = true
    button.title = button.ariaLabel = '浏览器无法播放声音'
    button.setAttribute('aria-pressed', 'false')
    console.error(error)
  }

  async function apply() {
    if (!context || !score) {
      return
    }
    const audio = context
    window.clearTimeout(timer)
    const audible = enabled && !document.hidden
    if (audible) {
      await audio.resume()
      if (!enabled || document.hidden) {
        return
      }
    }
    score.volume.setTargetAtTime(audible ? 1.08 : 0, audio.currentTime, .08)
    if (!audible) {
      timer = window.setTimeout(() => {
        audio.suspend().catch(report)
      }, 455)
    }
  }

  function setEnabled(on: boolean) {
    try {
      context ??= new AudioContext()
      score ??= createScore(context)
      enabled = on
      button.setAttribute('aria-pressed', String(enabled))
      button.title = button.ariaLabel = enabled ? '关闭声音' : '开启声音'
      apply().catch(report)
    } catch (error) {
      report(error)
    }
  }
  const visibility = () => apply().catch(report)
  document.addEventListener('visibilitychange', visibility)
  return {
    setEnabled,
    dispose() {
      document.removeEventListener('visibilitychange', visibility)
      window.clearTimeout(timer)
      context?.close().catch(report)
    },
    chime(x: number) {
      if (enabled) {
        score?.chime(x)
      }
    },
    update(p: number, speed: number) {
      if (enabled && !document.hidden) {
        score?.update(p, speed)
      }
    },
  }
}

import { fallSequence } from '../../story/autoplay'
import { descent } from '../../story/timeline'
import { END, LAND, randomSequence, type Playhead } from './timeline'

const rate = 44_100
const frequency = (n: number) => 146.832 * 2 ** (n / 12)

const landing = descent(fallSequence.end)
const tempo = fallSequence.seconds / landing

// Render to elapsed seconds instead of camera time. The camera slows at
// the catch, so a fixed playbackRate would skip or repeat the arpeggio.
export function scoreTime(t: number) {
  if (t <= 0) {
    return 0
  }
  const { start, end, seconds } = fallSequence
  if (t >= landing) {
    return seconds + (t - landing)
  }
  let a = 0
  let b = 1
  // The descending rail is monotonic. Twenty steps locate a cue within
  // one audio sample, including near the ease-in at the top.
  for (let i = 0; i < 20; i++) {
    const u = (a + b) / 2
    if (descent(start + (end - start) * u) < t) {
      a = u
    } else {
      b = u
    }
  }
  return (a + b) / 2 * seconds
}

const scoreEnd = scoreTime(END)
// Allow for the short easing at both stops. Only an actual scrub or
// reversal should replace a playing voice and start a new attack.
const resyncThreshold = .29

// The bell motif is answered by a descending arpeggio through the orrery.
// Render once, on demand, so a seek or reversal lands on the same note.
export async function renderScore() {
  const context = new OfflineAudioContext(2, Math.ceil(rate * scoreEnd), rate)
  const random = randomSequence(198)
  const mix = context.createGain()
  const volume = mix.gain
  volume.setValueAtTime(0, 0).linearRampToValueAtTime(1, .21)
  volume.setValueAtTime(1, scoreEnd - 1.38).linearRampToValueAtTime(0, scoreEnd)
  const limiter = context.createDynamicsCompressor()
  limiter.threshold.value = -12
  limiter.ratio.value = 3
  mix.connect(limiter).connect(context.destination)

  function noise(length: number, decay = 0) {
    const buffer = context.createBuffer(2, Math.round(rate * length), rate)
    for (let i = 0; i < 2; i++) {
      const data = buffer.getChannelData(i)
      for (let j = 0; j < data.length; j++) {
        data[j] = (2 * random() - 1) * Math.pow(1 - j / data.length, decay)
      }
    }
    return buffer
  }

  const hall = context.createConvolver()
  hall.buffer = noise(3.4, 3)
  const reflection = context.createGain()
  reflection.gain.value = .58
  hall.connect(reflection).connect(mix)
  const echo = context.createDelay()
  const repeat = context.createGain()
  echo.delayTime.value = .375
  repeat.gain.value = .2
  echo.connect(repeat).connect(hall)
  repeat.connect(mix)

  function tone(cue: number, hz: number, duration: number, attack: number, level: number,
    pan: number, to = hz, shimmer = false) {
    const t = scoreTime(cue)
    const release = t + duration * tempo
    const voice = context.createOscillator()
    const envelope = context.createGain()
    const stereo = context.createStereoPanner()
    stereo.pan.value = pan
    voice.frequency.setValueAtTime(hz, t).exponentialRampToValueAtTime(to, release)
    envelope.gain.setValueAtTime(0, t).linearRampToValueAtTime(level, t + attack * tempo)
      .exponentialRampToValueAtTime(.00003, release)
    voice.connect(envelope).connect(stereo)
    stereo.connect(mix)
    stereo.connect(hall)
    if (shimmer) {
      stereo.connect(echo)
    }
    voice.start(t)
    voice.stop(release)
  }

  function bell(t: number, note: number, level: number, pan: number) {
    const f = frequency(note)
    tone(t, f, 3.13, .012, level, pan, f, true)
    tone(t, f * 2.003, 1.97, .005, level * .3, pan)
    tone(t, f * 3.986, .96, .008, level * .08, pan)
  }

  const harmony = [
    [0, 7, 14, 16], [-3, 4, 9, 14], [-5, 2, 7, 11], [-8, -1, 4, 7],
    [-3, 4, 9, 12], [-5, 2, 7, 11], [-10, -3, 2, 7], [-8, -1, 4, 14],
    [-5, 2, 7, 11], [-3, 4, 9, 14], [-8, -1, 4, 7], [-5, 2, 7, 14],
    [0, 7, 12, 16], [0, 7, 14, 16],
  ]
  harmony.forEach((chord, bar) => {
    const t = bar * 2
    chord.forEach((n, i) => {
      const hz = frequency(n)
      const loud = .079 / (1 + .63 * i)
      tone(t, hz, 6.37, 1.07, loud, -.29, hz * 1.001)
      tone(t + .066, hz * .9974, 6.75, 1.23, loud * .75, .28)
      tone(t, hz * 2.001, 4.9, .95, loud * .29, .12)
    })
    tone(t, frequency(chord[0] - 12), 4.13, .37, .084, 0)
    if (t >= 6 && t < 20) {
      for (let i = 0; i < 8; i++) {
        const note = chord[[0, 2, 3, 1, 2, 3, 2, 1][i]] + 12
        bell(t + .25 * i, note, i % 4 ? .029 : .048, .52 * Math.sin(i * .76))
      }
    }
  })
  const melody = [
    [.16, 19], [.9, 21], [1.63, 26], [2.44, 28], [3.05, 26], [3.91, 21],
    [4.45, 19], [5.5, 14], [6.97, 16], [7.46, 19], [8.09, 21],
    [10.38, 16], [11.56, 19], [12.47, 21], [13, 26], [14.48, 28],
    [15.03, 31], [15.52, 28], [16, 26], [17.12, 21], [18.02, 19],
    [18.94, 16], [19.76, 14], [20.54, 19], [21.41, 21], [22.13, 16],
    [23.08, 12], [23.91, 19], [24.73, 21], [25.6, 26], [26.45, 24],
  ]
  for (const [t, n] of melody) {
    bell(t, n, .087 + .019 * random(), .42 * Math.sin(t * .64))
  }
  for (const start of [2.59, 7.9, 16.88, 20.55, 26.22]) {
    const notes = [19, 21, 26, 28, 33]
    notes.forEach((n, i) => bell(start + .082 * i, n, .064 - .006 * i, -.5 + i * .18))
  }
  // The arpeggio rises with the petals and dissolves as her feet settle.
  const petals = [12, 19, 24, 28, 31, 36]
  petals.forEach((n, i) => bell(LAND - 1.21 + .24 * i, n, .038 - .003 * i, -.53 + i * .21))

  const wind = context.createBufferSource()
  const filter = context.createBiquadFilter()
  const gusts = context.createGain()
  wind.buffer = noise(4.23)
  wind.loop = true
  filter.type = 'lowpass'
  filter.Q.value = .44
  for (const [t, hz, level] of [
    [0, 519, .041], [2.36, 740, .06], [3.48, 1760, .188], [5.16, 766, .086],
    [7.23, 1420, .17], [9, 810, .087], [11.2, 1980, .18], [13.1, 708, .125],
    [16.2, 1846, .23], [17.27, 416, .087], [19.57, 1461, .163],
    [20.83, 2272, .22], [21.42, 755, .081], [22.23, 1472, .116],
    [LAND, 908, .064], [24.38, 538, .034],
  ]) {
    const onset = scoreTime(t)
    filter.frequency.linearRampToValueAtTime(hz, onset)
    gusts.gain.linearRampToValueAtTime(level, onset)
  }
  wind.connect(filter).connect(gusts).connect(mix)
  wind.start()
  for (const moment of [4.31, 8.14, 11.97, 15.93, 20.46]) {
    tone(moment, 112, 1.4, .046, .173, 0, 39)
    tone(moment + .042, 70, 1.78, .12, .134, 0, 43)
  }
  return context.startRendering()
}

interface Voice {
  source: AudioBufferSourceNode
  volume: GainNode
  direction: number
  began: number
  offset: number
}

export class Soundtrack {
  private context?: AudioContext
  private forward?: AudioBuffer
  private reverse?: AudioBuffer
  private voice?: Voice
  private active = false

  async setEnabled(on: boolean) {
    this.active = on
    if (!on) {
      this.fade()
      return
    }
    const audio = this.context ??= new AudioContext()
    await audio.resume()
    if (!this.active) {
      return
    }
    this.chime(audio)
    this.forward ??= await renderScore()
  }

  dispose() {
    this.active = false
    this.fade()
    this.context?.close().catch(error => console.error(error))
  }

  private chime(ctx: AudioContext) {
    const now = ctx.currentTime
    const oscillator = ctx.createOscillator()
    const gain = ctx.createGain()
    oscillator.frequency.value = frequency(26)
    gain.gain.setValueAtTime(0, now).linearRampToValueAtTime(.058, now + .018)
      .exponentialRampToValueAtTime(.00002, now + .95)
    oscillator.connect(gain).connect(ctx.destination)
    oscillator.start()
    oscillator.stop(now + 1)
  }

  fade() {
    const ctx = this.context
    if (!ctx || !this.voice) {
      return
    }
    const { source, volume } = this.voice
    volume.gain.cancelScheduledValues(ctx.currentTime)
    volume.gain.setTargetAtTime(0, ctx.currentTime, .013)
    source.stop(ctx.currentTime + .09)
    this.voice = undefined
  }

  update(player: Playhead) {
    const ctx = this.context
    if (!ctx || !this.active || !this.forward || document.hidden) {
      return
    }
    if (!player.playing) {
      this.fade()
      return
    }
    const { direction, time } = player
    const cue = scoreTime(time)
    const offset = direction < 0 ? scoreEnd - cue : cue
    const now = ctx.currentTime
    if (this.voice?.direction === direction &&
      Math.abs(offset - (now - this.voice.began + this.voice.offset)) < resyncThreshold) {
      return
    }
    this.fade()
    if (direction < 0 && !this.reverse) {
      this.reverse = ctx.createBuffer(2, this.forward.length, rate)
      for (const index of [0, 1]) {
        const data = this.reverse.getChannelData(index)
        data.set(this.forward.getChannelData(index))
        data.reverse()
      }
    }
    const source = ctx.createBufferSource()
    const volume = ctx.createGain()
    source.buffer = direction < 0 ? this.reverse! : this.forward
    volume.gain.setValueAtTime(0, now).linearRampToValueAtTime(1, now + .05)
    source.connect(volume).connect(ctx.destination)
    source.start(now, offset)
    this.voice = { source, volume, direction, began: now, offset }
  }
}

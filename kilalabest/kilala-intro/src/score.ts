// A quiet music-box waltz. The last bars ring into the first, so starting
// the loop again does not cut off the decay of a note or its reflection.
const RATE = 32_000
const BEAT = .68
const BAR = BEAT * 3
const HARMONY = [
  [48, 55, 59, 64], [47, 55, 62, 67], [45, 52, 60, 64], [43, 52, 59, 64],
  [41, 48, 57, 64], [40, 48, 55, 62], [38, 45, 53, 60], [43, 50, 57, 59],
  [45, 52, 60, 64], [43, 52, 59, 64], [41, 48, 55, 64], [40, 48, 55, 62],
  [38, 45, 53, 60], [43, 50, 55, 59], [48, 55, 59, 62], [43, 50, 55, 60],
]
const MELODY = [
  [0, 76], [1, 79], [1.5, 83], [2.5, 81], [3, 79], [5, 74],
  [6, 76], [7.5, 72], [9, 71], [11, 67], [12, 69], [13, 72],
  [14, 76], [15, 74], [16.5, 67], [18, 69], [19, 72], [21, 71],
  [22.5, 74], [23.5, 76], [24, 81], [25.5, 79], [27, 76], [29, 71],
  [30, 72], [31, 76], [32, 79], [33, 74], [35, 72], [36, 69],
  [37.5, 76], [39, 74], [40, 71], [42, 72], [43, 67], [44, 64], [46, 67],
]

export async function compose() {
  const frames = Math.round(RATE * BAR * HARMONY.length)
  const ctx = new OfflineAudioContext(2, frames + RATE * 6, RATE)
  const echo = ctx.createDelay()
  echo.delayTime.value = BEAT * .75
  const reflection = ctx.createGain()
  reflection.gain.value = .15
  echo.connect(reflection).connect(ctx.destination)

  function tone(t: number, note: number, amplitude: number, length: number, pan: number,
    ratio = 1, attack = .01) {
    const voice = ctx.createOscillator()
    const envelope = ctx.createGain()
    const stereo = ctx.createStereoPanner()
    voice.frequency.value = 440 * 2 ** ((note - 69) / 12) * ratio
    envelope.gain.setValueAtTime(0, t).linearRampToValueAtTime(amplitude, t + attack)
      .exponentialRampToValueAtTime(.00001, t + length)
    stereo.pan.value = pan
    voice.connect(envelope).connect(stereo)
    stereo.connect(ctx.destination)
    stereo.connect(echo)
    voice.start(t)
    voice.stop(t + length)
  }

  HARMONY.forEach(([bass, fifth, third, upper], bar) => {
    const t = bar * BAR
    tone(t, bass, .086, 4.92, 0, 1, .17)
    tone(t, fifth, .044, 4.12, -.43, .998, .32)
    tone(t, upper, .031, 4.71, .36, 1.001, .28)
    tone(t + BEAT, third, .053, 2.28, -.19)
    tone(t + BEAT * 2, upper, .042, 2.24, .3)
    if (bar % 4 === 3) {
      tone(t + BEAT * 2.5, fifth + 12, .034, 1.84, .46)
    }
  })
  for (const [beat, note] of MELODY) {
    const t = beat * BEAT
    const pan = .31 * Math.sin(.64 * t)
    const level = beat % 3 ? .092 : .108
    tone(t, note, level, 3.48, pan)
    tone(t, note, level * .35, 2.84, -.5 * pan, 2.005)
    tone(t, note, level * .14, 1.41, -pan, 3.995)
    tone(t, note, level * .05, .54, pan, 6.82)
  }

  const score = await ctx.startRendering()
  const loop = ctx.createBuffer(2, frames, RATE)
  for (const channel of [0, 1]) {
    const data = score.getChannelData(channel)
    const result = loop.getChannelData(channel)
    result.set(data.subarray(0, frames))
    for (let i = frames; i < data.length; i++) {
      result[i - frames] += data[i]
    }
  }
  return loop
}

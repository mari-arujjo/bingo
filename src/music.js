// Músicas tema originais, tocadas na hora com Web Audio (sem arquivos de áudio).
// Também toca uma música escolhida do computador.

const hz = (m) => 440 * Math.pow(2, (m - 69) / 12)

// melodia: por compasso, lista de [passo, nota midi, duração em passos]
const playMelody = (bars, bar, s, fn) => {
  const notes = bars[bar % bars.length]
  for (const [st, n, len] of notes) if (st === s && n) fn(n, len)
}

export const THEMES = [
  {
    id: 'festa',
    name: 'Festa',
    desc: 'disco animadinha',
    bpm: 118,
    step(a, s, bar, t, sd) {
      const chords = [
        [57, 60, 64],
        [53, 57, 60],
        [55, 60, 64],
        [55, 59, 62],
      ]
      const roots = [45, 41, 48, 43]
      const c = bar % 4
      if (s % 4 === 0) a.kick(t, 0.8)
      if (s === 4 || s === 12) a.clap(t, 0.35)
      if (s % 4 === 2) a.hat(t, 0.22, true)
      else if (s % 2 === 1) a.hat(t, 0.08)
      if (s % 2 === 0) a.tone(t, hz(roots[c] + (s % 4 === 2 ? 12 : 0)), sd * 1.6, { type: 'sawtooth', gain: 0.16, cutoff: 700 })
      if (s === 2 || s === 6 || s === 10 || s === 14)
        chords[c].forEach((n) => a.tone(t, hz(n + 12), sd * 1.2, { type: 'square', gain: 0.035, cutoff: 2200 }))
      if (Math.floor(bar / 4) % 2 === 1)
        playMelody(
          [
            [[0, 76, 2], [2, 76, 2], [4, 74, 2], [6, 72, 2], [8, 74, 4], [12, 72, 2], [14, 69, 2]],
            [[0, 72, 2], [2, 72, 2], [4, 74, 2], [6, 76, 2], [8, 77, 4], [12, 76, 4]],
            [[0, 79, 2], [2, 79, 2], [4, 77, 2], [6, 76, 2], [8, 74, 4], [12, 72, 2], [14, 74, 2]],
            [[0, 74, 4], [4, 71, 2], [6, 72, 2], [8, 74, 6]],
          ],
          c,
          s,
          (n, len) => a.tone(t, hz(n), sd * len * 0.9, { type: 'triangle', gain: 0.12, vibrato: true }),
        )
    },
  },
  {
    id: 'lofi',
    name: 'Gatinho lo-fi',
    desc: 'tranquilinha',
    bpm: 78,
    step(a, s, bar, t0, sd) {
      const t = t0 + (s % 2 ? sd * 0.28 : 0) // swing
      const chords = [
        [53, 57, 60, 64],
        [52, 55, 59, 62],
        [50, 53, 57, 60],
        [48, 52, 55, 59],
      ]
      const roots = [41, 40, 38, 36]
      const c = bar % 4
      if (s === 0 || s === 7 || s === 10) a.kick(t, 0.55)
      if (s === 4 || s === 12) a.clap(t, 0.16, 1200)
      if (s % 2 === 0) a.hat(t, 0.07)
      if (s === 0) a.tone(t, hz(roots[c]), sd * 14, { type: 'sine', gain: 0.32, attack: 0.02 })
      if (s === 0 || s === 10)
        chords[c].forEach((n, i) => a.keys(t + i * 0.012, hz(n + 12), sd * (s === 0 ? 9 : 5), 0.05))
      playMelody(
        [
          [[2, 72, 2], [6, 76, 3], [12, 74, 2]],
          [[0, 71, 4], [8, 67, 2], [10, 69, 2]],
          [[4, 72, 2], [6, 69, 2], [8, 65, 6]],
          [[0, 67, 8], [12, 64, 2], [14, 67, 2]],
        ],
        c,
        s,
        (n, len) => a.keys(t, hz(n + 12), sd * len, 0.06),
      )
    },
  },
  {
    id: 'caixinha',
    name: 'Caixinha de música',
    desc: 'fofinha e delicada',
    bpm: 96,
    step(a, s, bar, t, sd) {
      const arps = [
        [60, 64, 67, 72],
        [57, 60, 64, 69],
        [53, 57, 60, 65],
        [55, 59, 62, 67],
      ]
      const order = [0, 1, 2, 3, 2, 1, 0, 1]
      const c = bar % 4
      if (s % 2 === 0) a.bell(t, hz(arps[c][order[s / 2]] + 12), 0.07)
      if (s === 0 || s === 8) a.tone(t, hz(arps[c][0] - 12), sd * 7, { type: 'sine', gain: 0.16 })
      playMelody(
        [
          [[0, 84, 4], [4, 79, 4], [8, 76, 4], [12, 79, 4]],
          [[0, 81, 6], [6, 79, 2], [8, 76, 8]],
          [[0, 77, 4], [4, 76, 4], [8, 72, 4], [12, 74, 4]],
          [[0, 74, 8], [8, 71, 4], [12, 79, 4]],
        ],
        c,
        s,
        (n) => a.bell(t, hz(n + 12), 0.1),
      )
    },
  },
  {
    id: 'quermesse',
    name: 'Quermesse',
    desc: 'clima de festa junina',
    bpm: 126,
    step(a, s, bar, t, sd) {
      const chords = [
        [55, 59, 62],
        [54, 57, 62],
        [54, 57, 62],
        [55, 59, 62],
        [55, 59, 62],
        [55, 60, 64],
        [54, 57, 62],
        [55, 59, 62],
      ]
      const roots = [43, 38, 38, 43, 43, 48, 38, 43]
      const c = bar % 8
      if (s === 0 || s === 8) {
        a.kick(t, 0.5)
        a.tone(t, hz(roots[c] + (s === 8 ? 7 : 0)), sd * 3, { type: 'triangle', gain: 0.34 })
      }
      if (s === 4 || s === 12) {
        a.hat(t, 0.14, true)
        chords[c].forEach((n) => a.tone(t, hz(n), sd * 1.4, { type: 'square', gain: 0.045, cutoff: 1800 }))
      }
      playMelody(
        [
          [[0, 74, 2], [2, 74, 2], [4, 71, 2], [6, 74, 2], [8, 79, 4], [12, 78, 2], [14, 76, 2]],
          [[0, 74, 2], [2, 73, 2], [4, 74, 2], [6, 76, 2], [8, 78, 6], [14, 74, 2]],
          [[0, 76, 2], [2, 78, 2], [4, 79, 2], [6, 78, 2], [8, 76, 4], [12, 73, 4]],
          [[0, 74, 8], [8, 71, 2], [10, 74, 2], [12, 79, 4]],
          [[0, 83, 2], [2, 81, 2], [4, 79, 2], [6, 78, 2], [8, 79, 4], [12, 71, 4]],
          [[0, 76, 2], [2, 79, 2], [4, 84, 4], [8, 83, 2], [10, 81, 2], [12, 79, 4]],
          [[0, 78, 2], [2, 79, 2], [4, 81, 4], [8, 78, 4], [12, 74, 4]],
          [[0, 79, 8]],
        ],
        c,
        s,
        (n, len) => a.accordion(t, hz(n), sd * len * 0.92),
      )
    },
  },
]

export function createMusic() {
  const Ctx = window.AudioContext || window.webkitAudioContext
  if (!Ctx) return null
  const ctx = new Ctx()
  const master = ctx.createGain()
  const duckGain = ctx.createGain()
  master.connect(duckGain).connect(ctx.destination)

  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
  const nd = noise.getChannelData(0)
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1

  let volume = 0.5
  master.gain.value = volume

  const env = (t, peak, attack, dur, release = 0.08) => {
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + attack)
    g.gain.setValueAtTime(Math.max(0.0002, peak), t + Math.max(attack, dur - release))
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + release)
    return g
  }

  const a = {
    tone(t, f, dur, { type = 'sine', gain = 0.1, attack = 0.008, cutoff, vibrato } = {}) {
      const o = ctx.createOscillator()
      o.type = type
      o.frequency.value = f
      if (vibrato) {
        const l = ctx.createOscillator()
        const lg = ctx.createGain()
        l.frequency.value = 5.5
        lg.gain.value = f * 0.006
        l.connect(lg).connect(o.frequency)
        l.start(t)
        l.stop(t + dur + 0.2)
      }
      const g = env(t, gain, attack, dur)
      let node = o
      if (cutoff) {
        const lp = ctx.createBiquadFilter()
        lp.type = 'lowpass'
        lp.frequency.value = cutoff
        node = o.connect(lp)
      }
      node.connect(g).connect(master)
      o.start(t)
      o.stop(t + dur + 0.2)
    },
    keys(t, f, dur, gain) {
      // piano elétrico suave
      a.tone(t, f, dur, { type: 'sine', gain, attack: 0.005 })
      a.tone(t, f * 2, dur * 0.5, { type: 'sine', gain: gain * 0.25, attack: 0.003 })
    },
    bell(t, f, gain) {
      const o = ctx.createOscillator()
      const o2 = ctx.createOscillator()
      o.frequency.value = f
      o2.frequency.value = f * 3.01
      const g = ctx.createGain()
      const g2 = ctx.createGain()
      g.gain.setValueAtTime(gain, t)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4)
      g2.gain.setValueAtTime(gain * 0.3, t)
      g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.35)
      o.connect(g).connect(master)
      o2.connect(g2).connect(master)
      o.start(t)
      o2.start(t)
      o.stop(t + 1.5)
      o2.stop(t + 0.4)
    },
    accordion(t, f, dur) {
      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.frequency.value = 2400
      const g = env(t, 0.07, 0.03, dur, 0.05)
      lp.connect(g).connect(master)
      ;[-6, 6].forEach((cents) => {
        const o = ctx.createOscillator()
        o.type = 'sawtooth'
        o.frequency.value = f
        o.detune.value = cents
        o.connect(lp)
        o.start(t)
        o.stop(t + dur + 0.2)
      })
    },
    kick(t, gain) {
      const o = ctx.createOscillator()
      o.frequency.setValueAtTime(150, t)
      o.frequency.exponentialRampToValueAtTime(42, t + 0.12)
      const g = ctx.createGain()
      g.gain.setValueAtTime(gain, t)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3)
      o.connect(g).connect(master)
      o.start(t)
      o.stop(t + 0.32)
    },
    noiseHit(t, gain, type, freq, decay) {
      const src = ctx.createBufferSource()
      src.buffer = noise
      const f = ctx.createBiquadFilter()
      f.type = type
      f.frequency.value = freq
      const g = ctx.createGain()
      g.gain.setValueAtTime(gain, t)
      g.gain.exponentialRampToValueAtTime(0.0001, t + decay)
      src.connect(f).connect(g).connect(master)
      src.start(t, Math.random() * 0.5)
      src.stop(t + decay + 0.02)
    },
    clap(t, gain, freq = 1600) {
      a.noiseHit(t, gain, 'bandpass', freq, 0.16)
    },
    hat(t, gain, open) {
      a.noiseHit(t, gain, 'highpass', 7000, open ? 0.12 : 0.04)
    },
  }

  let timer = null
  let theme = null
  let step = 0
  let nextTime = 0
  let fileAudio = null

  const stepDur = () => 60 / theme.bpm / 4

  const tick = () => {
    while (nextTime < ctx.currentTime + 0.15) {
      const sd = stepDur()
      theme.step(a, step % 16, Math.floor(step / 16), nextTime, sd)
      nextTime += sd
      step++
    }
  }

  const stopAll = () => {
    if (timer) clearInterval(timer)
    timer = null
    theme = null
    if (fileAudio) {
      fileAudio.pause()
      fileAudio = null
    }
  }

  const fadeIn = () => {
    master.gain.cancelScheduledValues(ctx.currentTime)
    master.gain.setValueAtTime(0.0001, ctx.currentTime)
    master.gain.exponentialRampToValueAtTime(volume || 0.0001, ctx.currentTime + 0.6)
  }

  return {
    play(id) {
      stopAll()
      if (ctx.state === 'suspended') ctx.resume()
      theme = THEMES.find((x) => x.id === id) || null
      if (!theme) return
      step = 0
      nextTime = ctx.currentTime + 0.08
      fadeIn()
      tick()
      timer = setInterval(tick, 25)
    },
    playFile(url) {
      stopAll()
      fileAudio = new Audio(url)
      fileAudio.loop = true
      fileAudio.volume = volume
      fileAudio.play().catch(() => {})
    },
    stop: stopAll,
    setVolume(v) {
      volume = v
      master.gain.setTargetAtTime(v || 0.0001, ctx.currentTime, 0.05)
      if (fileAudio) fileAudio.volume = v
    },
    // abaixa a música enquanto a voz canta o número
    duck(seconds = 2.2) {
      const now = ctx.currentTime
      duckGain.gain.cancelScheduledValues(now)
      duckGain.gain.setTargetAtTime(0.25, now, 0.08)
      duckGain.gain.setTargetAtTime(1, now + seconds, 0.4)
      if (fileAudio) {
        const f = fileAudio
        f.volume = volume * 0.25
        setTimeout(() => {
          if (fileAudio === f) f.volume = volume
        }, seconds * 1000)
      }
    },
  }
}

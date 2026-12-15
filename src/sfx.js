// Sons gerados na hora com Web Audio (sem arquivos de áudio).
export function createSfx() {
  const Ctx = window.AudioContext || window.webkitAudioContext
  if (!Ctx) return null
  const ctx = new Ctx()

  const noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.05), ctx.sampleRate)
  const data = noise.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length)

  let lastClick = 0

  return {
    resume() {
      if (ctx.state === 'suspended') ctx.resume()
    },
    // "toc" de bolinha batendo na gaiola
    click(intensity = 1) {
      const now = ctx.currentTime
      if (now - lastClick < 0.03) return
      lastClick = now
      const src = ctx.createBufferSource()
      src.buffer = noise
      const bp = ctx.createBiquadFilter()
      bp.type = 'bandpass'
      bp.frequency.value = 1600 + Math.random() * 2600
      bp.Q.value = 6
      const g = ctx.createGain()
      const v = Math.min(0.35, 0.08 + 0.25 * intensity)
      g.gain.setValueAtTime(v, now)
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.045)
      src.connect(bp).connect(g).connect(ctx.destination)
      src.start(now)
      src.stop(now + 0.06)
    },
    // "plim" quando a bolinha sai
    ding() {
      const now = ctx.currentTime
      ;[1046.5, 1568, 2093].forEach((f, i) => {
        const o = ctx.createOscillator()
        o.type = 'sine'
        o.frequency.value = f
        const g = ctx.createGain()
        const t = now + i * 0.07
        g.gain.setValueAtTime(0.0001, t)
        g.gain.exponentialRampToValueAtTime(0.18 / (i + 1), t + 0.01)
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1)
        o.connect(g).connect(ctx.destination)
        o.start(t)
        o.stop(t + 1.2)
      })
    },
    // comemoração do BINGO!: cornetinha de festa, fanfarra, aplausos e gritinhos da torcida
    cheer() {
      const now = ctx.currentTime + 0.02
      const out = ctx.createGain()
      out.gain.value = 0.9
      out.connect(ctx.destination)

      // nota "de metal": dente-de-serra filtrado
      const brass = (t, f, dur, gain = 0.09) => {
        const o = ctx.createOscillator()
        o.type = 'sawtooth'
        o.frequency.value = f
        const lp = ctx.createBiquadFilter()
        lp.type = 'lowpass'
        lp.frequency.setValueAtTime(900, t)
        lp.frequency.linearRampToValueAtTime(3200, t + 0.06)
        lp.frequency.exponentialRampToValueAtTime(1400, t + dur)
        const g = ctx.createGain()
        g.gain.setValueAtTime(0.0001, t)
        g.gain.exponentialRampToValueAtTime(gain, t + 0.03)
        g.gain.setValueAtTime(gain, t + dur * 0.7)
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
        o.connect(lp).connect(g).connect(out)
        o.start(t)
        o.stop(t + dur + 0.05)
      }

      // cornetinha de aniversário: "fuuu-fuuuu!" subindo
      ;[0, 0.32].forEach((d, i) => {
        const t = now + d
        const o = ctx.createOscillator()
        o.type = 'square'
        o.frequency.setValueAtTime(380, t)
        o.frequency.exponentialRampToValueAtTime(i ? 720 : 560, t + 0.22)
        const lp = ctx.createBiquadFilter()
        lp.type = 'lowpass'
        lp.frequency.value = 1800
        const g = ctx.createGain()
        g.gain.setValueAtTime(0.0001, t)
        g.gain.exponentialRampToValueAtTime(0.07, t + 0.02)
        g.gain.setValueAtTime(0.07, t + (i ? 0.38 : 0.2))
        g.gain.exponentialRampToValueAtTime(0.0001, t + (i ? 0.48 : 0.26))
        o.connect(lp).connect(g).connect(out)
        o.start(t)
        o.stop(t + 0.5)
      })

      // fanfarra: tá-tá-tá-tãããã
      const f0 = now + 0.75
      const C5 = 523.25, E5 = 659.25, G5 = 783.99, C6 = 1046.5
      brass(f0, G5 * 0.5, 0.14)
      brass(f0 + 0.15, C5, 0.14)
      brass(f0 + 0.3, E5, 0.14)
      ;[C5, E5, G5, C6].forEach((f) => brass(f0 + 0.45, f, 1.5, 0.05))

      // brilhinho de sininhos por cima
      ;[2093, 2637, 3136, 4186].forEach((f, i) => {
        const t = f0 + 0.45 + i * 0.06
        const o = ctx.createOscillator()
        o.type = 'sine'
        o.frequency.value = f
        const g = ctx.createGain()
        g.gain.setValueAtTime(0.0001, t)
        g.gain.exponentialRampToValueAtTime(0.05, t + 0.01)
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9)
        o.connect(g).connect(out)
        o.start(t)
        o.stop(t + 1)
      })

      // torcida: ruído filtrado que cresce e some
      const len = 3.2
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * len), ctx.sampleRate)
      const d = buf.getChannelData(0)
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
      const crowd = ctx.createBufferSource()
      crowd.buffer = buf
      const bp = ctx.createBiquadFilter()
      bp.type = 'bandpass'
      bp.frequency.value = 1100
      bp.Q.value = 0.7
      const cg = ctx.createGain()
      cg.gain.setValueAtTime(0.0001, now + 0.5)
      cg.gain.exponentialRampToValueAtTime(0.06, now + 1.2)
      cg.gain.setValueAtTime(0.06, now + 2.3)
      cg.gain.exponentialRampToValueAtTime(0.0001, now + 3.6)
      crowd.connect(bp).connect(cg).connect(out)
      crowd.start(now + 0.5)
      crowd.stop(now + 3.7)

      // palmas espalhadas
      for (let i = 0; i < 34; i++) {
        const t = now + 0.6 + Math.random() * 2.6
        const src = ctx.createBufferSource()
        src.buffer = noise
        const hp = ctx.createBiquadFilter()
        hp.type = 'bandpass'
        hp.frequency.value = 1200 + Math.random() * 1400
        hp.Q.value = 1.2
        const g = ctx.createGain()
        const v = 0.06 + Math.random() * 0.08
        g.gain.setValueAtTime(v, t)
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04)
        src.connect(hp).connect(g).connect(out)
        src.start(t)
        src.stop(t + 0.05)
      }

      // "uhuuu!": assobios subindo
      ;[1.0, 1.6, 2.3].forEach((d2, i) => {
        const t = now + d2
        const o = ctx.createOscillator()
        o.type = 'sine'
        o.frequency.setValueAtTime(900 + i * 150, t)
        o.frequency.exponentialRampToValueAtTime(2200 + i * 200, t + 0.35)
        o.frequency.exponentialRampToValueAtTime(1500, t + 0.6)
        const g = ctx.createGain()
        g.gain.setValueAtTime(0.0001, t)
        g.gain.exponentialRampToValueAtTime(0.03, t + 0.05)
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6)
        o.connect(g).connect(out)
        o.start(t)
        o.stop(t + 0.65)
      })
    },
  }
}

// ---------- voz ----------
const FEMALE =
  /(maria|francisca|thalita|luciana|leila|brenda|yara|manuela|giovanna|let[ií]cia|raquel|joana|catarina|fernanda|in[eê]s|vit[oó]ria|camila|fem|google portugu)/i
const MALE =
  /(daniel|ant[oô]nio|duarte|felipe|j[uú]lio|f[aá]bio|humberto|nicolau|val[eé]rio|donato|cristiano|thiago|\bmale\b|masculin)/i

export function ptVoices() {
  if (!('speechSynthesis' in window)) return []
  return window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang && v.lang.toLowerCase().replace('_', '-').startsWith('pt'))
}

export const isFemale = (v) => FEMALE.test(v.name) && !MALE.test(v.name)

// melhor voz feminina disponível: pt-BR primeiro, vozes "naturais" (Edge) ou do Google
export function bestFemale(voices) {
  const fem = voices.filter(isFemale)
  const br = fem.filter((v) => /br/i.test(v.lang))
  const pool = br.length ? br : fem
  return (
    pool.find((v) => /online|natural|neural/i.test(v.name)) ||
    pool.find((v) => /google/i.test(v.name)) ||
    pool[0] ||
    null
  )
}

export function speak(text, voiceURI) {
  if (!('speechSynthesis' in window)) return
  const voices = ptVoices()
  const v = voices.find((x) => x.voiceURI === voiceURI) || bestFemale(voices) || voices[0]
  const u = new SpeechSynthesisUtterance(text)
  u.lang = v ? v.lang : 'pt-BR'
  if (v) u.voice = v
  u.rate = 0.92
  // se não achou voz feminina no aparelho, afina a que tiver
  u.pitch = v && isFemale(v) ? 1.05 : 1.45
  // avisa a bonequinha da Mari pra ela falar no microfone
  const avisar = (v) => window.dispatchEvent(new CustomEvent('bingo-voz', { detail: v }))
  u.onstart = () => {
    avisar(true)
    // o Chrome às vezes não dispara o "onend": confere sozinho quando a fala acabou
    clearInterval(vigia)
    vigia = setInterval(() => {
      if (!window.speechSynthesis.speaking) {
        clearInterval(vigia)
        avisar(false)
      }
    }, 300)
  }
  u.onend = u.onerror = () => {
    clearInterval(vigia)
    avisar(false)
  }
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(u)
}
let vigia = null

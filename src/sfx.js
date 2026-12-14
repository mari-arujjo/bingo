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
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(u)
}

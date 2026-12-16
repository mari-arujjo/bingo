import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Cage from './components/Cage.jsx'
import Decor from './components/Decor.jsx'
import Cat from './components/Cat.jsx'
import Mari from './components/Mari.jsx'
import TabbyCat from './components/TabbyCat.jsx'
import { bestFemale, createSfx, isFemale, ptVoices, speak } from './sfx.js'
import { THEMES, createMusic } from './music.js'

const STORAGE = 'bingo-da-mari-v1'
const SETTINGS = 'bingo-da-mari-ajustes'
const LETTERS = 'BINGO'
const MIN_N = 5
const MAX_N = 300

const letterOf = (n, max) => (max === 75 ? LETTERS[Math.floor((n - 1) / 15)] : '')
const labelOf = (n, max) => {
  const l = letterOf(n, max)
  return l ? `${l}, ${n}` : `${n}`
}

// tablet/celular: tela até 1100px ou tela de toque. Lá a gente tira o brilho de fundo,
// a bonequinha andando e os gatinhos (fica só o rosa do painel), porque animação demais trava.
const LITE_QUERY = '(max-width: 1100px), (pointer: coarse)'
function useMedia(query) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}

function pickRandom(arr) {
  const a = new Uint32Array(1)
  crypto.getRandomValues(a)
  return arr[a[0] % arr.length]
}

function load() {
  try {
    const v = JSON.parse(localStorage.getItem(STORAGE))
    if (v && Number.isInteger(v.max) && v.max >= MIN_N && v.max <= MAX_N && Array.isArray(v.drawn)) return v
  } catch {
    /* sem jogo salvo */
  }
  return { max: 75, drawn: [] }
}

function loadSettings() {
  const def = { soundOn: true, voiceOn: true, voiceURI: '', autoSecs: 8, music: '', musicVol: 0.5 }
  try {
    return { ...def, ...JSON.parse(localStorage.getItem(SETTINGS)) }
  } catch {
    return def
  }
}

function Board({ max, drawn, last }) {
  const set = useMemo(() => new Set(drawn), [drawn])
  const rows = []
  if (max === 75) {
    for (let r = 0; r < 5; r++) rows.push({ tag: LETTERS[r], nums: Array.from({ length: 15 }, (_, i) => r * 15 + i + 1) })
  } else {
    for (let start = 1; start <= max; start += 10)
      rows.push({ tag: null, nums: Array.from({ length: Math.min(10, max - start + 1) }, (_, i) => start + i) })
  }
  return (
    <div className={`board ${max === 75 ? 'board-75' : 'board-grid'}`}>
      <span className="tape tape-a" />
      <span className="tape tape-b" />
      {rows.map((row, ri) => (
        <div className="board-row" key={ri}>
          {row.tag && <span className="board-tag">{row.tag}</span>}
          {row.nums.map((n) => (
            <div key={n} className={`hole${set.has(n) ? ' on' : ''}${n === last ? ' last' : ''}`}>
              <span>{n}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

const shortVoice = (v) =>
  v
    ? v.name
        .replace(/^Microsoft /, '')
        .replace(/ - .*$/, '')
        .replace(/\s*\(.*\)\s*/, ' ')
        .replace(/ Online.*$/, '')
        .trim()
    : 'sem voz'

// cronômetro da próxima bolinha (anel que vai esvaziando)
function Timer({ secs, nextAt, countdown, spinning }) {
  const R = 46
  const C = 2 * Math.PI * R
  const urgent = countdown != null && countdown <= 3
  return (
    <div className={`timer${urgent ? ' urgent' : ''}${spinning ? ' spinning' : ''}`}>
      <div className="timer-ring">
        <svg viewBox="0 0 110 110">
          <circle cx="55" cy="55" r={R} className="timer-track" />
          {nextAt ? (
            <circle
              key={nextAt}
              cx="55"
              cy="55"
              r={R}
              className="timer-fill"
              style={{ strokeDasharray: C, '--c': C, animationDuration: `${secs}s` }}
            />
          ) : (
            <circle cx="55" cy="55" r={R} className="timer-fill full" style={{ strokeDasharray: C }} />
          )}
        </svg>
        <div className="timer-num">{spinning || countdown == null ? '…' : countdown}</div>
      </div>
      <p className="timer-label">{spinning || countdown == null ? 'girando!' : 'próxima bolinha em'}</p>
    </div>
  )
}

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 2.5,
        dur: 2.8 + Math.random() * 2.5,
        color: ['#e2589b', '#f6bdd5', '#c9c9d1', '#d9a93c', '#ffffff', '#b3306f'][i % 6],
        rot: Math.random() * 360,
        w: 6 + Math.random() * 8,
      })),
    [],
  )
  // explosão: sai dos cantos de baixo, sobe em leque e cai
  const burst = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => {
        const side = i % 2 ? 1 : -1
        return {
          side,
          dx: side * -(10 + Math.random() * 45),
          dy: -(45 + Math.random() * 45),
          delay: Math.random() * 0.25,
          dur: 2.2 + Math.random() * 1.2,
          color: ['#e2589b', '#f6bdd5', '#d9a93c', '#ffffff', '#b3306f', '#c9c9d1'][i % 6],
          spin: (Math.random() < 0.5 ? -1 : 1) * (360 + Math.random() * 720),
          w: 7 + Math.random() * 8,
          round: i % 5 === 0,
        }
      }),
    [],
  )
  return (
    <div className="confetti">
      {burst.map((p, i) => (
        <b
          key={`b${i}`}
          className="burst"
          style={{
            [p.side < 0 ? 'left' : 'right']: '-10px',
            background: p.color,
            width: p.w,
            height: p.round ? p.w : p.w * 0.45,
            borderRadius: p.round ? '50%' : 2,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
            '--dx': `${p.dx}vw`,
            '--dy': `${p.dy}vh`,
            '--spin': `${p.spin}deg`,
          }}
        />
      ))}
      {pieces.map((p, i) => (
        <i
          key={i}
          style={{
            left: `${p.left}%`,
            background: p.color,
            width: p.w,
            height: p.w * 0.45,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
            transform: `rotate(${p.rot}deg)`,
          }}
        />
      ))}
    </div>
  )
}

export default function App() {
  const lite = useMedia(LITE_QUERY)
  // o globo é um desenho animado o tempo todo: só aparece com tela de 900px pra cima
  const noCage = useMedia('(max-width: 899.98px)')
  const [game, setGame] = useState(load)
  const [spinning, setSpinning] = useState(false)
  const [revealKey, setRevealKey] = useState(0)
  const [settings, setSettings] = useState(loadSettings)
  const { soundOn, voiceOn, voiceURI, autoSecs } = settings
  const set = (patch) => setSettings((s) => ({ ...s, ...patch }))
  const [bingo, setBingo] = useState(false)
  const bingoRef = useRef(false)
  bingoRef.current = bingo
  const [panel, setPanel] = useState(false)
  const [qty, setQty] = useState(() => String(load().max))
  const [voices, setVoices] = useState([])
  const [auto, setAuto] = useState(false)
  const [nextAt, setNextAt] = useState(null)
  const [now, setNow] = useState(Date.now())
  // ---------- música tema ----------
  const music = useRef(null)
  const [playing, setPlaying] = useState('')
  const [fileName, setFileName] = useState('')
  const [musicMenu, setMusicMenu] = useState(false)
  const musicMenuRef = useRef(null)
  const fileRef = useRef(null)
  const getMusic = () => {
    if (!music.current) {
      music.current = createMusic()
      music.current?.setVolume(settings.musicVol)
    }
    return music.current
  }
  const chooseMusic = (id) => {
    const m = getMusic()
    if (!m) return
    if (!id) m.stop()
    else m.play(id)
    setPlaying(id)
    set({ music: id })
  }
  const chooseFile = (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    getMusic()?.playFile(URL.createObjectURL(file))
    setPlaying('file')
    setFileName(file.name.replace(/\.[^.]+$/, ''))
  }
  // o navegador só deixa tocar som depois de um clique: retoma a música salva no primeiro toque
  useEffect(() => {
    if (!settings.music) return
    const start = () => {
      if (!music.current && THEMES.some((t) => t.id === settings.music)) {
        getMusic()?.play(settings.music)
        setPlaying(settings.music)
      }
    }
    window.addEventListener('pointerdown', start, { once: true })
    return () => window.removeEventListener('pointerdown', start)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => {
    if (!musicMenu) return
    const close = (e) => musicMenuRef.current && !musicMenuRef.current.contains(e.target) && setMusicMenu(false)
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [musicMenu])
  const playingName = playing === 'file' ? fileName : THEMES.find((t) => t.id === playing)?.name

  const [voiceMenu, setVoiceMenu] = useState(false)
  const voiceMenuRef = useRef(null)
  useEffect(() => {
    if (!voiceMenu) return
    const close = (e) => voiceMenuRef.current && !voiceMenuRef.current.contains(e.target) && setVoiceMenu(false)
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [voiceMenu])
  const pending = useRef(null)
  const sfx = useRef(null)
  const spinningRef = useRef(false)

  const { max, drawn } = game
  const last = drawn.length ? drawn[drawn.length - 1] : null
  const remaining = useMemo(() => {
    const set = new Set(drawn)
    return Array.from({ length: max }, (_, i) => i + 1).filter((n) => !set.has(n))
  }, [drawn, max])

  useEffect(() => {
    localStorage.setItem(STORAGE, JSON.stringify(game))
  }, [game])
  useEffect(() => {
    localStorage.setItem(SETTINGS, JSON.stringify(settings))
  }, [settings])

  // vozes do navegador chegam depois do carregamento
  useEffect(() => {
    if (!('speechSynthesis' in window)) return
    const loadVoices = () => setVoices(ptVoices())
    loadVoices()
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices)
    return () => window.speechSynthesis.removeEventListener('voiceschanged', loadVoices)
  }, [])
  const currentVoice = voices.find((v) => v.voiceURI === voiceURI) || bestFemale(voices) || voices[0]

  const spin = useCallback(() => {
    if (spinningRef.current || remaining.length === 0) return
    if (!sfx.current) sfx.current = createSfx()
    sfx.current?.resume()
    pending.current = pickRandom(remaining)
    spinningRef.current = true
    setSpinning(true)
  }, [remaining])

  const onReleased = useCallback(() => {
    const n = pending.current
    pending.current = null
    spinningRef.current = false
    setSpinning(false)
    if (n == null) return
    setGame((g) => ({ ...g, drawn: [...g.drawn, n] }))
    setRevealKey((k) => k + 1)
    if (soundOn) sfx.current?.ding()
    if (voiceOn) {
      music.current?.duck(2.6)
      setTimeout(() => speak(labelOf(n, max), voiceURI), 350)
    }
  }, [soundOn, voiceOn, voiceURI, max])

  // sem o globo (celular) ninguém avisa que a bolinha saiu: solta depois de um tempinho
  useEffect(() => {
    if (!spinning || !noCage) return
    const t = setTimeout(onReleased, 700)
    return () => clearTimeout(t)
  }, [spinning, noCage, onReleased])

  // ---------- automático ----------
  const spinRef = useRef(spin)
  spinRef.current = spin
  useEffect(() => {
    if (auto && remaining.length === 0) setAuto(false)
    if (!auto || spinning || bingo || remaining.length === 0) {
      setNextAt(null)
      return
    }
    const ms = Math.max(1, autoSecs) * 1000
    setNow(Date.now())
    setNextAt(Date.now() + ms)
    const t = setTimeout(() => spinRef.current(), ms)
    return () => clearTimeout(t)
  }, [auto, spinning, bingo, remaining.length, autoSecs])
  useEffect(() => {
    if (!nextAt) return
    const i = setInterval(() => setNow(Date.now()), 200)
    return () => clearInterval(i)
  }, [nextAt])
  const countdown = nextAt ? Math.max(0, Math.ceil((nextAt - now) / 1000)) : null

  const toggleAuto = () => {
    if (auto) return setAuto(false)
    setAuto(true)
    spin()
  }

  const onClack = useCallback((v) => soundOn && sfx.current?.click(v), [soundOn])

  // abre a tela de BINGO! com som de festa (o confete vem junto com a tela)
  const openBingo = useCallback(() => {
    setBingo(true)
    if (!soundOn) return
    if (!sfx.current) sfx.current = createSfx()
    sfx.current?.resume()
    sfx.current?.cheer()
    music.current?.duck(4)
  }, [soundOn])

  useEffect(() => {
    const onKey = (e) => {
      if (e.repeat) return
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault()
        spin()
      }
      if (e.code === 'Escape') setBingo(false)
      // Shift abre o BINGO! (e fecha, se já estiver aberto)
      if (e.key === 'Shift') {
        if (bingoRef.current) setBingo(false)
        else openBingo()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [spin, openBingo])

  const newGame = (newMax = max) => {
    if (drawn.length && !window.confirm('Começar um jogo novo? Os números sorteados vão ser apagados.')) return
    setAuto(false)
    setGame({ max: newMax, drawn: [] })
    setQty(String(newMax))
    setRevealKey(0)
  }
  const applyQty = () => {
    const n = Math.round(Number(qty))
    if (!Number.isFinite(n) || n < MIN_N || n > MAX_N) {
      window.alert(`Escolhe um número entre ${MIN_N} e ${MAX_N}.`)
      return
    }
    if (n === max && !drawn.length) return
    newGame(n)
  }
  const undo = () => {
    if (!last || spinning) return
    setAuto(false)
    if (!window.confirm(`Devolver o ${labelOf(last, max).replace(',', '')} pro globo?`)) return
    setGame((g) => ({ ...g, drawn: g.drawn.slice(0, -1) }))
  }
  const fullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen()
    else document.documentElement.requestFullscreen?.()
  }

  const history = drawn.slice(-9, -1).reverse()

  return (
    <>
      <Decor bingo={bingo} lite={lite} />
      {!lite && <Mari />}
      <main className="app">
        <section className="left">
          {!noCage && (
            <div className="cage-wrap">
              <Cage spinning={spinning} ballCount={remaining.length} max={max} onReleased={onReleased} onClack={onClack} />
            </div>
          )}
          <button className="btn-spin" onClick={spin} disabled={spinning || remaining.length === 0}>
            {remaining.length === 0 ? 'acabou!' : spinning ? 'girando...' : 'girar!'}
          </button>
          <div className="auto-row">
            <button className={`btn-auto${auto ? ' on' : ''}`} onClick={toggleAuto} disabled={!auto && (spinning || remaining.length === 0)}>
              {auto ? '⏸ pausar automático' : '▶ automático'}
            </button>
            <label className="auto-secs">
              a cada
              <input
                type="number"
                min="1"
                max="600"
                value={autoSecs}
                onChange={(e) => set({ autoSecs: Math.min(600, Math.max(1, Number(e.target.value) || 1)) })}
              />
              s
            </label>
          </div>
          <p className="hint">
            {auto ? (countdown != null ? `próxima bolinha em ${countdown}s` : 'girando...') : 'ou aperta espaço'}
          </p>
        </section>

        <section className="right">
          <div className="now-row">
            <div className="reveal-card">
              <span className="tape tape-c" />
              {!lite && <TabbyCat white doze wakeKey={revealKey} className="cat-lick" />}
              <p className="reveal-label">{last ? 'saiu o...' : 'bora começar?'}</p>
              {last ? (
                <div key={revealKey} className={`big-ball${revealKey ? ' pop' : ''}`}>
                  <div className="big-ball-face">
                    {letterOf(last, max) && <small>{letterOf(last, max)}</small>}
                    <b>{last}</b>
                  </div>
                </div>
              ) : (
                <div className="big-ball empty">
                  <div className="big-ball-face">
                    <b>?</b>
                  </div>
                </div>
              )}
              <p className="count">
                {drawn.length} de {max} · faltam {remaining.length}
              </p>
            </div>

            <div className="history">
              <p className="history-label">anteriores</p>
              <div className="history-balls">
                {history.length === 0 && <span className="history-empty">nenhum ainda</span>}
                {history.map((n) => (
                  <div key={n} className="mini-ball">
                    {letterOf(n, max) && <small>{letterOf(n, max)}</small>}
                    {n}
                  </div>
                ))}
              </div>
              {auto && <Timer secs={Math.max(1, autoSecs)} nextAt={nextAt} countdown={countdown} spinning={spinning} />}
              {/* gato rosa fica do lado do botão (e não preso no painel), assim nunca cobre o BINGO! */}
              <div className="bingo-row">
                <button className="btn-bingo" onClick={openBingo} title="atalho: Shift">
                  BINGO!
                </button>
                <Cat variant="peek" fill="#fbe0ec" className="board-cat" />
              </div>
            </div>
          </div>

          <Board max={max} drawn={drawn} last={last} />

          <div className="toolbar">
            <button onClick={() => set({ soundOn: !soundOn })}>{soundOn ? '🔊 som' : '🔇 som'}</button>
            <button onClick={() => set({ voiceOn: !voiceOn })}>{voiceOn ? '🗣️ voz' : '🤐 voz'}</button>
            <div className="voice-pick" ref={musicMenuRef}>
              <button className={musicMenu || playing ? 'active' : ''} onClick={() => setMusicMenu((v) => !v)}>
                🎵 {playingName || 'música'} ▾
              </button>
              {musicMenu && (
                <div className="voice-menu music-menu">
                  <p>música tema</p>
                  <button className={!playing ? 'active' : ''} onClick={() => chooseMusic('')}>
                    <span>✕</span> sem música
                  </button>
                  {THEMES.map((t) => (
                    <button key={t.id} className={playing === t.id ? 'active' : ''} onClick={() => chooseMusic(t.id)}>
                      <span>{playing === t.id ? '♪' : '▶'}</span> {t.name} <small>{t.desc}</small>
                    </button>
                  ))}
                  <button className={playing === 'file' ? 'active' : ''} onClick={() => fileRef.current?.click()}>
                    <span>📁</span> {playing === 'file' ? fileName : 'música do computador…'}
                  </button>
                  <input ref={fileRef} type="file" accept="audio/*" hidden onChange={chooseFile} />
                  <label className="music-vol">
                    volume
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={settings.musicVol}
                      onChange={(e) => {
                        const v = Number(e.target.value)
                        set({ musicVol: v })
                        music.current?.setVolume(v)
                      }}
                    />
                  </label>
                  <small>As músicas são originais, feitas pelo próprio app. A música abaixa sozinha quando a voz fala o número.</small>
                </div>
              )}
            </div>
            <div className="voice-pick" ref={voiceMenuRef}>
              <button className={voiceMenu ? 'active' : ''} onClick={() => setVoiceMenu((v) => !v)}>
                👩 {shortVoice(currentVoice)} ▾
              </button>
              {voiceMenu && (
                <div className="voice-menu">
                  <p>quem canta os números?</p>
                  {voices.length === 0 && <small>Este navegador não tem voz em português.</small>}
                  {voices.map((v) => (
                    <button
                      key={v.voiceURI}
                      className={v.voiceURI === currentVoice?.voiceURI ? 'active' : ''}
                      onClick={() => {
                        set({ voiceURI: v.voiceURI, voiceOn: true })
                        speak(`Oi! Eu sou a voz do bingo. ${max === 75 ? 'B, 12!' : '12!'}`, v.voiceURI)
                      }}
                    >
                      <span>{isFemale(v) ? '♀' : '·'}</span> {shortVoice(v)} <small>{v.lang}</small>
                    </button>
                  ))}
                  <small>toca numa voz pra ouvir e escolher</small>
                </div>
              )}
            </div>
            <button className={panel ? 'active' : ''} onClick={() => setPanel((v) => !v)}>
              ⚙ ajustes
            </button>
            <button onClick={undo} disabled={!last || spinning}>
              ↩ desfazer
            </button>
            <button onClick={() => newGame()} disabled={spinning}>
              ✕ jogo novo
            </button>
            <button onClick={fullscreen}>⛶ tela cheia</button>
          </div>

          {panel && (
            <div className="settings">
              <span className="tape tape-c" />
              <div className="settings-block">
                <p className="settings-title">quantos números?</p>
                <div className="settings-line">
                  <input
                    type="number"
                    min={MIN_N}
                    max={MAX_N}
                    value={qty}
                    onChange={(e) => setQty(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && applyQty()}
                  />
                  {[50, 75, 90, 100].map((n) => (
                    <button key={n} className={String(n) === qty ? 'active' : ''} onClick={() => setQty(String(n))}>
                      {n}
                    </button>
                  ))}
                  <button className="primary" onClick={applyQty} disabled={spinning}>
                    começar jogo com {qty || '?'}
                  </button>
                </div>
                <small>
                  de {MIN_N} a {MAX_N}. Com 75, a cartela usa as letras B-I-N-G-O. Mudar começa um jogo novo.
                </small>
              </div>

              <div className="settings-block">
                <p className="settings-title">voz</p>
                {voices.length ? (
                  <div className="settings-line">
                    <select value={currentVoice?.voiceURI || ''} onChange={(e) => set({ voiceURI: e.target.value })}>
                      {voices.map((v) => (
                        <option key={v.voiceURI} value={v.voiceURI}>
                          {isFemale(v) ? '♀ ' : ''}
                          {v.name.replace(/^Microsoft /, '').replace(/ - .*$/, '')} ({v.lang})
                        </option>
                      ))}
                    </select>
                    <button onClick={() => speak('Oi! Vamos jogar bingo? B, 12!', currentVoice?.voiceURI)}>▶ testar</button>
                  </div>
                ) : (
                  <small>Este navegador não tem voz em português.</small>
                )}
                <small>As vozes com ♀ são femininas. Quais aparecem depende do navegador: no Edge tem as mais naturais (Francisca, Thalita).</small>
              </div>
            </div>
          )}
        </section>
      </main>

      {bingo && (
        <div className="bingo-overlay" onClick={() => setBingo(false)}>
          <Confetti />
          <div className="bingo-card">
            <h2>BINGO!!!</h2>
            <p>confere a cartela aí 👀</p>
            <small>toca em qualquer lugar (ou Shift) pra voltar</small>
          </div>
        </div>
      )}
    </>
  )
}

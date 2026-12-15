import { useEffect, useLayoutEffect, useRef, useState } from 'react'

// Bonequinha da Mari no mesmo estilo rabisco dos gatinhos, de apresentadora do bingo:
// cabelo cacheado escuro, chapéu de festa rosa, blusinha branca, jardineira jeans, microfone
// numa mão e uma bolinha de bingo na outra. Quando a voz canta o número, ela para e fala no microfone.
const INK = '#1d1a1a'
const PINK = '#e2589b'
const DENIM = '#8fb3d9'
const SKIN = '#ecbf9c'
const HAIR = '#3b2621'
const MIC = '#4a4650'

function Mic({ x, y, angle }) {
  // microfone de mão: cabo preto e cabeça de grade, apontando pra cima no ângulo dado
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d="M-2 0 L2 0 L1.5 14 L-1.5 14 Z" fill={INK} strokeWidth="2" />
      <circle cx="0" cy="-4" r="5.5" fill={MIC} strokeWidth="2.2" />
      <path d="M-3.5 -6 L3.5 -6 M-4 -3 L4 -3 M-2 -8.5 L2 -8.5" stroke="#9c97a3" strokeWidth="1.2" />
      <path d="M-2.5 0.5 L2.5 0.5" stroke={PINK} strokeWidth="2" />
    </g>
  )
}

function Parts() {
  return (
    <>
      {/* cabelo de trás: ondulado, cheio, terminando no ombro */}
      <path
        d="M30 54 Q26 22 60 18 Q94 22 90 54 Q101 62 96 74 Q103 84 95 92 Q89 98 83 92 Q77 97 71 91 L49 91 Q43 97 37 92 Q31 98 25 92 Q17 84 24 74 Q19 62 30 54 Z"
        fill={HAIR}
      />
      <path
        d="M27 62 Q31 66 27 71 M24 79 Q29 83 25 88 M93 62 Q89 66 93 71 M96 79 Q91 83 95 88 M33 86 Q36 89 34 91 M87 86 Q84 89 86 91"
        stroke="#6b4a3f"
        strokeWidth="2.3"
      />

      {/* pescoço */}
      <path d="M55 80 L55 92 L65 92 L65 80" fill={SKIN} />

      {/* braço esquerdo com a bolinha de bingo (balança andando) */}
      <g className="mari-arm mari-arm-l">
        <path d="M40 96 Q29 110 30 126 Q34 130 37 126 Q37 112 44 102 Z" fill={SKIN} />
        <circle cx="31" cy="134" r="7.5" fill={PINK} strokeWidth="2.5" />
        <circle cx="31" cy="134" r="4" fill="#fffdf8" strokeWidth="1.2" />
        <path d="M29.5 132.5 L32.5 132.5 L30.5 136" strokeWidth="1.2" />
        <circle cx="33" cy="127" r="3.8" fill={SKIN} strokeWidth="2.5" />
      </g>

      {/* braço direito andando: microfone abaixado na mão */}
      <g className="mari-arm mari-arm-r mari-mic-down">
        <path d="M80 96 Q91 110 90 124 Q86 128 83 124 Q83 112 76 102 Z" fill={SKIN} />
        <Mic x={87} y={118} angle={10} />
        <circle cx="87" cy="126" r="3.8" fill={SKIN} strokeWidth="2.5" />
      </g>

      {/* perninhas com tênis branco */}
      <g className="mari-leg mari-leg-l">
        <path d="M41 140 L50 140 L49 166 L42 166 Z" fill={SKIN} />
        <path d="M36 170 Q36 163 45 163 Q53 163 52 170 Z" fill="#fffdf8" />
      </g>
      <g className="mari-leg mari-leg-r">
        <path d="M70 140 L79 140 L78 166 L71 166 Z" fill={SKIN} />
        <path d="M68 170 Q67 163 75 163 Q84 163 84 170 Z" fill="#fffdf8" />
      </g>

      {/* blusinha branca */}
      <path d="M38 98 Q60 88 82 98 L83 126 L37 126 Z" fill="#fffdf8" />

      {/* jardineira jeans */}
      <path d="M44 104 L76 104 L77 124 L84 124 L86 146 L62 146 L60 138 L58 146 L34 146 L36 124 L43 124 Z" fill={DENIM} />
      <path d="M41 93 L47 92 L48 105 L43 105 Z" fill={DENIM} strokeWidth="3" />
      <path d="M79 93 L73 92 L72 105 L77 105 Z" fill={DENIM} strokeWidth="3" />
      <path d="M53 110 L67 110 L66 119 L54 119 Z" strokeWidth="2.5" />
      <circle cx="46" cy="107" r="2" fill="#d9a93c" strokeWidth="1.5" />
      <circle cx="74" cy="107" r="2" fill="#d9a93c" strokeWidth="1.5" />
      <path d="M43 128 L77 128" stroke="#6f93ba" strokeWidth="2" strokeDasharray="3 4" />

      {/* rostinho */}
      <ellipse cx="60" cy="57" rx="25" ry="27" fill={SKIN} />

      {/* franja repartida no meio */}
      <path
        d="M60 24 Q38 24 33 56 Q38 44 46 40 Q55 36 60 28 Q65 36 74 40 Q82 44 87 56 Q82 24 60 24 Z"
        fill={HAIR}
      />

      {/* chapéu de festa rosa, meio de ladinho */}
      <g transform="rotate(12 62 24)">
        <path d="M49 25 L62 -8 L75 25 Q62 29 49 25 Z" fill={PINK} />
        <path d="M55 13 L60 17 M63 4 L67 8 M60 22 L65 24" stroke="#ffc2de" strokeWidth="2.5" />
        <circle cx="62" cy="-8" r="5" fill="#f6bdd5" />
      </g>

      {/* sobrancelhas, olhinhos, bochecha */}
      <path d="M44 51 Q49 48 54 50 M66 50 Q71 48 76 51" strokeWidth="2.5" />
      <ellipse cx="51" cy="60" rx="3.6" ry="4.8" fill={INK} />
      <ellipse cx="71" cy="60" rx="3.6" ry="4.8" fill={INK} />
      <circle cx="52.5" cy="58" r="1.4" fill="#fff" stroke="none" />
      <circle cx="72.5" cy="58" r="1.4" fill="#fff" stroke="none" />
      <circle cx="43" cy="69" r="4.5" fill="#f4a9c4" stroke="none" />
      <circle cx="77" cy="69" r="4.5" fill="#f4a9c4" stroke="none" />
      <path d="M60 64 Q61 67 59.5 68" strokeWidth="2" />

      {/* boca: sorriso andando; abre e fecha falando no microfone */}
      <path className="mari-smile" d="M54 73 Q60 78 66 73" strokeWidth="2.5" />
      <g className="mari-mouth-talk">
        <ellipse cx="59" cy="75" rx="3.6" ry="3" fill="#8a2f45" strokeWidth="2.2" />
      </g>

      {/* braço direito falando: dobrado, microfone pertinho da boca */}
      <g className="mari-mic-up">
        <path d="M80 98 L91 113 L76 92" strokeWidth="10" />
        <path d="M80 98 L91 113 L76 92" stroke={SKIN} strokeWidth="5.5" />
        <Mic x={70} y={84} angle={-35} />
        <circle cx="75" cy="91" r="3.8" fill={SKIN} strokeWidth="2.5" />
      </g>
    </>
  )
}

// Ela só passeia no cantinho de baixo, entre o gatinho branco e o fim da
// coluna do globo. Mede esses dois na tela (e de novo quando a janela muda).
function medirTrilha(el) {
  const z = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--z')) || 1
  const gato = document.querySelector('.cat-left')
  const coluna = document.querySelector('.app .left')
  const cartela = document.querySelector('.app .right')
  if (!gato || !coluna) return
  const ini = gato.getBoundingClientRect().right
  let fim = coluna.getBoundingClientRect().right + 40 * z
  if (cartela) fim = Math.min(fim, cartela.getBoundingClientRect().left - 12 * z)
  el.style.left = `${ini / z + 6}px`
  el.style.width = `${Math.max(0, (fim - ini) / z - 6)}px`
}

// avisa quando a voz começa/termina de falar (evento disparado pelo speak() do sfx.js)
function useFalando() {
  const [falando, setFalando] = useState(false)
  useEffect(() => {
    const on = (e) => setFalando(!!e.detail)
    window.addEventListener('bingo-voz', on)
    return () => window.removeEventListener('bingo-voz', on)
  }, [])
  return falando
}

export default function Mari({ className }) {
  const trilha = useRef(null)
  const falando = useFalando()
  useLayoutEffect(() => {
    const el = trilha.current
    if (!el) return
    const medir = () => medirTrilha(el)
    medir()
    window.addEventListener('resize', medir)
    // espera as fontes/imagens assentarem o layout e mede de novo
    const t = setTimeout(medir, 400)
    return () => {
      window.removeEventListener('resize', medir)
      clearTimeout(t)
    }
  }, [])

  return (
    <div ref={trilha} className={`mari-track${falando ? ' falando' : ''} ${className || ''}`} aria-hidden="true">
      <div className="mari">
        <div className="mari-flip">
          <svg
            className="mari-body"
            viewBox="12 10 96 168"
            fill="none"
            stroke={INK}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <g className="mari-outline">
              <Parts />
            </g>
            <Parts />
          </svg>
        </div>
      </div>
    </div>
  )
}

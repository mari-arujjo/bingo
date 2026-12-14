import { useLayoutEffect, useRef } from 'react'

// Bonequinha da Mari no mesmo estilo rabisco dos gatinhos:
// cabelo cacheado escuro, blusinha branca, jardineira jeans e um coco gelado.
const INK = '#1d1a1a'
const PINK = '#e2589b'
const SKIN = '#ecbf9c'
const HAIR = '#3b2621'
const DENIM = '#8fb3d9'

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

      {/* braços (balançam andando) */}
      <g className="mari-arm mari-arm-l">
        <path d="M40 96 Q29 110 30 126 Q34 130 37 126 Q37 112 44 102 Z" fill={SKIN} />
      </g>
      <g className="mari-arm mari-arm-r">
        <path d="M80 96 Q91 110 90 124 Q86 128 83 124 Q83 112 76 102 Z" fill={SKIN} />
        {/* coco com canudinho */}
        <path d="M95 98 L92 122" stroke="#fffdf8" strokeWidth="3" />
        <path d="M95 98 L92 122" strokeWidth="1.5" />
        <ellipse cx="90" cy="134" rx="11" ry="12" fill="#86ad4c" />
        <path d="M82 125 Q90 121 98 125 Q90 129 82 125 Z" fill="#d99a5b" strokeWidth="2" />
        <path d="M84 138 Q86 142 89 141" stroke="#5e7d2e" strokeWidth="2" />
        <circle cx="86" cy="127" r="4" fill={SKIN} strokeWidth="2.5" />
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

      {/* sobrancelhas, olhinhos (olhando pro lado que anda), bochecha e sorriso */}
      <path d="M44 51 Q49 48 54 50 M66 50 Q71 48 76 51" strokeWidth="2.5" />
      <ellipse cx="51" cy="60" rx="3.6" ry="4.8" fill={INK} />
      <ellipse cx="71" cy="60" rx="3.6" ry="4.8" fill={INK} />
      <circle cx="52.5" cy="58" r="1.4" fill="#fff" stroke="none" />
      <circle cx="72.5" cy="58" r="1.4" fill="#fff" stroke="none" />
      <circle cx="43" cy="69" r="4.5" fill="#f4a9c4" stroke="none" />
      <circle cx="77" cy="69" r="4.5" fill="#f4a9c4" stroke="none" />
      <path d="M60 64 Q61 67 59.5 68" strokeWidth="2" />
      <path d="M54 73 Q60 78 66 73" strokeWidth="2.5" />

      {/* lacinho rosa */}
      <path d="M78 30 L71 25 L72 35 Z M78 30 L86 24 L85 35 Z" fill={PINK} strokeWidth="2.5" />
      <circle cx="78" cy="30" r="2.5" fill="#f6bdd5" strokeWidth="2" />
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

export default function Mari({ className }) {
  const trilha = useRef(null)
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
    <div ref={trilha} className={`mari-track ${className || ''}`} aria-hidden="true">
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

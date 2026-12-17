// Gatinho tigrado de coleira vermelha (inspirado no gatinho da foto),
// no mesmo estilo rabisco dos outros. De vez em quando levanta a patinha e lambe.
// white: versão branquinha, sem listras nem coleira. hat: chapéu de festa rosa.
// doze: em vez de lamber, fica cochilando (cabeceando, com zzz) e acorda num susto
// toda vez que wakeKey muda (a cada bolinha sorteada); antes de voltar a dormir, boceja.
import { useEffect, useRef, useState } from 'react'

const INK = '#1d1a1a'
const PINK = '#e2589b'
const FUR = '#a59a89'
const STRIPE = '#4b4038'
const LIGHT = '#ece5d8'
const RED = '#d8303c'

const WHITE = '#fffdf8'

function Parts({ white, hat }) {
  const fur = white ? WHITE : FUR
  return (
    <>
      {/* rabo com listrinhas */}
      <g className="tabby-tail">
        <path d="M88 128 Q120 122 112 92 Q108 80 99 86" strokeWidth="11" />
        <path d="M88 128 Q120 122 112 92 Q108 80 99 86" stroke={fur} strokeWidth="5" />
        {!white && (
          <path d="M88 128 Q120 122 112 92 Q108 80 99 86" stroke={STRIPE} strokeWidth="5" strokeDasharray="3 7" strokeLinecap="butt" />
        )}
      </g>

      {/* corpo */}
      <path d="M40 78 Q22 100 30 132 L90 132 Q98 100 80 78 Z" fill={fur} />
      {!white && (
        <>
          <path d="M47 86 Q60 98 73 86 L71 112 Q60 118 49 112 Z" fill={LIGHT} stroke="none" />
          <path
            d="M34 98 Q40 100 42 106 M31 110 Q38 111 40 118 M86 98 Q80 100 78 106 M89 110 Q82 111 80 118"
            stroke={STRIPE}
            strokeWidth="3"
          />
        </>
      )}
      <path d="M52 132 L52 112" />
      <g className="lick-paw-down">
        <path d="M68 132 L68 112" />
      </g>

      {/* coleira vermelha */}
      {!white && (
        <>
          <path d="M38 83 Q60 99 82 83" strokeWidth="9" />
          <path d="M38 83 Q60 99 82 83" stroke={RED} strokeWidth="5" />
        </>
      )}

      {/* cabeça (inclina pra lamber) */}
      <g className="lick-head">
        <path d="M30 50 L27 16 L49 33 Q60 29 71 33 L93 16 L90 50 Q97 71 80 81 Q60 90 40 81 Q23 71 30 50 Z" fill={fur} />
        <path d="M33 24 L44 34 M87 24 L76 34" stroke={PINK} strokeWidth="3" />
        {white ? (
          <g className="lick-eyes-open">
            <ellipse cx="48" cy="55" rx="4" ry="5.5" fill={INK} />
            <ellipse cx="72" cy="55" rx="4" ry="5.5" fill={INK} />
            <circle cx="49.5" cy="53" r="1.5" fill="#fff" stroke="none" />
            <circle cx="73.5" cy="53" r="1.5" fill="#fff" stroke="none" />
          </g>
        ) : (
          <>
            {/* "M" da testa e listrinhas das bochechas */}
            <path
              d="M50 41 Q53 47 56 42 M60 35 L60 44 M64 42 Q67 47 70 41 M31 54 L38 56 M31 61 L37 61 M89 54 L82 56 M89 61 L83 61"
              stroke={STRIPE}
              strokeWidth="2.5"
            />
            <ellipse cx="60" cy="68" rx="11" ry="7.5" fill={LIGHT} stroke="none" />
            <g className="lick-eyes-open">
              <ellipse cx="48" cy="55" rx="4" ry="5.5" fill={INK} />
              <ellipse cx="72" cy="55" rx="4" ry="5.5" fill={INK} />
              <circle cx="49.5" cy="53" r="1.5" fill="#fff" stroke="none" />
              <circle cx="73.5" cy="53" r="1.5" fill="#fff" stroke="none" />
              <path d="M43.5 58 L40 61 M76.5 58 L80 61" stroke={STRIPE} strokeWidth="2" />
            </g>
          </>
        )}
        <g className="lick-eyes-closed">
          <path d="M43 56 Q48 60 53 56 M67 56 Q72 60 77 56" />
        </g>
        <circle cx="41" cy="67" r="4.5" fill="#f6bdd5" stroke="none" />
        <circle cx="79" cy="67" r="4.5" fill="#f6bdd5" stroke="none" />
        <g className="lick-tongue">
          <ellipse cx="62" cy="72" rx="3" ry="4" fill={PINK} strokeWidth="2" />
        </g>
        <path d="M57 63 L63 63 L60 67 Z" fill="#d98c8c" strokeWidth="2" />
        <path className="doze-mouth" d="M60 67 Q57 73 53 70 M60 67 Q63 73 67 70" strokeWidth="2.5" />
        {/* boca aberta do bocejo (só no modo cochilo, antes de voltar a dormir) */}
        <g className="doze-yawn">
          <ellipse cx="60" cy="74" rx="5.5" ry="7" fill="#7a2a3c" strokeWidth="2.5" />
          <ellipse cx="60" cy="78.5" rx="3.5" ry="2.3" fill={PINK} stroke="none" />
        </g>
        <path d="M38 63 L22 60 M38 68 L22 70 M82 63 L98 60 M82 68 L98 70" strokeWidth="2.2" />
        {hat && (
          <>
            <path d="M47 35 L60 2 L73 35 Q60 39 47 35 Z" fill={PINK} />
            <path d="M53 22 L58 26 M62 14 L66 18 M58 31 L63 33" stroke="#ffc2de" strokeWidth="2.5" />
            <circle cx="60" cy="3" r="6" fill="#f6bdd5" />
          </>
        )}
      </g>


      {/* patinha levantada até a boca */}
      <g className="lick-paw-up">
        <g className="lick-paw-move">
          <path d="M70 108 Q71 88 66 80 Q62 71 70 69 Q78 68 79 78 Q83 92 85 108 Z" fill={fur} />
          {!white && <path d="M71 86 Q75 87 78 85 M71 94 Q76 95 80 93" stroke={STRIPE} strokeWidth="2.5" />}
          <path d="M70 71 L70.5 74.5 M74.5 70.5 L74.5 74" strokeWidth="1.8" />
        </g>
      </g>
    </>
  )
}

// party: enquanto a tela de BINGO! está aberta (classe .party num pai), pula e solta coraçõezinhos
export default function TabbyCat({ white, hat, doze, wakeKey, party, className, style }) {
  const [awake, setAwake] = useState(false)
  const first = useRef(true)
  useEffect(() => {
    if (!doze) return
    if (first.current) {
      first.current = false
      return
    }
    if (!wakeKey) return
    setAwake(false)
    // reinicia a animação mesmo se as bolinhas saírem uma atrás da outra
    const t0 = setTimeout(() => setAwake(true), 30)
    const t1 = setTimeout(() => setAwake(false), 3230)
    return () => {
      clearTimeout(t0)
      clearTimeout(t1)
    }
  }, [doze, wakeKey])
  const mode = (doze ? `cat-doze${awake ? ' awake' : ''}` : 'cat-tabby') + (party ? ' cat-party' : '')
  return (
    <svg
      className={`cat ${mode} ${className || ''}`}
      style={style}
      viewBox={`4 ${hat ? -6 : 6} 112 ${hat ? 144 : 132}`}
      fill="none"
      stroke={INK}
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <g className="cat-outline">
        <Parts white={white} hat={hat} />
      </g>
      <Parts white={white} hat={hat} />
      {party && (
        <g className="party-hearts" fill={PINK} strokeWidth="1.8">
          <path className="h1" d="M10 46 C10 41 16 41 16 45 C16 41 22 41 22 46 C22 51 16 54 16 57 C16 54 10 51 10 46 Z" />
          <path className="h2" d="M98 30 C98 25 104 25 104 29 C104 25 110 25 110 30 C110 35 104 38 104 41 C104 38 98 35 98 30 Z" />
          <path className="h3" d="M80 -4 C80 -9 86 -9 86 -5 C86 -9 92 -9 92 -4 C92 1 86 4 86 7 C86 4 80 1 80 -4 Z" />
        </g>
      )}
      {doze && (
        <g className="doze-z" strokeWidth="2.5">
          <path className="z1" d="M94 34 L101 34 L94 41 L101 41" />
          <path className="z2" d="M103 20 L111 20 L103 28 L111 28" />
          <path className="z3" d="M113 4 L122 4 L113 13 L122 13" />
        </g>
      )}
    </svg>
  )
}

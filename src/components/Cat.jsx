// Gatinhos em estilo rabisco de caneta, com contorno branco de adesivo.
const INK = '#1d1a1a'
const PINK = '#e2589b'

// wag: orelha separada da cabeça, pra poder tremer.
// (no Cat) party: no BINGO! pula e solta coraçõezinhos, igual ao gatinho rajado.
function Head({ fill, stripes, hat, sleepy, wag }) {
  return (
    <>
      {wag ? (
        <>
          <g className="cat-ear">
            <path d="M70 34 L93 16 L90 50 Z" fill={fill} />
            <path d="M87 24 L77 33" stroke={PINK} strokeWidth="3" />
          </g>
          <path d="M30 50 L27 16 L49 33 Q60 29 71 33 Q86 35 90 50 Q97 71 80 81 Q60 90 40 81 Q23 71 30 50 Z" fill={fill} />
          <path d="M33 24 L44 34" stroke={PINK} strokeWidth="3" />
        </>
      ) : (
        <>
          <path d="M30 50 L27 16 L49 33 Q60 29 71 33 L93 16 L90 50 Q97 71 80 81 Q60 90 40 81 Q23 71 30 50 Z" fill={fill} />
          <path d="M33 24 L44 34 M87 24 L76 34" stroke={PINK} strokeWidth="3" />
        </>
      )}
      {stripes && <path d="M54 37 L55 45 M60 35 L60 44 M66 37 L65 45" />}
      {sleepy ? (
        <path d="M43 56 Q48 60 53 56 M67 56 Q72 60 77 56" />
      ) : (
        <g className="cat-eyes">
          <ellipse cx="48" cy="55" rx="4" ry="5.5" fill={INK} />
          <ellipse cx="72" cy="55" rx="4" ry="5.5" fill={INK} />
          <circle cx="49.5" cy="53" r="1.5" fill="#fff" stroke="none" />
          <circle cx="73.5" cy="53" r="1.5" fill="#fff" stroke="none" />
        </g>
      )}
      <circle cx="42" cy="66" r="5" fill="#f6bdd5" stroke="none" />
      <circle cx="78" cy="66" r="5" fill="#f6bdd5" stroke="none" />
      <path d="M57 63 L63 63 L60 67 Z" fill={PINK} strokeWidth="2" />
      <path d="M60 67 Q57 73 53 70 M60 67 Q63 73 67 70" strokeWidth="2.5" />
      <path d="M38 63 L22 60 M38 68 L22 70 M82 63 L98 60 M82 68 L98 70" strokeWidth="2.2" />
      {hat && (
        <>
          <path d="M47 35 L60 2 L73 35 Q60 39 47 35 Z" fill={PINK} />
          <path d="M53 22 L58 26 M62 14 L66 18 M58 31 L63 33" stroke="#ffc2de" strokeWidth="2.5" />
          <circle cx="60" cy="3" r="6" fill="#f6bdd5" />
        </>
      )}
    </>
  )
}

function Body({ fill, variant }) {
  if (variant === 'peek') {
    return (
      <>
        <ellipse cx="38" cy="84" rx="13" ry="9" fill={fill} />
        <ellipse cx="82" cy="84" rx="13" ry="9" fill={fill} />
        <path d="M34 86 L34 91 M40 86 L40 91 M78 86 L78 91 M84 86 L84 91" strokeWidth="2" />
      </>
    )
  }
  return (
    <>
      <g className="cat-tail">
        <path d="M88 128 Q120 122 112 92 Q108 80 99 86" fill="none" strokeWidth="5" />
      </g>
      <path d="M40 78 Q22 100 30 132 L90 132 Q98 100 80 78 Z" fill={fill} />
      <path d="M52 132 L52 112 M68 132 L68 112" />
    </>
  )
}

// pose de espreguiçar: bumbum pra cima, patinhas da frente esticadas no chão
function Stretch({ fill, stripes }) {
  return (
    <>
      <path d="M106 80 Q124 56 114 36 Q110 30 106 34" fill="none" strokeWidth="5" />
      <path d="M46 114 Q66 74 100 70 Q118 72 112 98 L110 132 L96 132 L95 106 Q80 110 64 128 Z" fill={fill} />
      <path d="M100 132 L100 116 M105 132 L105 116" strokeWidth="2.5" />
      <g transform="translate(-20 40) rotate(-12 60 55)">
        <Head fill={fill} stripes={stripes} sleepy />
        <ellipse cx="60" cy="74" rx="4" ry="5" fill="#e2589b" strokeWidth="2" />
      </g>
      {/* patinhas esticadas na frente da cabeça */}
      <path d="M58 122 L-2 123 Q-12 128 -3 133 L60 133 Z" fill={fill} />
      <path d="M0 126 L0 132 M6 126 L6 132" strokeWidth="2" />
    </>
  )
}

export default function Cat({ variant = 'sit', fill = '#fffdf8', stripes, hat, sleepy, wag, party, className, style }) {
  const h = variant === 'peek' ? 96 : 138
  if (variant === 'stretchy') {
    const sit = (
      <>
        <Body fill={fill} />
        <Head fill={fill} stripes={stripes} />
      </>
    )
    const stretch = <Stretch fill={fill} stripes={stripes} />
    return (
      <svg
        className={`cat cat-stretchy ${className || ''}`}
        style={style}
        viewBox={`4 -6 112 ${h + 6}`}
        fill="none"
        stroke={INK}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <g className="pose-sit">
          <g className="cat-outline">{sit}</g>
          {sit}
        </g>
        <g className="pose-stretch">
          <g className="cat-outline">{stretch}</g>
          {stretch}
        </g>
      </svg>
    )
  }
  const parts = (
    <>
      <Body fill={fill} variant={variant} />
      <Head fill={fill} stripes={stripes} hat={hat} sleepy={sleepy} wag={wag} />
    </>
  )
  return (
    <svg
      className={`cat${wag ? ' cat-wag' : ''}${party ? ' cat-party' : ''} ${className || ''}`}
      style={style}
      viewBox={`4 -6 112 ${h + 6}`}
      fill="none"
      stroke={INK}
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <g className="cat-outline">{parts}</g>
      {parts}
      {party && (
        <g className="party-hearts" fill={PINK} strokeWidth="1.8">
          <path className="h1" d="M14 40 C14 35 20 35 20 39 C20 35 26 35 26 40 C26 45 20 48 20 51 C20 48 14 45 14 40 Z" />
          <path className="h2" d="M96 26 C96 21 102 21 102 25 C102 21 108 21 108 26 C108 31 102 34 102 37 C102 34 96 31 96 26 Z" />
          <path className="h3" d="M54 -6 C54 -11 60 -11 60 -7 C60 -11 66 -11 66 -6 C66 -1 60 2 60 5 C60 2 54 -1 54 -6 Z" />
        </g>
      )}
    </svg>
  )
}

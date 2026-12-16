import Cat from './Cat.jsx'
import TabbyCat from './TabbyCat.jsx'

export function Bunting({ className }) {
  return (
    <svg className={className} viewBox="0 0 540 180" fill="none" stroke="#1d1a1a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 22 C 110 66, 250 78, 536 8" />
      {/* bandeirinha quadrada com bolinhas */}
      <path d="M62 44 L 64 132 L 128 136 L 126 56" />
      <circle cx="82" cy="72" r="9" />
      <circle cx="84" cy="104" r="9" />
      <circle cx="106" cy="90" r="9" />
      {/* triângulo listrado */}
      <path d="M168 63 L 204 158 L 238 66" />
      <path d="M188 70 L 212 120 M 205 70 L 220 102" />
      {/* quadrada com estrelinhas */}
      <path d="M282 63 L 286 150 L 352 146 L 348 56" />
      <path d="M306 82 l 6 14 m -10 -6 l 14 -2 M 322 112 l 6 14 m -10 -6 l 14 -2" />
      {/* triângulo com pontinhos */}
      <path d="M402 40 L 432 128 L 462 30" />
      <circle cx="424" cy="56" r="2.5" fill="#1d1a1a" />
      <circle cx="440" cy="76" r="2.5" fill="#1d1a1a" />
      <circle cx="430" cy="98" r="2.5" fill="#1d1a1a" />
    </svg>
  )
}

export function DoodleStar({ className, style }) {
  const d = 'M50 6 L61 38 L96 38 L68 58 L79 92 L50 72 L21 92 L32 58 L4 38 L39 38 Z'
  return (
    <svg className={className} style={style} viewBox="-8 -8 116 116" fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path d={d} stroke="#fffdf8" strokeWidth="18" />
      <path d={d} stroke="#1f2236" strokeWidth="7" />
    </svg>
  )
}

function Balloon({ kind, style, delay }) {
  return (
    <div className="balloon-wrap" style={{ ...style, animationDelay: delay }}>
      <div className={`balloon balloon-${kind}`} />
      <svg className="balloon-string" viewBox="0 0 30 220" fill="none" stroke="#8d7f86" strokeWidth="1.6">
        <path d="M15 0 C 5 30, 25 50, 15 80 S 5 130, 15 160 S 25 200, 14 220" />
      </svg>
    </div>
  )
}

export function Balloons({ className }) {
  return (
    <div className={`balloons ${className || ''}`}>
      <Balloon kind="pink" style={{ left: 120, top: 0 }} delay="0s" />
      <Balloon kind="clear" style={{ left: 0, top: 80 }} delay="1.2s" />
      <Balloon kind="pink" style={{ left: 85, top: 150 }} delay="0.6s" />
      <Balloon kind="pink" style={{ left: 10, top: 250 }} delay="1.8s" />
      <Balloon kind="clear" style={{ left: 120, top: 270 }} delay="0.3s" />
    </div>
  )
}

// brilhinhos espalhados (posições fixas por semente, pra não pular a cada render)
const SPARKLES = (() => {
  let x = 20251223
  const r = () => {
    x = (x * 16807) % 2147483647
    return (x - 1) / 2147483646
  }
  const colors = ['#ffffff', '#e2589b', '#f39cc4', '#d9a93c', '#b9b9c4', '#ffffff', '#e2589b']
  return Array.from({ length: 110 }, () => ({
    left: r() * 100,
    top: r() * 100,
    size: 10 + r() * 22,
    color: colors[Math.floor(r() * colors.length)],
    delay: r() * 5,
    dur: 2.2 + r() * 3,
    dot: r() < 0.3,
  }))
})()

function Sparkles() {
  return (
    <div className="sparkles">
      {SPARKLES.map((p, i) =>
        p.dot ? (
          <i
            key={i}
            className="spark-dot"
            style={{ left: `${p.left}%`, top: `${p.top}%`, width: p.size / 3, height: p.size / 3, background: p.color, animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s` }}
          />
        ) : (
          <svg
            key={i}
            className="spark"
            viewBox="0 0 20 20"
            style={{ left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size, animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s` }}
          >
            <path d="M10 0 C 11 7, 13 9, 20 10 C 13 11, 11 13, 10 20 C 9 13, 7 11, 0 10 C 7 9, 9 7, 10 0 Z" fill={p.color} />
          </svg>
        ),
      )}
    </div>
  )
}

// bingo: enquanto a tela de BINGO! está aberta, os gatinhos rajado e preto sobem por cima dela e comemoram
// lite (tablet/celular): sem brilhinhos e sem gatinhos, pra não travar
export default function Decor({ bingo, lite }) {
  return (
    <>
    <div className="decor" aria-hidden="true">
      {!lite && <Sparkles />}
      <Balloons className="balloons-left" />
      <div className="stars">
        <DoodleStar style={{ width: 90, left: 40, top: 0 }} className="dstar" />
        <DoodleStar style={{ width: 70, left: -10, top: 95, transform: 'rotate(-12deg)' }} className="dstar" />
        <DoodleStar style={{ width: 74, left: 95, top: 100, transform: 'rotate(10deg)' }} className="dstar" />
      </div>
      <Balloons className="balloons-right" />
      {!lite && <Cat variant="stretchy" fill="#d9d6dc" className="cat-top" />}
    </div>
    {/* camada própria pros gatinhos rajado e preto: ficam acima do escurecido do BINGO! */}
    {!lite && (
      <div className={`decor decor-front${bingo ? ' party' : ''}`} aria-hidden="true">
        <TabbyCat hat party className="cat-left" />
        <Cat fill="#6b6672" stripes wag party hat className="cat-right" />
      </div>
    )}
    </>
  )
}

import { useEffect, useRef } from 'react'

// Dimensões lógicas do desenho (o canvas escala pra caber na tela)
const W = 460
const H = 430
const CX = 230
const CY = 185
const R = 128 // raio da gaiola
const INNER = R - 10 // espaço útil pras bolinhas
const BALL_R = 10.5
const MAX_VISIBLE = 32
const MERIDIANS = 11

const SPIN_MS = 2600 // tempo girando em velocidade máxima
const OMEGA_MAX = 11 // rad/s
const RELEASE_MS = 950 // bolinha saindo até o copinho

const WIRE = '#26232a'
const XL = CX - R - 24 // pé esquerdo
const XR = CX + R + 24 // pé direito
const CUP = { x: XL - 30, y: CY + 22 }

function makeBall(max) {
  const a = Math.random() * Math.PI
  const r = Math.random() * (INNER - BALL_R - 4)
  return {
    x: Math.cos(a) * r,
    y: Math.abs(Math.sin(a) * r),
    vx: 0,
    vy: 0,
    ph: Math.random() * Math.PI * 2,
    label: 1 + Math.floor(Math.random() * max),
  }
}

export default function Cage({ spinning, ballCount, max, onReleased, onClack }) {
  const canvasRef = useRef(null)
  const s = useRef({
    theta: 0.35,
    omega: 0,
    balls: [],
    spinStart: null,
    release: null,
    cupBall: false,
  })
  const props = useRef({})
  props.current = { ballCount, max, onReleased, onClack }

  // começa a girar quando o App manda
  useEffect(() => {
    if (spinning && s.current.spinStart == null) {
      s.current.spinStart = performance.now()
      s.current.release = null
      s.current.cupBall = false
    }
  }, [spinning])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf
    let last = performance.now()

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5)
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const syncBalls = () => {
      const st = s.current
      const want = Math.min(props.current.ballCount, MAX_VISIBLE) - (st.release ? 1 : 0)
      while (st.balls.length < want) st.balls.push(makeBall(props.current.max))
      while (st.balls.length > Math.max(0, want)) st.balls.pop()
    }

    const physics = (dt) => {
      const st = s.current
      const balls = st.balls
      const spin = st.omega
      const lim = INNER - BALL_R
      for (const b of balls) {
        b.vy += 950 * dt
        b.x += b.vx * dt
        b.y += b.vy * dt
        const d = Math.hypot(b.x, b.y)
        if (d > lim) {
          const nx = b.x / d
          const ny = b.y / d
          b.x = nx * lim
          b.y = ny * lim
          const vn = b.vx * nx + b.vy * ny
          if (vn > 0) {
            b.vx -= 1.45 * vn * nx
            b.vy -= 1.45 * vn * ny
            if (spin > 1 && vn > 90) props.current.onClack?.(Math.min(1, vn / 600))
          }
          b.vx *= 0.97
          // a gaiola girando arrasta e joga as bolinhas pra cima
          if (spin > 0.4 && ny > 0.2) {
            b.vy -= spin * (22 + Math.random() * 48)
            b.vx += (Math.random() - 0.5) * spin * 38
          }
        }
        b.vx *= 0.999
      }
      // colisão entre bolinhas
      const min = BALL_R * 2
      for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
          const a = balls[i]
          const c = balls[j]
          const dx = c.x - a.x
          const dy = c.y - a.y
          const d2 = dx * dx + dy * dy
          if (d2 < min * min && d2 > 0.0001) {
            const d = Math.sqrt(d2)
            const nx = dx / d
            const ny = dy / d
            const push = (min - d) / 2
            a.x -= nx * push
            a.y -= ny * push
            c.x += nx * push
            c.y += ny * push
            const rel = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny
            if (rel < 0) {
              const imp = -rel * 0.75
              a.vx -= imp * nx
              a.vy -= imp * ny
              c.vx += imp * nx
              c.vy += imp * ny
            }
          }
        }
      }
    }

    const drawBall = (x, y, r, shade, label) => {
      const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r)
      g.addColorStop(0, '#ffffff')
      g.addColorStop(0.6, `hsl(330 25% ${94 - shade * 10}%)`)
      g.addColorStop(1, `hsl(330 12% ${70 - shade * 16}%)`)
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
      if (label && shade < 0.6) {
        ctx.fillStyle = `rgba(60,50,60,${0.55 - shade * 0.5})`
        ctx.font = `600 ${Math.round(r * 0.8)}px Fredoka, sans-serif`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(label, x, y + 0.5)
      }
    }

    const drawPinkBall = (x, y, r) => {
      const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r)
      g.addColorStop(0, '#ffe6f2')
      g.addColorStop(0.45, '#ee86b6')
      g.addColorStop(1, '#a3306a')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#fff'
      ctx.beginPath()
      ctx.arc(x, y, r * 0.5, 0, Math.PI * 2)
      ctx.fill()
    }

    const leg = (x) => {
      ctx.fillStyle = WIRE
      ctx.beginPath()
      ctx.moveTo(x - 30, H - 64)
      ctx.lineTo(x + 24, H - 64)
      ctx.lineTo(x + 11, CY + 8)
      ctx.lineTo(x - 11, CY + 8)
      ctx.closePath()
      ctx.fill()
      // recorte vazado do pé (igual ao da foto)
      ctx.save()
      ctx.globalCompositeOperation = 'destination-out'
      ctx.beginPath()
      ctx.moveTo(x - 12, H - 80)
      ctx.lineTo(x + 8, H - 80)
      ctx.lineTo(x + 3, CY + 50)
      ctx.lineTo(x - 5, CY + 50)
      ctx.closePath()
      ctx.fill()
      ctx.restore()
      // mancal
      ctx.fillStyle = WIRE
      ctx.beginPath()
      ctx.arc(x, CY, 15, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#4a4650'
      ctx.beginPath()
      ctx.arc(x - 3, CY - 3, 6, 0, Math.PI * 2)
      ctx.fill()
    }

    const draw = () => {
      const st = s.current
      ctx.clearRect(0, 0, W, H)

      // base (bandeja rosa)
      ctx.save()
      ctx.fillStyle = 'rgba(70,40,50,0.18)'
      ctx.beginPath()
      ctx.ellipse(CX, H - 26, 205, 16, 0, 0, Math.PI * 2)
      ctx.fill()
      const bg = ctx.createLinearGradient(0, H - 76, 0, H - 30)
      bg.addColorStop(0, '#f6bdd5')
      bg.addColorStop(1, '#d9709f')
      ctx.fillStyle = bg
      ctx.beginPath()
      ctx.roundRect(28, H - 76, W - 56, 44, 18)
      ctx.fill()
      ctx.fillStyle = 'rgba(255,255,255,0.45)'
      ctx.beginPath()
      ctx.roundRect(40, H - 72, W - 80, 7, 4)
      ctx.fill()
      ctx.restore()

      leg(XL)
      leg(XR)

      // eixo
      ctx.strokeStyle = WIRE
      ctx.lineWidth = 7
      ctx.beginPath()
      ctx.moveTo(XL, CY)
      ctx.lineTo(CX - R, CY)
      ctx.moveTo(CX + R, CY)
      ctx.lineTo(XR + 18, CY)
      ctx.stroke()

      // volume da esfera
      const vol = ctx.createRadialGradient(CX - 40, CY - 50, 10, CX, CY, R)
      vol.addColorStop(0, 'rgba(255,255,255,0.10)')
      vol.addColorStop(1, 'rgba(40,30,40,0.10)')
      ctx.fillStyle = vol
      ctx.beginPath()
      ctx.arc(CX, CY, R, 0, Math.PI * 2)
      ctx.fill()

      // arames: meridianos que passam pelos dois polos do eixo
      const back = new Path2D()
      const front = new Path2D()
      const N = 56
      for (let k = 0; k < MERIDIANS; k++) {
        const phi = st.theta + (k * Math.PI) / MERIDIANS
        const cp = Math.cos(phi)
        const sp = Math.sin(phi)
        for (let i = 0; i < N; i++) {
          const t0 = (i / N) * Math.PI * 2
          const t1 = ((i + 1) / N) * Math.PI * 2
          const zm = Math.sin((t0 + t1) / 2) * sp
          const p = zm >= 0 ? front : back
          p.moveTo(CX + R * Math.cos(t0), CY + R * Math.sin(t0) * cp)
          p.lineTo(CX + R * Math.cos(t1), CY + R * Math.sin(t1) * cp)
        }
      }
      ctx.lineCap = 'round'
      ctx.strokeStyle = 'rgba(38,35,42,0.32)'
      ctx.lineWidth = 2.4
      ctx.stroke(back)

      // bolinhas (ordenadas pela profundidade)
      const order = st.balls
        .map((b) => ({ b, z: Math.sin(b.ph + st.theta * 0.7) }))
        .sort((a, c) => a.z - c.z)
      for (const { b, z } of order) {
        const shade = (1 - z) / 2
        drawBall(CX + b.x, CY + b.y, BALL_R * (0.9 + 0.12 * z), shade, b.label)
      }

      ctx.strokeStyle = WIRE
      ctx.lineWidth = 3.4
      ctx.stroke(front)

      // anel central (onde fica a portinha)
      ctx.lineWidth = 6
      ctx.beginPath()
      ctx.moveTo(CX, CY - R)
      ctx.lineTo(CX, CY + R)
      ctx.stroke()

      // portinha girando junto
      const da = st.theta + 0.7
      const dz = Math.sin(da)
      if (dz > 0.05) {
        const dy = CY + R * Math.cos(da)
        const h = 34 * dz
        ctx.fillStyle = WIRE
        ctx.beginPath()
        ctx.roundRect(CX - 19, dy - h / 2, 38, h, 6)
        ctx.fill()
        ctx.fillStyle = '#55505c'
        ctx.beginPath()
        ctx.ellipse(CX, dy, 7, 7 * dz, 0, 0, Math.PI * 2)
        ctx.fill()
      }

      // polos
      for (const x of [CX - R, CX + R]) {
        ctx.fillStyle = WIRE
        ctx.beginPath()
        ctx.arc(x, CY, 11, 0, Math.PI * 2)
        ctx.fill()
      }

      // manivela (gira em volta do eixo)
      const cx = XR + 18
      const arm = 44
      const ey = CY + arm * Math.cos(st.theta)
      const ez = Math.sin(st.theta)
      ctx.strokeStyle = WIRE
      ctx.lineWidth = 8
      ctx.beginPath()
      ctx.moveTo(cx, CY)
      ctx.lineTo(cx, ey)
      ctx.stroke()
      ctx.lineWidth = 9
      ctx.beginPath()
      ctx.moveTo(cx, ey)
      ctx.lineTo(cx + 24, ey)
      ctx.stroke()
      ctx.fillStyle = ez > 0 ? '#3a3640' : WIRE
      ctx.beginPath()
      ctx.arc(cx, CY, 7, 0, Math.PI * 2)
      ctx.fill()

      // copinho de saída
      ctx.fillStyle = WIRE
      ctx.beginPath()
      ctx.ellipse(CUP.x, CUP.y + 6, 22, 9, 0, 0, Math.PI)
      ctx.lineTo(CUP.x - 22, CUP.y - 2)
      ctx.ellipse(CUP.x, CUP.y - 2, 22, 8, 0, Math.PI, 0, true)
      ctx.closePath()
      ctx.fill()
      ctx.fillRect(CUP.x + 14, CUP.y - 4, XL - CUP.x - 14, 8)

      // bolinha sorteada saindo
      const now = performance.now()
      if (st.release) {
        const p = Math.min(1, (now - st.release.t0) / RELEASE_MS)
        const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2
        const x0 = CX - R + 30
        const y0 = CY + 40
        const x1 = CX - R - 4
        const y1 = CY - 26
        const x2 = CUP.x
        const y2 = CUP.y - 14
        const x = (1 - e) * (1 - e) * x0 + 2 * (1 - e) * e * x1 + e * e * x2
        const y = (1 - e) * (1 - e) * y0 + 2 * (1 - e) * e * y1 + e * e * y2
        drawPinkBall(x, y, 11 + 3 * e)
      } else if (st.cupBall) {
        drawPinkBall(CUP.x, CUP.y - 14, 14)
      }
    }

    const tick = (now) => {
      const st = s.current
      const dt = Math.min(0.033, (now - last) / 1000)
      last = now

      let target = 0
      if (st.spinStart != null && !st.release) {
        const e = now - st.spinStart
        target = e < SPIN_MS ? OMEGA_MAX : 0
        if (e >= SPIN_MS && st.omega < 0.6) {
          st.release = { t0: now }
          // a bolinha que sai é uma de baixo, perto da saída
          if (st.balls.length) {
            let bi = 0
            let best = Infinity
            st.balls.forEach((b, i) => {
              const d = Math.hypot(b.x + INNER * 0.6, b.y - INNER * 0.5)
              if (d < best) {
                best = d
                bi = i
              }
            })
            st.balls.splice(bi, 1)
          }
        }
      }
      if (st.release && now - st.release.t0 >= RELEASE_MS) {
        st.release = null
        st.spinStart = null
        st.cupBall = true
        props.current.onReleased?.()
      }

      const rate = target > st.omega ? 1.8 : 2.6
      st.omega += (target - st.omega) * Math.min(1, dt * rate)
      if (target === 0 && st.omega < 0.05) st.omega = 0
      st.theta += st.omega * dt

      syncBalls()
      physics(dt / 2)
      physics(dt / 2)
      draw()
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="cage" aria-label="Globo do bingo" />
}

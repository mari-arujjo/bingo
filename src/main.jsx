import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Telas maiores que um notebook: aumenta tudo proporcionalmente,
// como se fosse um zoom, pra manter a cara do layout no notebook.
const BASE_W = 1600
const BASE_H = 900
function ajustarZoom() {
  const z = Math.max(1, Math.min(window.innerWidth / BASE_W, window.innerHeight / BASE_H))
  document.documentElement.style.setProperty('--z', z.toFixed(3))
}
ajustarZoom()
window.addEventListener('resize', ajustarZoom)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

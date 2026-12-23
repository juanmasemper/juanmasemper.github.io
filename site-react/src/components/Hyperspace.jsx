import React, { useEffect, useRef } from 'react'

// Teseracto (hipercubo 4D): 16 vértices (±1, ±1, ±1, ±1) y 32 aristas entre vértices
// que difieren en una sola coordenada.
const VERTICES = Array.from({ length: 16 }, (_, i) => [0, 1, 2, 3].map(bit => (i >> bit) & 1 ? 1 : -1))
const EDGES = []
VERTICES.forEach((_, i) => [0, 1, 2, 3].forEach(bit => {
  const j = i ^ (1 << bit)
  if(i < j) EDGES.push([i, j])
}))

// Rotación en el plano formado por los ejes a y b (en 4D se rota sobre planos, no ejes).
function rotate(p, a, b, angle){
  const c = Math.cos(angle), s = Math.sin(angle)
  const pa = p[a], pb = p[b]
  p[a] = pa * c - pb * s
  p[b] = pa * s + pb * c
}

function hexToRgb(color){
  const m = color.trim().match(/^#([0-9a-f]{6})$/i)
  if(!m) return [124, 92, 255]
  const n = parseInt(m[1], 16)
  return [n >> 16, (n >> 8) & 255, n & 255]
}

const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t))
const clamp01 = v => Math.min(Math.max(v, 0), 1)
const easeOut = t => 1 - Math.pow(1 - t, 3)
const easeInOut = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

export default function Hyperspace(){
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0, height = 0, dpr = 1, raf = 0
    // Duración del cuadro en unidades de 60 fps: así la velocidad no depende de la frecuencia del monitor.
    let lastTime = null, dt = 1
    let colors = { a: [124, 92, 255], b: [34, 211, 238], light: false }
    let pointer = { x: 0, y: 0 }, eased = { x: 0, y: 0 }
    let lastScroll = window.scrollY, scrollVelocity = 0, wPhase = 0
    let particles = []
    // Entrada: "appear" hace crecer la escena y "unfold" despliega la cuarta dimensión.
    let born = null, appear = reduce ? 1 : 0, unfold = reduce ? 1 : 0
    // Cambio de página: salto de partículas y el teseracto se repliega y vuelve a desplegarse.
    let travel = -Infinity
    let travelPending = false

    const readColors = () => {
      const style = getComputedStyle(document.documentElement)
      colors = {
        a: hexToRgb(style.getPropertyValue('--accent')),
        b: hexToRgb(style.getPropertyValue('--accent2')),
        light: document.documentElement.dataset.theme === 'light'
      }
    }

    const spawn = (z = Math.random()) => ({ x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2, z })

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = width + 'px'
      canvas.style.height = height + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = width < 640 ? 60 : 140
      particles = Array.from({ length: count }, () => spawn())
    }

    // Campo de partículas que avanza hacia la cámara; el scroll lo acelera.
    const drawParticles = speed => {
      const fov = Math.min(width, height) * 0.9
      const project = (p, z) => [
        width / 2 + (p.x - eased.x * 0.15 * (1 - z)) * fov / z * 0.5,
        height / 2 + (p.y - eased.y * 0.15 * (1 - z)) * fov / z * 0.5
      ]
      for(const p of particles){
        p.z -= speed * dt
        if(p.z <= 0.02) Object.assign(p, spawn(1))
        const [sx, sy] = project(p, p.z)
        if(sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20){ Object.assign(p, spawn(1)); continue }
        const near = 1 - p.z
        const [r, g, b] = mix(colors.a, colors.b, near)
        const color = `rgba(${r},${g},${b},${(colors.light ? 0.35 : 0.6) * near})`
        // A alta velocidad cada partícula deja una estela, como un salto al hiperespacio.
        if(speed > 0.006){
          const [tx, ty] = project(p, Math.min(p.z + speed * 7, 1))
          ctx.strokeStyle = color
          ctx.lineWidth = 0.4 + near * 1.6
          ctx.beginPath()
          ctx.moveTo(tx, ty)
          ctx.lineTo(sx, sy)
          ctx.stroke()
        } else {
          ctx.fillStyle = color
          ctx.beginPath()
          ctx.arc(sx, sy, 0.4 + near * 1.8, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    const drawTesseract = (time, cx, cy, size, alpha) => {
      const t = time * 0.00016
      // Destello de los vértices mientras se despliega la cuarta dimensión.
      const flash = Math.sin(unfold * Math.PI)
      const projected = VERTICES.map(v => {
        const p = v.slice()
        // Con unfold = 0 la coordenada W es nula y el teseracto es un cubo 3D;
        // al crecer, el cubo interior y el exterior se separan en la cuarta dimensión.
        p[3] *= unfold
        rotate(p, 0, 3, t * 1.1 + wPhase)        // plano XW
        rotate(p, 1, 3, t * 0.7)                 // plano YW
        rotate(p, 2, 3, t * 0.5 + wPhase * 0.6)  // plano ZW
        rotate(p, 0, 1, t * 0.3)                 // plano XY
        // Proyección 4D → 3D: perspectiva sobre el eje W.
        const k4 = 1 / (3 - p[3])
        const q = [p[0] * k4, p[1] * k4, p[2] * k4]
        // Rotación 3D según el puntero, luego proyección 3D → 2D.
        rotate(q, 1, 2, 0.35 + eased.y * 0.5)
        rotate(q, 0, 2, eased.x * 0.7)
        const k3 = 1 / (2.6 - q[2])
        return { x: cx + q[0] * k3 * size, y: cy + q[1] * k3 * size, w: (p[3] + 1) / 2, depth: k3 }
      })

      ctx.lineCap = 'round'
      for(const [i, j] of EDGES){
        const a = projected[i], b = projected[j]
        const [r, g, bl] = mix(colors.a, colors.b, (a.w + b.w) / 2)
        ctx.strokeStyle = `rgba(${r},${g},${bl},${alpha * (0.35 + (a.w + b.w) * 0.3)})`
        ctx.lineWidth = 0.6 + (a.depth + b.depth) * 0.9
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }
      for(const v of projected){
        const [r, g, b] = mix(colors.a, colors.b, v.w)
        const radius = 1.5 + v.depth * 2.2 + flash * 3
        // Halo con degradado: mismo efecto que shadowBlur, que es de lo más caro del canvas.
        if(!colors.light){
          const halo = radius + 8 + flash * 18
          const glow = ctx.createRadialGradient(v.x, v.y, radius * 0.5, v.x, v.y, halo)
          glow.addColorStop(0, `rgba(${r},${g},${b},${alpha * 0.55})`)
          glow.addColorStop(1, `rgba(${r},${g},${b},0)`)
          ctx.fillStyle = glow
          ctx.beginPath()
          ctx.arc(v.x, v.y, halo, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`
        ctx.beginPath()
        ctx.arc(v.x, v.y, radius, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    // En pausa durante las transiciones (el navegador ya está animando toda la pantalla)
    // y en las páginas de proyecto, donde el fondo no se ve.
    const paused = () => 'vt' in document.documentElement.dataset || 'project' in document.documentElement.dataset

    const frame = time => {
      raf = 0
      const still = paused()
      if(!still && travelPending){ travelPending = false; travel = time }
      dt = lastTime === null ? 1 : Math.min((time - lastTime) / (1000 / 60), 3)
      lastTime = time
      if(born === null && !still) born = time
      const age = time - (born ?? time)
      if(!reduce){
        appear = easeOut(clamp01(age / 1400))
        unfold = easeInOut(clamp01((age - 700) / 2200))
        const trip = clamp01((time - travel) / 1300)
        if(trip < 1) unfold *= 1 - Math.sin(trip * Math.PI) * 0.92
      }
      const scroll = window.scrollY
      scrollVelocity += ((scroll - lastScroll) / dt - scrollVelocity) * (1 - Math.pow(0.85, dt))
      lastScroll = scroll
      // El scroll empuja la rotación a través de la cuarta dimensión.
      wPhase = scroll * 0.0016
      const follow = 1 - Math.pow(0.95, dt)
      eased.x += (pointer.x - eased.x) * follow
      eased.y += (pointer.y - eased.y) * follow

      ctx.clearRect(0, 0, width, height)
      const warp = Math.pow(1 - appear, 2) * 0.035 + Math.pow(1 - clamp01((time - travel) / 1100), 2) * 0.03
      drawParticles(0.0012 + warp + Math.min(Math.abs(scrollVelocity), 60) * 0.0004)

      const mobile = width < 640
      const size = Math.min(width, height) * (mobile ? 0.5 : 0.62) * appear
      // El teseracto se desplaza de lado a lado a medida que se recorre la página.
      const sway = Math.sin(scroll * 0.0011 + 0.9)
      const cx = width / 2 + sway * width * (mobile ? 0.2 : 0.36)
      const cy = height * 0.48 + Math.cos(scroll * 0.0008) * height * 0.06
      drawTesseract(time, cx, cy, size, (colors.light ? 0.5 : 0.7) * (mobile ? 0.45 : 1) * appear)

      if(!reduce && !document.hidden && !still) raf = requestAnimationFrame(frame)
    }

    const start = () => { if(!raf) raf = requestAnimationFrame(frame) }
    const onPointer = e => {
      if(e.pointerType !== 'mouse') return
      pointer = { x: (e.clientX / width - 0.5) * 2, y: (e.clientY / height - 0.5) * 2 }
    }
    const onVisibility = () => { if(!document.hidden && !reduce) start() }
    const onResize = () => { resize(); start() }
    let lastPath = window.location.pathname
    const onTravel = () => {
      if(window.location.pathname === lastPath) return
      lastPath = window.location.pathname
      travelPending = true
      start()
    }
    const themeObserver = new MutationObserver(changes => {
      if(changes.some(change => change.attributeName !== 'data-vt')) readColors()
      start()
    })

    readColors()
    resize()
    start()
    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onPointer, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('routechange', onTravel)
    window.addEventListener('popstate', onTravel)
    if(reduce) window.addEventListener('scroll', start, { passive: true })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-project', 'data-vt'] })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointer)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('routechange', onTravel)
      window.removeEventListener('popstate', onTravel)
      window.removeEventListener('scroll', start)
      themeObserver.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} className="hyperspace" aria-hidden="true" />
}

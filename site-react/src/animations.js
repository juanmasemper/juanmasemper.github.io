const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

let revealObserver = null

// Observa los .reveal que todavía no se mostraron. Se llama en cada cambio de ruta.
export function observeReveals(){
  const items = document.querySelectorAll('.reveal:not(.is-visible)')
  if(!('IntersectionObserver' in window)){
    items.forEach(el => el.classList.add('is-visible'))
    return
  }
  if(!revealObserver){
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if(!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        revealObserver.unobserve(entry.target)
      })
    }, { threshold: 0.1 })
  }
  items.forEach(el => revealObserver.observe(el))
}

// Muestra sin animar las secciones que ya están en pantalla (o más arriba) al llegar desde otra página.
export function settleReveals(){
  // Primero medir todo y después escribir: alternarlo obliga a recalcular el layout en cada vuelta.
  const onScreen = [...document.querySelectorAll('.reveal:not(.is-visible)')]
    .filter(el => el.getBoundingClientRect().top < window.innerHeight)
  onScreen.forEach(el => el.classList.add('is-visible', 'is-settled'))
}

// Expone puntero y scroll como variables CSS para el fondo 3D, el spotlight y la barra de progreso.
// Van en cada elemento y no en <html>: ahí las heredaría toda la página y cada movimiento del mouse
// recalcularía los estilos de todos los nodos.
function initSceneVars(){
  const scene = document.querySelector('.bg3d')
  const spotlight = document.querySelector('.spotlight')
  const progress = document.querySelector('.scroll-progress')
  if(!scene || !spotlight || !progress) return
  let frame = 0
  let pointer = { x: 0.5, y: 0.5, px: -999, py: -999 }

  const paint = () => {
    frame = 0
    const max = document.documentElement.scrollHeight - window.innerHeight
    scene.style.setProperty('--mx', ((pointer.x - 0.5) * 2).toFixed(3))
    scene.style.setProperty('--my', ((pointer.y - 0.5) * 2).toFixed(3))
    spotlight.style.setProperty('--cx', pointer.px + 'px')
    spotlight.style.setProperty('--cy', pointer.py + 'px')
    scene.style.setProperty('--sy', String(window.scrollY))
    progress.style.setProperty('--progress', max > 0 ? (window.scrollY / max).toFixed(4) : '0')
  }
  const schedule = () => { if(!frame) frame = requestAnimationFrame(paint) }

  window.addEventListener('pointermove', e => {
    if(e.pointerType !== 'mouse') return
    pointer = { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight, px: e.clientX, py: e.clientY }
    schedule()
  }, { passive: true })
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
  schedule()
}

// Inclinación 3D por delegación: cualquier elemento con [data-tilt="grados"].
function initTilt(){
  let active = null

  const reset = el => {
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
    el.classList.remove('is-tilting')
  }

  window.addEventListener('pointermove', e => {
    if(e.pointerType !== 'mouse') return
    const el = e.target instanceof Element ? e.target.closest('[data-tilt]') : null
    if(active && active !== el) reset(active)
    active = el
    if(!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const max = parseFloat(el.dataset.tilt) || 8
    el.style.setProperty('--rx', ((0.5 - py) * max * 2).toFixed(2) + 'deg')
    el.style.setProperty('--ry', ((px - 0.5) * max * 2).toFixed(2) + 'deg')
    el.style.setProperty('--gx', (px * 100).toFixed(1) + '%')
    el.style.setProperty('--gy', (py * 100).toFixed(1) + '%')
    el.classList.add('is-tilting')
  }, { passive: true })

  document.addEventListener('pointerleave', () => { if(active){ reset(active); active = null } })
}

// Magnificación tipo dock para los elementos de una lista [data-magnify]: crece el que está bajo el
// cursor, los vecinos acompañan según la distancia y la fila se abre para que no se pisen.
const MAGNIFY = { grow: 0.2, radius: 120, bleed: 12 }

function initMagnify(){
  const docks = new Map()
  let frame = 0
  let last = 0

  // offsetLeft/offsetTop ignoran las transformaciones: dan la posición de reposo.
  const measure = list => {
    const rows = new Map()
    for(const el of list.children){
      const item = { el, left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight, scale: 1, x: 0, toScale: 1, toX: 0 }
      if(!rows.has(item.top)) rows.set(item.top, [])
      rows.get(item.top).push(item)
    }
    return { rows: [...rows.values()], width: list.offsetWidth }
  }

  const aim = (dock, px, py) => {
    for(const row of dock.rows){
      const dy = Math.abs(py - (row[0].top + row[0].height / 2)) * 1.6
      let before = 0
      let anchor = 0
      for(const item of row){
        // Distancia al borde del chip, no al centro: así los anchos y los cortos responden igual.
        const dx = Math.max(item.left - px, px - item.left - item.width, 0)
        const near = Math.max(0, 1 - Math.hypot(dx, dy) / MAGNIFY.radius)
        item.toScale = 1 + MAGNIFY.grow * near * near * (3 - 2 * near)
        const extra = item.width * (item.toScale - 1)
        item.toX = before + extra / 2
        anchor += extra * Math.min(Math.max((px - item.left) / item.width, 0), 1)
        before += extra
      }
      // El punto bajo el cursor queda quieto, salvo que la fila se salga de la tarjeta.
      const end = row[row.length - 1]
      const right = end.left + end.width + before - anchor
      let shift = -anchor - Math.max(0, right - dock.width - MAGNIFY.bleed)
      shift = Math.max(shift, -MAGNIFY.bleed - row[0].left)
      row.forEach(item => { item.toX += shift })
    }
  }

  const release = dock => dock.rows.flat().forEach(item => { item.toScale = 1; item.toX = 0 })

  const paint = time => {
    const follow = 1 - Math.exp(-Math.min(time - last, 48) / 70)
    last = time
    let moving = false
    docks.forEach((dock, list) => {
      let resting = true
      for(const item of dock.rows.flat()){
        item.scale += (item.toScale - item.scale) * follow
        item.x += (item.toX - item.x) * follow
        if(Math.abs(item.toScale - item.scale) < 0.0005 && Math.abs(item.toX - item.x) < 0.05){
          item.scale = item.toScale
          item.x = item.toX
        } else moving = true
        const idle = item.scale === 1 && item.x === 0
        if(!idle) resting = false
        item.el.style.scale = idle ? '' : item.scale.toFixed(4)
        item.el.style.translate = idle ? '' : item.x.toFixed(2) + 'px'
      }
      if(resting && dock !== active) docks.delete(list)
    })
    frame = moving ? requestAnimationFrame(paint) : 0
  }
  const start = () => {
    if(frame) return
    last = performance.now()
    frame = requestAnimationFrame(paint)
  }

  let active = null
  const leave = () => {
    if(!active) return
    release(active)
    active = null
    start()
  }

  window.addEventListener('pointermove', e => {
    if(e.pointerType !== 'mouse') return
    const list = e.target instanceof Element ? e.target.closest('[data-magnify]') : null
    if(!list) return leave()
    if(!docks.has(list)) docks.set(list, measure(list))
    const dock = docks.get(list)
    if(active !== dock){ leave(); active = dock }
    const rect = list.getBoundingClientRect()
    aim(dock, e.clientX - rect.left, e.clientY - rect.top)
    start()
  }, { passive: true })
  document.documentElement.addEventListener('pointerleave', leave)
  window.addEventListener('scroll', leave, { passive: true })
  window.addEventListener('resize', leave)
}

export function initEffects(){
  if(typeof window === 'undefined') return
  if(reduceMotion()) return
  initSceneVars()
  initTilt()
  initMagnify()
}

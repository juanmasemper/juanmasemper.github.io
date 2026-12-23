import { flushSync } from 'react-dom'
import { projects } from './projects'

const root = document.documentElement
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

let current = null

// Envuelve un cambio de estado de React en una View Transition: el navegador funde lo viejo con lo nuevo.
// "kind" queda en <html data-vt="..."> para que styles.css elija la coreografía de cada caso.
// Si el navegador no la soporta (o se pidió reducir movimiento), el cambio se aplica directo.
export function withTransition(kind, update, after){
  if(!document.startViewTransition || reduceMotion()){
    flushSync(update)
    return after?.()
  }
  root.dataset.vt = kind
  const transition = document.startViewTransition(() => {
    flushSync(update)
    return after?.()
  })
  current = transition
  // Si otra transición la interrumpe, "ready" se rechaza: es esperable y no hay nada que corregir.
  transition.ready.catch(() => {})
  transition.finished.catch(() => {}).then(() => {
    if(current !== transition) return
    current = null
    delete root.dataset.vt
    clearShot()
  })
}

/* ---------- Elemento compartido: la captura del proyecto ---------- */
const SHOT = 'project-shot'
const slugOf = path => path.match(/^\/proyectos\/([^/]+)\/?$/)?.[1]
const cardShot = slug => document.querySelector(`.thumb[data-shot="${CSS.escape(slug)}"]`)
const pageShot = () => document.querySelector('.showcase-shot')

function clearShot(){
  document.querySelectorAll('.thumb,.showcase-shot').forEach(el => { el.style.viewTransitionName = '' })
}

function inViewport(el){
  const rect = el.getBoundingClientRect()
  return rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight
}

// Espera a que la captura tenga dimensiones, sin demorar nunca la navegación más de 250 ms.
function imageReady(img){
  if(!img || (img.complete && img.naturalWidth)) return
  return Promise.race([img.decode().catch(() => {}), new Promise(resolve => setTimeout(resolve, 250))])
}

// Cambio de página. Entre una tarjeta y su proyecto (ida y vuelta) la captura es el mismo objeto.
// "back": se llegó con atrás/adelante del navegador, que restaura el scroll donde estaba la tarjeta.
export function routeTransition(from, to, update, back = false){
  const opening = !slugOf(from) && slugOf(to)
  const closing = slugOf(from) && !slugOf(to) && (back || window.location.hash === '#projects')
  const slug = opening || (closing ? slugOf(from) : null)
  const project = projects.find(p => p.slug === slug)

  clearShot()
  const source = project && (opening ? cardShot(slug) : pageShot())
  const shared = source && inViewport(source)
  if(shared){
    source.style.viewTransitionName = SHOT
    root.style.setProperty('--shot-fit', project.previewFit || 'cover')
    root.style.setProperty('--shot-bg', project.previewFit ? project.previewBackground || '#15110e' : 'transparent')
  }

  withTransition(opening ? 'open' : closing ? 'close' : 'route', update, () => {
    if(source) source.style.viewTransitionName = ''
    if(!project) return
    const finish = () => {
      const target = opening ? pageShot() : cardShot(slug)
      if(shared && target && inViewport(target)) target.style.viewTransitionName = SHOT
      // Sin tarjeta a la vista no hay a dónde viajar: queda en un crossfade común.
      else if(closing) root.dataset.vt = 'route'
    }
    const waiting = opening && imageReady(pageShot())
    return waiting ? waiting.then(finish) : finish()
  })
}

// Al cambiar de página el foco quedaría perdido en <body>. Al abrir va al título; al volver, al enlace de donde se salió.
export function focusPage(from){
  const card = !slugOf(window.location.pathname) && cardShot(slugOf(from) || '')
  const link = card && inViewport(card) && (card.closest('a') || card.closest('.project-feature')?.querySelector('a'))
  const hash = window.location.hash
  const target = link || (hash && document.querySelector(`${hash} h2`)) || document.querySelector('main h1')
  if(!target) return
  if(!link) target.tabIndex = -1
  target.focus({ preventScroll: true })
}

// Al volver de un proyecto, deja a la vista la tarjeta de la que se había salido.
export function revealCard(path){
  const card = cardShot(slugOf(path) || '')?.closest('.project,.project-feature')
  if(!card) return
  const rect = card.getBoundingClientRect()
  if(rect.top < 80 || rect.bottom > window.innerHeight) card.scrollIntoView({ block: 'center', behavior: 'instant' })
}

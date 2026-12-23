import React, { useEffect, useRef, useState } from 'react'
import { routeTransition } from './transitions'

// Router mínimo con la History API: rutas reales (/proyectos/slug) sin sumar dependencias.
let lastNavigation = 'push'
let previousPath = null

export function navigate(to){
  // Ya está en esa dirección, pero quizás desplazado: el enlace igual tiene que llevar a su lugar.
  if(to === window.location.pathname + window.location.hash){
    if(!scrollToHash(window.location.hash)) window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  // Guarda la posición actual para restaurarla al volver con el botón "atrás".
  window.history.replaceState({ ...window.history.state, scrollY: window.scrollY }, '')
  const target = new URL(to, window.location.href)
  const samePage = target.pathname === window.location.pathname
  window.history.pushState({}, '', to)
  lastNavigation = 'push'
  // Misma página, otra ancla: alcanza con desplazarse, no hay ruta nueva que renderizar.
  if(samePage){
    if(target.hash) scrollToHash(target.hash)
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  window.dispatchEvent(new Event('routechange'))
}

export function getLastNavigation(){ return lastNavigation }

// Ruta anterior, o null si todavía es la primera página que se abre.
export function getPreviousPath(){ return previousPath }

// Desplaza hasta una sección dejando lugar para el header fijo.
export function scrollToHash(hash, behavior = 'smooth'){
  const el = hash && document.querySelector(hash)
  if(!el) return false
  const offset = document.querySelector('.site-header')?.offsetHeight || 0
  // offsetTop ignora las transformaciones 3D de la transición de página, que alterarían la medida.
  let top = 0
  for(let node = el; node; node = node.offsetParent) top += node.offsetTop
  window.scrollTo({ top: top - offset - 12, behavior })
  return true
}

export function useRoute(){
  const [path, setPath] = useState(window.location.pathname)
  const rendered = useRef(path)
  useEffect(() => {
    if('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
    const commit = () => {
      const to = window.location.pathname
      if(to === rendered.current) return
      previousPath = rendered.current
      rendered.current = to
      setPath(to)
    }
    const change = () => {
      if(window.location.pathname !== rendered.current) routeTransition(rendered.current, window.location.pathname, commit, lastNavigation === 'pop')
    }
    const onPush = change
    const onPop = e => {
      lastNavigation = 'pop'
      // Entre anclas de la misma página no cambia la ruta: solo hay que volver a la posición guardada o a la sección.
      if(window.location.pathname === rendered.current){
        const saved = e.state?.scrollY
        if(typeof saved === 'number') window.scrollTo({ top: saved, behavior: 'smooth' })
        else if(!scrollToHash(window.location.hash)) window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      // El gesto de "atrás" de algunos navegadores ya trae su propia animación: no sumar otra.
      if(e.hasUAVisualTransition) commit()
      else change()
    }
    window.addEventListener('routechange', onPush)
    window.addEventListener('popstate', onPop)
    return () => {
      window.removeEventListener('routechange', onPush)
      window.removeEventListener('popstate', onPop)
    }
  }, [])
  return path
}

export function Link({ to, onClick, ...props }){
  const handleClick = e => {
    onClick?.(e)
    if(e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to)
  }
  return <a href={to} onClick={handleClick} {...props} />
}

import React, { useEffect, useState } from 'react'

// Router mínimo con la History API: rutas reales (/proyectos/slug) sin sumar dependencias.
let lastNavigation = 'push'

export function navigate(to){
  if(to === window.location.pathname + window.location.hash) return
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
  useEffect(() => {
    if('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
    const onPush = () => setPath(window.location.pathname)
    const onPop = () => { lastNavigation = 'pop'; setPath(window.location.pathname) }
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

import React, { useId } from 'react'

// Monograma JS dentro de un cubo en perspectiva: la proyección de una cara de
// teseracto, con el vértice luminoso como acento de la marca.
const LETTER_J = 'M30 15V35a6.5 6.5 0 0 1-13 0'
const LETTER_S = 'M50 15H42.5a5.75 5.75 0 0 0 0 11.5h1a5.75 5.75 0 0 1 0 11.5H35'
const CUBE = 'M4 22H42V60H4ZM4 22 22 4M42 22 60 4M42 60 60 42M4 60 22 42M22 4H60V42H22Z'

export default function Logo({ size = 40, className = '' }){
  // useId devuelve ":r0:"; los dos puntos rompen la referencia url(#...).
  const gradient = 'logo-gradient-' + useId().replace(/:/g, '')
  return (
    <svg className={`logo-mark ${className}`} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id={gradient} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" style={{stopColor: 'var(--accent)'}} />
          <stop offset=".55" stopColor="#5b8cff" />
          <stop offset="1" style={{stopColor: 'var(--accent2)'}} />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#${gradient})`} strokeLinecap="round" strokeLinejoin="round">
        <path className="logo-cube" d={CUBE} strokeWidth="1.8" pathLength="1" />
        <g className="logo-halo" strokeWidth="10">
          <path d={LETTER_J} />
          <path d={LETTER_S} />
        </g>
        <path className="logo-letter" d={LETTER_J} strokeWidth="5" pathLength="1" />
        <path className="logo-letter" d={LETTER_S} strokeWidth="5" pathLength="1" />
        <circle className="logo-vertex" cx="60" cy="4" r="3" stroke="none" />
      </g>
    </svg>
  )
}

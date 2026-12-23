import React, { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n'
import { Link } from '../router'
import Logo from './Logo'

const SECTIONS = ['projects', 'experience', 'skills', 'about', 'contact']

export default function Header({theme, lang, onLanguageChange, onToggleTheme}){
  const {t} = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const close = () => setMenuOpen(false)
  const toggleRef = useRef(null)

  // Escape cierra el menú y devuelve el foco al botón; si el foco sale del menú, se cierra para no tapar la página.
  useEffect(() => {
    if(!menuOpen) return
    const onKey = e => { if(e.key === 'Escape'){ close(); toggleRef.current.focus() } }
    const onFocus = e => { if(!e.target.closest('.header-actions')) close() }
    document.addEventListener('keydown', onKey)
    document.addEventListener('focusin', onFocus)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('focusin', onFocus) }
  }, [menuOpen])

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label={`Juan Manuel Semper · ${t.nav.home}`}>
        <Logo size={38} />
        <span className="wordmark">juan<b>semper</b><i>/dev</i></span>
      </Link>
      <div className="header-actions">
        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          <Link to="/" onClick={close}>{t.nav.home}</Link>
          {SECTIONS.map(id => <Link key={id} to={`/#${id}`} onClick={close}>{t.nav[id]}</Link>)}
        </nav>
        <button className="icon-btn language-toggle" type="button" onClick={() => onLanguageChange(lang === 'es' ? 'en' : 'es')} aria-label={t.language.change}>{lang.toUpperCase()}</button>
        <button className="icon-btn theme-toggle" type="button" onClick={onToggleTheme} aria-label={t.theme.change}>{theme === 'dark' ? '☼' : '☾'}</button>
        <button ref={toggleRef} className="icon-btn menu-toggle" type="button" onClick={() => setMenuOpen(open => !open)} aria-label={t.menu.open} aria-expanded={menuOpen}>
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  )
}

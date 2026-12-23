import React from 'react'
import { useLanguage } from '../i18n'
import Logo from './Logo'
import VisitorCounter from './VisitorCounter'

export default function Footer(){
  const {t} = useLanguage()
  return (
    <footer className="footer">
      <Logo size={44} className="footer-logo" />
      <p className="footer-tagline">{t.footer.tagline}</p>
      <p>© {new Date().getFullYear()} Juan Manuel Semper</p>
      <VisitorCounter />
    </footer>
  )
}

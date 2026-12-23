import React from 'react'
import { useLanguage } from '../i18n'
import { Link } from '../router'

export default function Hero(){
  const {t} = useLanguage()
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Juan Manuel Semper</h1>
        <p className="hero-role">{t.hero.role}</p>
        <p className="hero-summary">{t.hero.summary}</p>
        <div className="cta">
          <Link className="btn btn-primary" to="/#projects">{t.hero.projects}</Link>
          <a className="btn btn-ghost" href="/CV-SEMPERJUANMANUEL.pdf" download>{t.hero.cv}</a>
        </div>
        <p className="hero-meta">{t.hero.meta}</p>
      </div>
      {/* data-tesseract: Hyperspace dibuja el teseracto alrededor de este elemento */}
      <div className="hero-face" data-tesseract>
        <img src="/images/JuanmaFoto.webp" alt="Juan Manuel Semper" width="720" height="720" fetchpriority="high" />
      </div>
    </section>
  )
}

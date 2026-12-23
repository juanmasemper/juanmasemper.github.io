import React, { useLayoutEffect, useState } from 'react'
import { LanguageContext, translations } from './i18n'
import { useRoute, getLastNavigation, getPreviousPath, scrollToHash } from './router'
import { observeReveals, settleReveals } from './animations'
import { withTransition, revealCard } from './transitions'
import Header from './components/Header'
import Background3D from './components/Background3D'
import Hero from './components/Hero'
import Stats from './components/Stats'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import ProjectPage from './components/ProjectPage'
import Footer from './components/Footer'

function Home(){
  return (
    <main className="container">
      <Hero />
      <div className="reveal"><Stats /></div>
      <div className="reveal section-card"><About /></div>
      <div className="reveal section-card"><Skills /></div>
      <div className="reveal section-card"><Experience /></div>
      <div className="reveal section-card"><Projects /></div>
      <div className="reveal section-card"><Contact /></div>
    </main>
  )
}

function App(){
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark')
  const [lang, setLang] = useState(() => localStorage.getItem('portfolio-language') || 'es')
  const path = useRoute()
  const projectSlug = path.match(/^\/proyectos\/([^/]+)\/?$/)?.[1]

  // useLayoutEffect: el tema y el idioma tienen que estar aplicados cuando el crossfade captura lo nuevo.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useLayoutEffect(() => {
    document.documentElement.lang = lang
    localStorage.setItem('portfolio-language', lang)
  }, [lang])

  // Al cambiar de ruta: volver a la posición guardada (botón atrás), ir al ancla o arrancar arriba.
  useLayoutEffect(() => {
    const saved = window.history.state?.scrollY
    const hash = window.location.hash
    if(getLastNavigation() === 'pop' && typeof saved === 'number'){
      window.scrollTo({ top: saved, behavior: 'instant' })
    } else if(!scrollToHash(hash, 'instant')){
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    const previous = getPreviousPath()
    if(previous){
      // Se llega fundiendo desde otra página: lo que ya está en pantalla no repite su entrada.
      settleReveals()
      if(hash === '#projects') revealCard(previous)
      settleReveals()
    }
    observeReveals()
  }, [path])

  return (
    <LanguageContext.Provider value={{lang, t: translations[lang]}}>
      <div className="app">
        <div className="scroll-progress" aria-hidden="true" />
        <div className="spotlight" aria-hidden="true" />
        <Background3D />
        <Header theme={theme} lang={lang} onLanguageChange={next => withTransition('language', () => setLang(next))} onToggleTheme={() => withTransition('theme', () => setTheme(current => current === 'dark' ? 'light' : 'dark'))} />
        <div className={`route ${getPreviousPath() ? 'arrived' : ''}`} key={projectSlug || 'home'}>
          {projectSlug ? <ProjectPage slug={projectSlug} /> : <Home />}
        </div>
        <Footer />
      </div>
    </LanguageContext.Provider>
  )
}

export default App

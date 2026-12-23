import React, { useEffect, useLayoutEffect } from 'react'
import { useLanguage, localize } from '../i18n'
import { Link } from '../router'
import { projects, projectPath } from '../projects'

const SITE = 'https://juanmasemper-github-io-lac.vercel.app'

function setMeta(title, description, path){
  document.title = title
  document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE + path)
}

// Aplica la identidad visual del proyecto a toda la página mientras está abierta.
function useProjectTheme(project){
  useLayoutEffect(() => {
    const theme = project?.theme
    if(!theme) return
    const root = document.documentElement
    Object.entries(theme.vars).forEach(([name, value]) => root.style.setProperty(name, value))
    root.style.setProperty('color-scheme', theme.scheme)
    root.dataset.project = project.slug
    let fonts = null
    if(theme.fonts){
      fonts = document.createElement('link')
      fonts.rel = 'stylesheet'
      fonts.href = `https://fonts.googleapis.com/css2?${theme.fonts}&display=swap`
      document.head.appendChild(fonts)
    }
    return () => {
      Object.keys(theme.vars).forEach(name => root.style.removeProperty(name))
      root.style.removeProperty('color-scheme')
      delete root.dataset.project
      fonts?.remove()
    }
  }, [project])
}

export default function ProjectPage({ slug }){
  const {lang, t} = useLanguage()
  const index = projects.findIndex(p => p.slug === slug)
  const project = projects[index]
  const title = project && localize(project.title, lang)
  useProjectTheme(project)

  useEffect(() => {
    if(!project) return
    const defaults = { title: document.title, description: document.querySelector('meta[name="description"]')?.content }
    setMeta(`${title} | Juan Manuel Semper`, project.desc[lang], projectPath(project.slug))
    return () => setMeta(defaults.title, defaults.description, '/')
  }, [project, lang])

  if(!project){
    return (
      <main className="container project-page">
        <div className="section-card not-found">
          <h1>{t.projectPage.notFound}</h1>
          <Link to="/#projects" className="btn btn-primary">{t.projectPage.back}</Link>
        </div>
      </main>
    )
  }

  const prev = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]
  const host = project.link ? new URL(project.link).host : `${t.projectPage.screenshot} · ${title}`

  return (
    <main className="container project-page" key={project.slug}>
      <Link to="/#projects" className="back-link"><span aria-hidden="true">←</span> {t.projectPage.back}</Link>

      <header className="case-hero">
        <p className="eyebrow">{t.projects.categories[project.category]}{project.context && <> · {project.context[lang]}</>}</p>
        <h1>{title}</h1>
        <p className="case-summary">{project.desc[lang]}</p>
        <div className="cta case-cta">
          {project.link && <a className="btn btn-primary" href={project.link} target="_blank" rel="noreferrer">{t.projectPage.live} ↗</a>}
          {project.code && <a className="btn btn-ghost" href={project.code} target="_blank" rel="noreferrer">{t.projectPage.code} ↗</a>}
        </div>
      </header>

      <figure className="showcase tilt" data-tilt="6">
        <div className="browser-bar" aria-hidden="true">
          <span className="dots"><i /><i /><i /></span>
          <span className="url">{host}</span>
        </div>
        <img className="showcase-shot" src={project.img} alt={`${t.projectPage.screenshot}: ${title}`} style={{backgroundColor: project.previewBackground}} />
      </figure>

      <section className="section-card case-section">
        <p className="eyebrow">01 · {t.projectPage.overview}</p>
        <h2>{t.projectPage.overviewTitle}</h2>
        <p className="lead">{project.detail[lang]}</p>
      </section>

      <section className="section-card case-section">
        <p className="eyebrow">02 · {t.projectPage.features}</p>
        <h2>{t.projectPage.featuresTitle}</h2>
        <ol className="feature-grid">
          {project.features[lang].map((feature, i) => (
            <li key={feature} className="feature-card tilt" data-tilt="8" style={{'--i': i}}>
              <span className="feature-index">{String(i + 1).padStart(2, '0')}</span>
              <span>{feature}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="section-card case-section">
        <p className="eyebrow">03 · {t.projectPage.stack}</p>
        <h2>{t.projectPage.stackTitle}</h2>
        <ul className="tag-list">
          {project.stack.map((tech, i) => <li key={i} style={{'--i': i}}>{localize(tech, lang)}</li>)}
        </ul>
      </section>

      <nav className="case-nav" aria-label={t.projectPage.more}>
        <Link to={projectPath(prev.slug)} className="case-nav-card tilt" data-tilt="8">
          <span className="eyebrow">← {t.projectPage.prev}</span>
          <strong>{localize(prev.title, lang)}</strong>
        </Link>
        <Link to={projectPath(next.slug)} className="case-nav-card next tilt" data-tilt="8">
          <span className="eyebrow">{t.projectPage.next} →</span>
          <strong>{localize(next.title, lang)}</strong>
        </Link>
      </nav>
    </main>
  )
}

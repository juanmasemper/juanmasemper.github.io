import React, { useLayoutEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n'
import { Link } from '../router'
import { projects, projectPath } from '../projects'
import { withTransition } from '../transitions'

export function thumbStyle(p){
  return {
    backgroundImage: `url(${p.img})`,
    ...(p.previewFit ? {backgroundSize: p.previewFit, backgroundRepeat: 'no-repeat', backgroundColor: p.previewBackground || '#15110e'} : {})
  }
}

export default function Projects(){
  const {lang, t} = useLanguage()
  const filters = [{key:'all', label:t.projects.all}, ...Object.entries(t.projects.categories).map(([key, label]) => ({key, label}))]
  const [filter, setFilter] = useState('all')
  const [filtered, setFiltered] = useState(false)
  const filtersRef = useRef(null)
  const pillRef = useRef(null)

  // Un único fondo que se desliza hasta el filtro activo.
  useLayoutEffect(() => {
    const place = () => {
      const button = filtersRef.current.querySelector('.active')
      const pill = pillRef.current
      pill.style.width = button.offsetWidth + 'px'
      pill.style.height = button.offsetHeight + 'px'
      pill.style.transform = `translate(${button.offsetLeft}px,${button.offsetTop}px)`
    }
    place()
    const observer = new ResizeObserver(place)
    observer.observe(filtersRef.current)
    filtersRef.current.querySelectorAll('button').forEach(button => observer.observe(button))
    return () => observer.disconnect()
  }, [filter, lang])

  const changeFilter = key => {
    if(key === filter) return
    withTransition('filter', () => { setFilter(key); setFiltered(true) })
  }
  const visibleProjects = filter === 'all' ? projects : projects.filter(project => project.category === filter)

  return (
    <section id="projects" className="portfolio">
      <p className="eyebrow">04 · {t.nav.projects}</p>
      <h2>{t.projects.title}</h2>
      <p>{t.projects.intro} <a href="https://github.com/juanmasemper" target="_blank" rel="noreferrer">@juanmasemper</a></p>
      <div className="project-filters" role="group" aria-label={t.projects.filterLabel} ref={filtersRef}>
        <span className="filter-pill" ref={pillRef} aria-hidden="true" />
        {filters.map(currentFilter => (
          <button key={currentFilter.key} type="button" aria-pressed={filter === currentFilter.key} className={filter === currentFilter.key ? 'active' : ''} onClick={() => changeFilter(currentFilter.key)}>{currentFilter.label}</button>
        ))}
      </div>
      <div className={`project-grid ${filtered ? 'is-settled' : ''}`}>
        {visibleProjects.map((p, i) => (
          <Link key={p.slug} to={projectPath(p.slug)} className="project tilt" data-tilt="9" style={{'--i': i, '--col': i % 3, '--vt': `card-${p.slug}`}}>
            <div className="thumb" data-shot={p.slug} style={thumbStyle(p)} aria-hidden="true" />
            <div className="info">
              <span className="project-category">{t.projects.categories[p.category]}</span>
              <strong>{p.title}</strong>
              <div className="desc">{p.desc[lang]}</div>
              <div className="project-tags">{p.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              <span className="project-cta">{t.projects.open} <span aria-hidden="true">→</span></span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

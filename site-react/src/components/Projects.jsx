import React, { useLayoutEffect, useRef, useState } from 'react'
import { useLanguage, localize } from '../i18n'
import { Link } from '../router'
import { projects, projectPath } from '../projects'
import { withTransition } from '../transitions'
import ProjectFeature from './ProjectFeature'

const FEATURED = projects.find(p => p.slug === 'epsi-gestion')
const REST = projects.filter(p => p !== FEATURED)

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
    withTransition('filter', () => { setFilter(key) })
  }
  const visibleProjects = filter === 'all' ? REST : REST.filter(project => project.category === filter)

  return (
    <section id="projects" className="portfolio">
      <h2>{t.projects.title}</h2>
      <ProjectFeature project={FEATURED} />
      <h3 className="projects-more">{t.projects.rest}</h3>
      <div className="project-filters" role="group" aria-label={t.projects.filterLabel} ref={filtersRef}>
        <span className="filter-pill" ref={pillRef} aria-hidden="true" />
        {filters.map(currentFilter => (
          <button key={currentFilter.key} type="button" aria-pressed={filter === currentFilter.key} className={filter === currentFilter.key ? 'active' : ''} onClick={() => changeFilter(currentFilter.key)}>{currentFilter.label}</button>
        ))}
      </div>
      <div className="project-grid">
        {visibleProjects.map((p, i) => (
          <Link key={p.slug} to={projectPath(p.slug)} className="project" style={{'--i': i, '--vt': `card-${p.slug}`}}>
            <div className="thumb" data-shot={p.slug} style={thumbStyle(p)} aria-hidden="true" />
            <div className="info">
              <strong>{localize(p.title, lang)}</strong>
              <span className="desc">{p.desc[lang]}</span>
              <span className="project-tags">{p.tags.map(tag => localize(tag, lang)).join(', ')}</span>
            </div>
          </Link>
        ))}
      </div>
      <p className="projects-github">{t.projects.intro} <a href="https://github.com/juanmasemper" target="_blank" rel="noreferrer">@juanmasemper</a></p>
    </section>
  )
}

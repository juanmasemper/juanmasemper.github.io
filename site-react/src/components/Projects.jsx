import React, { useState } from 'react'
import { useLanguage } from '../i18n'
import { Link } from '../router'
import { projects, projectPath } from '../projects'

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
  const visibleProjects = filter === 'all' ? projects : projects.filter(project => project.category === filter)

  return (
    <section id="projects" className="portfolio">
      <p className="eyebrow">04 · {t.nav.projects}</p>
      <h2>{t.projects.title}</h2>
      <p>{t.projects.intro} <a href="https://github.com/juanmasemper" target="_blank" rel="noreferrer">@juanmasemper</a></p>
      <div className="project-filters" role="group" aria-label={t.projects.filterLabel}>
        {filters.map(currentFilter => (
          <button key={currentFilter.key} type="button" aria-pressed={filter === currentFilter.key} className={filter === currentFilter.key ? 'active' : ''} onClick={() => setFilter(currentFilter.key)}>{currentFilter.label}</button>
        ))}
      </div>
      <div className="project-grid">
        {visibleProjects.map((p, i) => (
          <Link key={p.slug} to={projectPath(p.slug)} className="project tilt" data-tilt="9" style={{'--i': i, '--col': i % 3}}>
            <div className="thumb" style={thumbStyle(p)} aria-hidden="true" />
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

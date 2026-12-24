import React from 'react'
import { useLanguage, localize } from '../i18n'
import { Link } from '../router'
import { projectPath } from '../projects'

// Proyecto principal: la captura en grande. El enlace ocupa todo el bloque (ver .feature-text .text-link en home.css).
export default function ProjectFeature({ project }){
  const {lang, t} = useLanguage()
  const title = localize(project.title, lang)
  return (
    <article className="project-feature">
      <div className="feature-text">
        <h3>{title}</h3>
        <p>{project.feature[lang]}</p>
        <p className="project-tags">{project.tags.map(tag => localize(tag, lang)).join(', ')}</p>
        <Link className="text-link" to={projectPath(project.slug)}>{t.projects.open}</Link>
      </div>
      <img className="thumb" data-shot={project.slug} src={project.img} alt={`${t.projectPage.screenshot}: ${title}`} width="1200" height="800" />
    </article>
  )
}

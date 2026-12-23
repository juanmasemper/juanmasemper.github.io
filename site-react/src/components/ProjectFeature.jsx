import React, { useState } from 'react'
import { useLanguage, localize } from '../i18n'
import { Link } from '../router'
import { projectPath } from '../projects'

// Datos inventados: ilustran cómo se ve una planilla, no son inscripciones reales.
const ROWS = [
  ['La Plata', 1], ['Córdoba', 0], ['Rosario', 1], ['La Plata', null], ['Mendoza', 0], ['Tucumán', 1], ['Santa Fe', 1]
]

// Primer proyecto: la planilla de antes y la plataforma de después, en el mismo cuadro.
export default function ProjectFeature({ project }){
  const {lang, t} = useLanguage()
  const [cut, setCut] = useState(46)
  const c = t.projects.compare
  return (
    <article className="project-feature">
      <div className="feature-text">
        <h3>{localize(project.title, lang)}</h3>
        <p>{c.text}</p>
        <Link className="text-link" to={projectPath(project.slug)}>{t.projects.open}</Link>
      </div>
      <div className="compare-block">
        <div className="compare" style={{'--cut': cut + '%'}}>
          <img className="thumb" data-shot={project.slug} src={project.img} alt={c.alt} width="1200" height="575" />
          <div className="compare-sheet" aria-hidden="true">
            <table>
              <tbody>
                <tr>{c.columns.map(name => <th key={name}>{name}</th>)}</tr>
                {ROWS.map(([city, paid], i) => (
                  <tr key={i}>
                    <td>{c.sample} {i + 1}</td>
                    <td>{city}</td>
                    <td>{paid === null ? '?' : paid ? c.yes : 'No'}</td>
                    <td /><td />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <span className="compare-cut" aria-hidden="true" />
        </div>
        <input type="range" min="0" max="100" value={cut} aria-label={c.label} onChange={e => setCut(Number(e.target.value))} />
        <div className="compare-ends"><span>{c.before}</span><span>{c.after}</span></div>
      </div>
    </article>
  )
}

import React from 'react'
import { useLanguage, localize } from '../i18n'

const DIPLOMAS = [
  {src: '/images/coderhouse-react.png', title: {es: 'Desarrollo Web', en: 'Web Development'}},
  {src: '/images/coderhouse-js.png', title: 'JavaScript'},
  {src: '/images/coderhouse-web.png', title: 'React JS'}
]

export default function Experience(){
  const {lang, t} = useLanguage()
  return (
    <section id="experience" className="experience">
      <h2>{t.experience.title}</h2>

      <div className="split">
        <h3>{t.experience.work}</h3>
        <div>
          {t.experience.workItems.map(w => (
            <article key={w.title} className="timeline-item">
              <h4>{w.title}</h4>
              <p className="where">{w.where}</p>
              <p className="when">{w.when}</p>
              <ul>
                {w.bullets.map((b, i) => <li key={b} style={{'--i': i}}>{b}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <div className="split">
        <h3>{t.experience.education}</h3>
        <div className="edu-list">
          {t.experience.educationItems.map((e, i) => (
            <article key={e.title} className="edu-card" style={{'--i': i}}>
              <h4>{e.title}</h4>
              <p className="where">{e.where}</p>
              <p className="when">{e.when}</p>
              {e.desc && <p className="edu-desc">{e.desc}</p>}
            </article>
          ))}
        </div>
      </div>

      <div className="split">
        <h3>{t.experience.diplomas} CoderHouse</h3>
        <div className="diploma-grid">
          {DIPLOMAS.map((d, i) => (
            <a key={d.src} className="diploma tilt" data-tilt="8" style={{'--i': i}} href={d.src} target="_blank" rel="noreferrer">
              <img src={d.src} alt={`${t.experience.diplomas}: ${localize(d.title, lang)}`} onError={ev => { ev.currentTarget.onerror = null; ev.currentTarget.src = '/images/coderhouse-diploma-1.svg' }} />
              <span>{localize(d.title, lang)}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

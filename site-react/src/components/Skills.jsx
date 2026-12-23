import React from 'react'
import { useLanguage, localize } from '../i18n'

const CDN_BASE = 'https://cdn.jsdelivr.net/npm/simple-icons@9.18.0/icons/'

// [nombre, slug de simple-icons o null si solo lleva texto]
const TECH = {
  Languages: [['Python','python'],['JavaScript','javascript'],['TypeScript','typescript'],['SQL',null],['Java','openjdk']],
  Backend: [['Django','django'],['Django REST Framework','django'],[{es:'APIs REST', en:'REST APIs'},null],['Celery','celery'],['WebSockets',null],['Node.js','nodedotjs']],
  Frontend: [['React','react'],['Next.js','nextdotjs'],['HTML','html5'],['CSS','css3'],['Tailwind CSS','tailwindcss']],
  Data: [['PostgreSQL','postgresql'],['MySQL','mysql'],['Prisma','prisma'],['pandas','pandas'],['Power BI','powerbi'],[{es:'Excel avanzado', en:'Advanced Excel'},null]],
  AI: [[{es:'IA generativa', en:'Generative AI'},null],['LLMs',null],['Prompt engineering',null],['RAG',null],['Embeddings',null],['Gemini',null]],
  DevOps: [['Docker','docker'],['Git','git'],['GitHub','github'],['pytest','pytest'],['Vercel','vercel'],['AWS','amazonaws']]
}

const svgCache = new Map()

function IconInline({slug, name}){
  const [svg, setSvg] = React.useState(() => (slug && svgCache.get(slug)) || null)

  React.useEffect(() => {
    if(!slug) return
    if(svgCache.has(slug)){ setSvg(svgCache.get(slug)); return }
    let cancelled = false
    fetch(`${CDN_BASE}${slug}.svg`)
      .then(r => r.ok ? r.text() : null)
      .then(text => {
        if(!text || !text.trim().startsWith('<svg')) return
        svgCache.set(slug, text)
        if(!cancelled) setSvg(text)
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [slug])

  if(!svg) return <span className="tech-icon fallback" aria-hidden="true">{name.slice(0,2).toUpperCase()}</span>
  return <span className="tech-icon svg" aria-hidden="true" dangerouslySetInnerHTML={{__html: svg}} />
}

export default function Skills(){
  const {lang, t} = useLanguage()
  return (
    <section id="skills" className="skills">
      <h2>{t.skills.title}</h2>
      <div className="tech-grid">
        {Object.entries(TECH).map(([group, items], c) => (
          <div key={group} className="tech-col" style={{'--c': c}}>
            <h3>{t.techGroups[group]}</h3>
            <ul data-magnify>
              {items.map(([label, slug], i) => {
                const name = localize(label, lang)
                return <li key={name} className="tech-item" style={{'--i': i}}>
                  {slug ? <IconInline slug={slug} name={name} /> : <span className="tech-icon dot" aria-hidden="true" />}
                  <span className="tech-name">{name}</span>
                </li>
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="tag-row">
        <h3>{t.skills.functional}</h3>
        <ul className="tag-list">
          {t.functionalList.map((item, i) => <li key={item} style={{'--i': i}}>{item}</li>)}
        </ul>
      </div>
      <div className="tag-row">
        <h3>{t.skills.soft}</h3>
        <ul className="tag-list soft">
          {t.softList.map((item, i) => <li key={item} style={{'--i': i}}>{item}</li>)}
        </ul>
      </div>
    </section>
  )
}

import React from 'react'
import { useLanguage } from '../i18n'

export default function Stats(){
  const { t } = useLanguage()
  return (
    <div className="stats">
      {t.stats.map((s, i) => (
        <div key={s.label} className="stat" style={{ '--i': i }}>
          <span className="stat-value">{s.value}{s.suffix}</span>
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </div>
  )
}

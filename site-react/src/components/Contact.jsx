import React, { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n'

function Field({ label, note, children }){
  return <label className="field"><span>{label}{note && <small> {note}</small>}</span>{children}</label>
}

export default function Contact(){
  const {t} = useLanguage()
  const ph = t.contact.placeholders
  const [form, setForm] = useState({name:'', email:'', phone:'', subject:'', message:''})
  const [status, setStatus] = useState(null)
  const [copied, setCopied] = useState(false)

  // textarea no tiene "pattern": un mensaje hecho solo de espacios se marca a mano.
  const messageRef = useRef(null)
  useEffect(() => {
    messageRef.current.setCustomValidity(form.message && !form.message.trim() ? t.contact.blank : '')
  }, [form.message, t])

  async function copyEmail(){
    try{
      await navigator.clipboard.writeText('juanmanuelsemper@gmail.com')
      setCopied('ok')
    }catch(err){
      setCopied('error')
    }
    setTimeout(() => setCopied(false), 1800)
  }

  function handleChange(e){
    setForm(prev => ({...prev, [e.target.name]: e.target.value}))
  }

  async function handleSubmit(e){
    e.preventDefault()
    if(status === 'sending') return
    setStatus('sending')
    try{
      const res = await fetch('https://formspree.io/f/xwpkqdvb', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(e.currentTarget)
      })
      if(res.ok){
        setStatus('success')
        setForm({name:'', email:'', phone:'', subject:'', message:''})
      } else {
        setStatus('error')
      }
    }catch(err){
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="contact">
      <h2>{t.contact.title}</h2>
      <div className="contact-layout">
        <div className="contact-info">
          <p>{t.about.locationValue}</p>
          <p>{t.contact.intro}</p>
          <p><strong>{t.about.phone}:</strong> <a href="tel:+5492215703572">+54 9 221 570-3572</a> · <a href={`https://wa.me/5492215703572?text=${encodeURIComponent(t.contact.whatsappMessage)}`} target="_blank" rel="noreferrer">{t.contact.whatsapp}</a></p>
          <p><strong>{t.about.email}:</strong> <a href="mailto:juanmanuelsemper@gmail.com">juanmanuelsemper@gmail.com</a> <button type="button" className="copy-email" onClick={copyEmail}>{copied === 'ok' ? t.contact.copied : copied === 'error' ? t.contact.copyFailed : t.contact.copy}</button></p>
          <p><strong>{t.contact.networks}:</strong> <a href="https://github.com/juanmasemper" target="_blank" rel="noreferrer">GitHub</a> · <a href="https://www.linkedin.com/in/juan-manuel-semper/" target="_blank" rel="noreferrer">LinkedIn</a></p>
        </div>
        <form id="contactForm" onSubmit={handleSubmit} className="contact-form">
          <div className="row">
            <Field label={ph.name}><input name="name" autoComplete="name" required pattern=".*\S.*" title={t.contact.blank} value={form.name} onChange={handleChange} /></Field>
            <Field label={ph.phone} note={t.contact.optional}><input name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={handleChange} /></Field>
          </div>
          <div className="row">
            <Field label={ph.email}><input name="email" type="email" autoComplete="email" required pattern="[^@\s]+@[^@\s]+\.[^@\s]+" title={t.contact.badEmail} value={form.email} onChange={handleChange} /></Field>
            <Field label={ph.subject} note={t.contact.optional}><input name="subject" value={form.subject} onChange={handleChange} /></Field>
          </div>
          <input type="text" name="_gotcha" className="honeypot" tabIndex="-1" autoComplete="off" aria-hidden="true" />
          <Field label={ph.message}><textarea name="message" rows="6" required value={form.message} onChange={handleChange} ref={messageRef} /></Field>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary" aria-disabled={status==='sending'}>{status==='sending' ? t.contact.sending : t.contact.send}</button>
            {status==='success' && <span className="msg ok" role="status">{t.contact.success}</span>}
            {status==='error' && <span className="msg err" role="alert">{t.contact.error}</span>}
          </div>
        </form>
      </div>
    </section>
  )
}

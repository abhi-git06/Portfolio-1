import { useEffect, useRef, useState } from 'react'
import { LINKS } from '../data'

export default function ContactPanel({ open, onClose }) {
  const panelRef = useRef(null)
  const firstFieldRef = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', type: 'Internship opportunity', message: '' })
  const [notice, setNotice] = useState('')
  const [status, setStatus] = useState('idle')
  const direct = Boolean(LINKS.formKey)

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    setNotice('')
    setStatus('idle')
    const focusTimer = setTimeout(() => firstFieldRef.current?.focus(), 120)

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab') return
      const focusable = panelRef.current?.querySelectorAll('button, a[href], input, select, textarea')
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  if (!open) return null

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  const submit = async (event) => {
    event.preventDefault()
    const subject = `${form.type} — from ${form.name}`
    if (!direct) {
      const body = `Hi Abhishek,\n\n${form.message}\n\nFrom: ${form.name}\nReply to: ${form.email}\nType: ${form.type}`
      setNotice('Opening your email app with this message…')
      window.location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      return
    }
    if (event.target.elements.botcheck?.checked) return
    setStatus('sending')
    setNotice('')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: LINKS.formKey,
          subject: `Portfolio: ${subject}`,
          from_name: form.name,
          name: form.name,
          email: form.email,
          type: form.type,
          message: form.message,
        }),
      })
      const data = await response.json()
      if (!response.ok || !data.success) throw new Error(data.message || 'Request failed')
      setStatus('sent')
      setNotice('Message sent. Thanks, I’ll reply soon.')
      setForm({ name: '', email: '', type: 'Internship opportunity', message: '' })
    } catch {
      setStatus('error')
      setNotice(`Couldn’t send that. Try again, or email ${LINKS.email}.`)
    }
  }

  return (
    <div className="contact-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <aside className="contact-panel" role="dialog" aria-modal="true" aria-labelledby="contact-title" ref={panelRef}>
        <div className="panel-topline">
          <span>NEW CONVERSATION / CHENNAI, IN</span>
          <button className="panel-close" type="button" onClick={onClose} aria-label="Close contact panel">×</button>
        </div>
        <h2 id="contact-title">Tell me what<br /><em>you’re building.</em></h2>
        <p className="panel-intro">{direct ? 'Your message goes straight to my inbox. Nothing is stored on this site.' : 'This form opens your email app with the message prepared. Nothing is sent silently or stored on this site.'}</p>
        <form onSubmit={submit}>
          <input className="panel-hp" type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <label>Your name<input ref={firstFieldRef} name="name" value={form.name} onChange={update} placeholder="Name" autoComplete="name" required /></label>
          <label>Your email<input name="email" type="email" value={form.email} onChange={update} placeholder="you@company.com" autoComplete="email" required /></label>
          <label>What is this about?
            <select name="type" value={form.type} onChange={update}>
              <option>Internship opportunity</option>
              <option>Freelance project</option>
              <option>Collaboration</option>
              <option>Just saying hello</option>
            </select>
          </label>
          <label>Message<textarea name="message" value={form.message} onChange={update} placeholder="A little about the role, idea, timeline, or problem…" rows="5" required /></label>
          <button className="panel-submit" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : direct ? 'Send message' : 'Prepare email'} <span>↗</span></button>
          {notice && <p className={`panel-notice ${status === 'sent' ? 'is-success' : status === 'error' ? 'is-error' : ''}`} role="status">{notice}</p>}
        </form>
        <div className="panel-direct">Prefer direct email? <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></div>
      </aside>
    </div>
  )
}
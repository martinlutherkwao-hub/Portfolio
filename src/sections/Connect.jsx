import { useState } from 'react'
import { email, socials } from '../data.js'

export function Social() {
  return (
    <div className="actions">
      {socials.map(s => (
        <a key={s.name} className="button" href={s.url} target="_blank" rel="noreferrer">{s.name}</a>
      ))}
    </div>
  )
}

export function Contact() {
  const [status, setStatus] = useState('')

  async function send(e) {
    e.preventDefault()
    const form = e.target
    setStatus('Sending...')
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString(),
      })
      if (!res.ok) throw new Error()
      form.reset()
      setStatus('Message sent. Thank you.')
    } catch {
      setStatus('Your message was not sent. Please email me instead.')
    }
  }

  return (
    <>
      <p>Email: <a href={'mailto:' + email}>{email}</a></p>
      <form className="contact" onSubmit={send}>
        <input type="hidden" name="form-name" value="contact" />
        <label>Your name<input name="name" required /></label>
        <label>Your email<input name="email" type="email" required /></label>
        <label>Message<textarea name="message" rows="5" required /></label>
        <button className="button primary">Send message</button>
        <p role="status">{status}</p>
      </form>
      <Social />
    </>
  )
}

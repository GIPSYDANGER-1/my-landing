import { useState } from 'react'

const STORAGE_KEY = 'one-tcg-waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readEmails() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return []

    const parsed = JSON.parse(stored)
    return Array.isArray(parsed) ? parsed.filter((email) => typeof email === 'string') : []
  } catch {
    return []
  }
}

function Waitlist({ content }) {
  const [email, setEmail] = useState('')
  const [emails, setEmails] = useState(readEmails)
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setIsError(true)
      setMessage(content.error)
      return
    }

    setIsError(false)
    setMessage(content.done)

    if (emails.includes(normalizedEmail)) {
      setEmail('')
      return
    }

    const nextEmails = [...emails, normalizedEmail]
    setEmails(nextEmails)

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEmails))
    } catch {
      // Storage can be unavailable or full; the form remains usable.
    }

    setEmail('')
  }

  const countText = content.countTemplate.replace('{count}', String(emails.length))

  return (
    <section className="waitlist" id="waitlist">
      <p className="kicker">{content.kicker}</p>
      <h2>{content.title}</h2>
      <p>{content.description}</p>
      <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
        <label className="sr-only" htmlFor="waitlist-email">{content.placeholder}</label>
        <input
          id="waitlist-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={content.placeholder}
          aria-describedby="waitlist-message waitlist-count"
        />
        <button type="submit">{content.button}</button>
      </form>
      <p
        className={`waitlist-message ${isError ? 'error' : ''}`}
        id="waitlist-message"
        role="status"
      >
        {message}
      </p>
      <p className="waitlist-count" id="waitlist-count">{countText}</p>
    </section>
  )
}

export default Waitlist

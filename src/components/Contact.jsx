import { useState } from 'react'
import { profile } from '../data'
import SectionTitle from './SectionTitle'

function Contact() {
  const [status, setStatus] = useState('idle')

  const labels = {
    idle: 'Copy',
    copied: '201 Created',
    failed: '500 Error',
  }

  async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    setStatus('copied')
  } catch {
    setStatus('failed')
  }
  setTimeout(() => setStatus('idle'), 2000)
}

  return (
    <section id="contact">
      <SectionTitle path="/contact" title="Contact" />
      <p>I'm open to entry-level opportunities. Feel free to reach out!</p>
      <ul>
        <li>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <button
            type="button"
            onClick={copyEmail}
            className={`copy-btn ${status}`}
          >
            {labels[status]}
          </button>
        </li>
        <li>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </li>
        <li>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        </li>
      </ul>
    </section>
  )
}

export default Contact
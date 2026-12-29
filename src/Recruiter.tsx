import { useEffect, useRef, useState } from 'react'
import { education, experience, profile, recruiter } from './data'

// Freeze the page behind the popup so scrolling past its end doesn't move the background.
const lockPage = () => {
  const root = document.documentElement
  const gap = window.innerWidth - root.clientWidth // keep layout steady when the scrollbar hides
  root.classList.add('modal-open')
  if (gap > 0) root.style.paddingRight = `${gap}px`
}

const unlockPage = () => {
  const root = document.documentElement
  root.classList.remove('modal-open')
  root.style.paddingRight = ''
}

// "Recruiter mode": a 30-second summary in a modal. Opens from the hero button or a /#recruiter link.
export function RecruiterMode() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [copied, setCopied] = useState(false)

  const open = () => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) {
      lockPage()
      dialog.showModal()
    }
  }

  const close = () => dialogRef.current?.close()

  useEffect(() => {
    if (window.location.hash === '#recruiter') open()
    const onHash = () => window.location.hash === '#recruiter' && open()
    window.addEventListener('hashchange', onHash)
    return () => {
      window.removeEventListener('hashchange', onHash)
      unlockPage()
    }
  }, [])

  // Drop #recruiter from the URL on close so the page doesn't reopen it on reload.
  const onClose = () => {
    unlockPage()
    if (window.location.hash === '#recruiter') history.replaceState(null, '', window.location.pathname)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <>
      <button type="button" className="recruiter-cta" onClick={open}>
        <span className="recruiter-cta-icon" aria-hidden="true">⚡</span>
        Recruiter? See my <strong>30-second summary</strong>
        <span aria-hidden="true">→</span>
      </button>

      <dialog
        ref={dialogRef}
        className="recruiter"
        aria-labelledby="recruiter-title"
        onClose={onClose}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="rc">
          <header className="rc-head">
            <div>
              <p className="rc-kicker">30-second summary</p>
              <h2 id="recruiter-title">{profile.name}</h2>
              <p className="rc-title">{recruiter.title}</p>
            </div>
            <button type="button" className="rc-close" onClick={close} aria-label="Close summary">
              ✕
            </button>
          </header>

          <p className="rc-pitch">{recruiter.pitch}</p>
          <p className="rc-open">
            <span className="status" /> {recruiter.lookingFor} · {profile.location}
          </p>

          <div className="rc-numbers">
            {recruiter.numbers.map((n) => (
              <div key={n.label}>
                <strong>{n.value}</strong>
                <span>{n.label}</span>
              </div>
            ))}
          </div>

          <div className="rc-cols">
            <section>
              <h3>🤖 Automation experience</h3>
              <ul className="rc-auto">
                {recruiter.automation.map((a) => (
                  <li key={a.area}>
                    <div className="rc-auto-top">
                      <strong>{a.area}</strong>
                      <span>{a.stack}</span>
                    </div>
                    <p>{a.proof}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3>✨ How I use AI in QA</h3>
              <ul className="rc-ai">
                {recruiter.ai.map((a) => (
                  <li key={a.title}>
                    <strong>{a.title}</strong>
                    <p>{a.text}</p>
                  </li>
                ))}
              </ul>
              <div className="tags rc-tools">
                {recruiter.aiTools.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </section>
          </div>

          <section>
            <h3>💼 Career</h3>
            <ol className="rc-career">
              {experience.map((job) => (
                <li key={job.company}>
                  <img src={job.logo} alt={`${job.company} logo`} width="28" height="28" />
                  <div>
                    <strong>{job.company.split(' (')[0]}</strong>
                    <span>
                      {job.role} · {job.period}
                    </span>
                  </div>
                </li>
              ))}
              <li>
                <img src={education.logo} alt="NIT Jalandhar logo" width="28" height="28" />
                <div>
                  <strong>{education.degree}, NIT Jalandhar</strong>
                  <span>{education.period}</span>
                </div>
              </li>
            </ol>
          </section>

          <footer className="rc-actions">
            <a className="btn primary" href={profile.resume} target="_blank" rel="noreferrer">
              Download resume
            </a>
            <a className="btn" href={`mailto:${profile.email}`}>
              Email me
            </a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <button type="button" className="btn" onClick={copyEmail}>
              {copied ? '✓ Copied' : 'Copy email'}
            </button>
          </footer>
        </div>
      </dialog>
    </>
  )
}

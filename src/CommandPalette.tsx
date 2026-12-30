import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { profile } from './data'
import { lockPage, unlockPage } from './scrollLock'

type Command = {
  id: string
  group: 'Navigate' | 'Actions'
  icon: string
  label: string
  hint?: string
  keywords?: string
  run: () => void
}

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.userAgent)

const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

// Wraps the first occurrence of the query in <mark> so visitors see why an item matched.
function highlight(label: string, q: string): ReactNode {
  const i = q ? label.toLowerCase().indexOf(q) : -1
  if (i < 0) return label
  return (
    <>
      {label.slice(0, i)}
      <mark>{label.slice(i, i + q.length)}</mark>
      {label.slice(i + q.length)}
    </>
  )
}

// Ctrl/⌘ + K command palette: jump to sections and run quick actions from the keyboard.
export function CommandPalette({ onToggleTheme }: { onToggleTheme: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [toast, setToast] = useState('')

  const commands = useMemo<Command[]>(() => {
    const showToast = (msg: string) => {
      setToast(msg)
      window.setTimeout(() => setToast(''), 2000)
    }
    return [
      { id: 'home', group: 'Navigate', icon: '🏠', label: 'Home', keywords: 'top hero start', run: () => goTo('home') },
      { id: 'experience', group: 'Navigate', icon: '💼', label: 'Experience', keywords: 'jobs work history fleetx paytm incedo', run: () => goTo('experience') },
      { id: 'agentic', group: 'Navigate', icon: '🤖', label: 'Agentic QA Workflow', keywords: 'ai llm mcp project hld lld', run: () => goTo('agentic') },
      { id: 'framework', group: 'Navigate', icon: '🧩', label: 'Mobile framework architecture', keywords: 'appium hld lld diagram', run: () => goTo('framework') },
      { id: 'skills', group: 'Navigate', icon: '🛠️', label: 'Skills', keywords: 'toolkit stack tech', run: () => goTo('skills') },
      { id: 'about', group: 'Navigate', icon: '👤', label: 'About', keywords: 'education leadership college', run: () => goTo('about') },
      { id: 'contact', group: 'Navigate', icon: '✉️', label: 'Contact', keywords: 'message hire reach', run: () => goTo('contact') },
      { id: 'resume', group: 'Actions', icon: '📄', label: 'Download resume', hint: 'PDF', keywords: 'cv pdf', run: () => window.open(profile.resume, '_blank', 'noopener') },
      {
        id: 'email',
        group: 'Actions',
        icon: '📋',
        label: 'Copy email',
        hint: profile.email,
        keywords: 'mail contact',
        run: () => {
          navigator.clipboard.writeText(profile.email).then(
            () => showToast('✓ Email copied'),
            () => (window.location.href = `mailto:${profile.email}`),
          )
        },
      },
      { id: 'linkedin', group: 'Actions', icon: '🔗', label: 'Open LinkedIn', hint: '↗', keywords: 'profile social', run: () => window.open(profile.linkedin, '_blank', 'noopener') },
      { id: 'recruiter', group: 'Actions', icon: '⚡', label: 'Open 30-second summary', keywords: 'recruiter hr quick overview', run: () => (window.location.hash = 'recruiter') },
      { id: 'report', group: 'Actions', icon: '🧪', label: 'View test report', hint: 'Playwright', keywords: 'tests ci qa results', run: () => window.open('/report/', '_blank', 'noopener') },
      { id: 'theme', group: 'Actions', icon: '🌓', label: 'Toggle dark / light theme', keywords: 'mode colour color', run: onToggleTheme },
    ]
  }, [onToggleTheme])

  const q = query.trim().toLowerCase()
  const results = q ? commands.filter((c) => `${c.label} ${c.keywords ?? ''}`.toLowerCase().includes(q)) : commands

  const open = () => {
    const dialog = dialogRef.current
    if (!dialog || dialog.open) return
    setQuery('')
    setActive(0)
    lockPage()
    dialog.showModal()
    inputRef.current?.focus()
  }

  const close = () => dialogRef.current?.close()

  const run = (cmd: Command | undefined) => {
    if (!cmd) return
    close()
    cmd.run()
  }

  // Global shortcut: Ctrl+K / ⌘+K toggles the palette from anywhere on the page.
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (dialogRef.current?.open) dialogRef.current.close()
        else open()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      unlockPage()
    }
  }, [])

  // Keep the highlighted option visible while moving with the arrow keys.
  useEffect(() => {
    document.getElementById(`cmd-${results[active]?.id}`)?.scrollIntoView({ block: 'nearest' })
  }, [active, results])

  const onInputKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!results.length) return
      const step = e.key === 'ArrowDown' ? 1 : -1
      setActive((a) => (a + step + results.length) % results.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      run(results[active])
    }
  }

  let lastGroup = ''

  return (
    <>
      <button type="button" className="cmdk-btn" onClick={open} aria-label="Open command palette" aria-keyshortcuts={isMac ? 'Meta+K' : 'Control+K'}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <span className="cmdk-btn-text">Search</span>
        <kbd>{isMac ? '⌘K' : 'Ctrl K'}</kbd>
      </button>

      <dialog
        ref={dialogRef}
        className="cmdk"
        aria-label="Command palette"
        onClose={unlockPage}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="cmdk-box">
          <div className="cmdk-input">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              ref={inputRef}
              type="text"
              role="combobox"
              aria-expanded="true"
              aria-controls="cmdk-list"
              aria-activedescendant={results[active] ? `cmd-${results[active].id}` : undefined}
              aria-label="Type a command or search"
              placeholder="Type a command or search…"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setActive(0)
              }}
              onKeyDown={onInputKey}
            />
            <kbd>Esc</kbd>
          </div>

          <div id="cmdk-list" className="cmdk-list" role="listbox" aria-label="Commands">
            {results.length === 0 && <p className="cmdk-empty">No results for “{query}”</p>}
            {results.map((c, i) => {
              const heading = c.group !== lastGroup ? c.group : null
              lastGroup = c.group
              return (
                <div key={c.id} role="presentation">
                  {heading && (
                    <p className="cmdk-group" role="presentation">
                      {heading}
                    </p>
                  )}
                  <div
                    id={`cmd-${c.id}`}
                    role="option"
                    aria-selected={i === active}
                    className={`cmdk-item${i === active ? ' on' : ''}`}
                    onMouseMove={() => setActive(i)}
                    onClick={() => run(c)}
                  >
                    <span className="cmdk-ic" aria-hidden="true">
                      {c.icon}
                    </span>
                    <span>{highlight(c.label, q)}</span>
                    {c.hint && <small>{c.hint}</small>}
                  </div>
                </div>
              )
            })}
          </div>

          <div className="cmdk-foot" aria-hidden="true">
            <span>
              <kbd>↑</kbd> <kbd>↓</kbd> move
            </span>
            <span>
              <kbd>Enter</kbd> select
            </span>
            <span>
              <kbd>Esc</kbd> close
            </span>
          </div>
        </div>
      </dialog>

      {toast && (
        <div className="cmdk-toast" role="status">
          {toast}
        </div>
      )}
    </>
  )
}

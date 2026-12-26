import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { coreSkills, education, experience, featured, profile, projects, runnerLines, skills } from './data'
import { buildLiveChecks } from './qa/liveChecks'

// Hero terminal: plays a short intro, then visitors can type commands (help, skills, experience…)
// or press the button to run real checks against the page they are viewing.

type Entry = { id: number; content: ReactNode }

const COMMANDS: [string, string][] = [
  ['help', 'list available commands'],
  ['whoami', 'who I am, in one line'],
  ['experience', 'where I have worked'],
  ['skills', 'my tech stack'],
  ['projects', 'things I have built'],
  ['education', 'where I studied'],
  ['contact', 'how to reach me'],
  ['resume', 'open my resume (PDF)'],
  ['test', 'run live checks on this page'],
  ['theme', 'switch light / dark mode'],
  ['clear', 'clear the terminal'],
]
const HIDDEN = ['about', 'ls', 'hire', 'sudo', 'linkedin', 'email', 'cls', 'exit', 'pwd', 'date', 'echo']

let nextId = 0
const line = (content: ReactNode): Entry => ({ id: nextId++, content })
const Muted = ({ children }: { children: ReactNode }) => <span className="muted">{children}</span>
const Key = ({ children }: { children: ReactNode }) => <span className="t-key">{children}</span>
const Head = ({ children }: { children: ReactNode }) => <span className="t-head">{children}</span>

const pause = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function Terminal({ onToggleTheme }: { onToggleTheme: () => void }) {
  const reduceMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [shown, setShown] = useState(reduceMotion ? runnerLines.length : 0)
  const [entries, setEntries] = useState<Entry[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [ranTests, setRanTests] = useState(false)
  const history = useRef<string[]>([])
  const historyPos = useRef(-1)
  const bodyRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const introDone = shown >= runnerLines.length

  // Intro: print the canned regression run once.
  useEffect(() => {
    if (reduceMotion || introDone) return
    const id = window.setTimeout(() => setShown((n) => n + 1), 550)
    return () => window.clearTimeout(id)
  }, [reduceMotion, introDone, shown])

  // Keep the newest output in view (inside the terminal only, never scrolling the page).
  useEffect(() => {
    const el = bodyRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [entries, shown, busy])

  const print = (...items: ReactNode[]) => setEntries((prev) => [...prev, ...items.map(line)])

  async function runTests() {
    setBusy(true)
    print(<Muted>&gt; running live checks against this page…</Muted>)
    let passed = 0
    let failed = 0
    for (const check of buildLiveChecks(profile.resume)) {
      let ok = true
      let detail: string
      try {
        detail = await check.run()
        passed++
      } catch (err) {
        ok = false
        failed++
        detail = err instanceof Error ? err.message : String(err)
      }
      print(
        <>
          <span className={ok ? 'pass' : 'fail'}>{ok ? '✓' : '✗'}</span> {check.name} <Muted>({detail})</Muted>
        </>,
      )
      if (!reduceMotion) await pause(200)
    }
    print(
      <span className="summary live-summary">
        <span className={failed ? 'fail' : 'pass'}>{passed} passed</span>
        <Muted>, {failed} failed · real results from your browser</Muted>
      </span>,
    )
    setRanTests(true)
    setBusy(false)
  }

  function output(cmd: string, args: string[]): ReactNode[] | 'clear' | 'test' {
    switch (cmd) {
      case 'help':
        return [
          <Muted>Available commands:</Muted>,
          ...COMMANDS.map(([name, desc]) => (
            <>
              <Key>{name.padEnd(11, '\u00a0')}</Key> <Muted>{desc}</Muted>
            </>
          )),
          <Muted>Tip: ↑/↓ for history, Tab to autocomplete.</Muted>,
        ]
      case 'whoami':
      case 'about':
        return [
          <>
            <Head>{profile.name}</Head> <Muted>·</Muted> {profile.role} at {profile.company}
          </>,
          <Muted>{profile.headline}</Muted>,
          <>{profile.summary}</>,
        ]
      case 'experience':
        return experience.flatMap((job) => [
          <>
            <Head>{job.role}</Head> <Muted>@</Muted> <Key>{job.company}</Key>
          </>,
          <Muted>
            {'  '}
            {job.period} · {job.blurb}
          </Muted>,
        ])
      case 'skills':
        return [
          <>
            <Head>core</Head> <Muted>→</Muted> {coreSkills.join(', ')}
          </>,
          ...skills.map((g) => (
            <>
              <Key>{g.group.toLowerCase()}</Key> <Muted>→</Muted> {g.items.join(', ')}
            </>
          )),
        ]
      case 'projects':
        return [
          <>
            <Head>★ {featured.title}</Head> <Muted>({featured.where})</Muted>
          </>,
          <Muted>{'  '}{featured.summary}</Muted>,
          ...projects.map((p) => (
            <>
              <Key>{p.title}</Key> <Muted>({p.where}) · {p.metric}</Muted>
            </>
          )),
        ]
      case 'education':
        return [
          <>
            <Head>{education.degree}</Head> <Muted>·</Muted> {education.school}
          </>,
          <Muted>
            {'  '}
            {education.period} · {education.grade}
          </Muted>,
        ]
      case 'contact':
      case 'email':
      case 'linkedin':
        return [
          <>
            <Key>email</Key>{'    '}
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </>,
          <>
            <Key>phone</Key>{'    '}
            <a href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}>{profile.phone}</a>
          </>,
          <>
            <Key>linkedin</Key>{' '}
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              {profile.linkedin.replace(/^https?:\/\/(www\.)?/, '')}
            </a>
          </>,
          <Muted>
            or <a href="#contact">send a message</a> using the form below.
          </Muted>,
        ]
      case 'resume':
        window.open(profile.resume, '_blank', 'noopener')
        return [
          <>
            Opening resume… <Muted>(if nothing opened: </Muted>
            <a href={profile.resume} target="_blank" rel="noreferrer">
              download it here
            </a>
            <Muted>)</Muted>
          </>,
        ]
      case 'theme':
        onToggleTheme()
        return [<Muted>Theme switched.</Muted>]
      case 'test':
        return 'test'
      case 'clear':
      case 'cls':
        return 'clear'
      case 'ls':
        return [<Key>experience/  skills/  projects/  education/  contact/  resume.pdf</Key>]
      case 'pwd':
        return [<>/home/vipin/portfolio</>]
      case 'date':
        return [<>{new Date().toString()}</>]
      case 'echo':
        return [<>{args.join(' ')}</>]
      case 'exit':
        return [<Muted>Nice try, but there's no escape from quality. 😄</Muted>]
      case 'hire':
      case 'sudo':
        if (cmd === 'sudo' && args.join(' ') !== 'hire-me' && args.join(' ') !== 'hire')
          return [<span className="fail">Permission denied. Try: sudo hire-me</span>]
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Let's talk about a role")}`
        return [
          <>
            <span className="pass">✓</span> Permission granted. Opening your email app…
          </>,
        ]
      default:
        return [
          <>
            <span className="fail">command not found:</span> {cmd} <Muted>· type</Muted> <Key>help</Key>
          </>,
        ]
    }
  }

  async function execute(raw: string) {
    const text = raw.trim()
    if (!text || busy) return
    history.current = [text, ...history.current.filter((h) => h !== text)].slice(0, 30)
    historyPos.current = -1
    const [cmd, ...args] = text.split(/\s+/)
    const result = output(cmd.toLowerCase(), args)
    if (result === 'clear') {
      setEntries([])
      setShown(runnerLines.length + 1) // hide the intro too
      return
    }
    print(
      <>
        <span className="t-prompt">$</span> {text}
      </>,
    )
    if (result === 'test') await runTests()
    else print(...result)
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.preventDefault()
      const value = input
      setInput('')
      void execute(value)
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault()
      const h = history.current
      if (!h.length) return
      historyPos.current = Math.max(-1, Math.min(h.length - 1, historyPos.current + (e.key === 'ArrowUp' ? 1 : -1)))
      setInput(historyPos.current === -1 ? '' : h[historyPos.current])
    } else if (e.key === 'Tab') {
      const partial = input.trim().toLowerCase()
      if (!partial) return
      e.preventDefault()
      const matches = [...COMMANDS.map(([c]) => c), ...HIDDEN].filter((c) => c.startsWith(partial))
      if (matches.length === 1) setInput(matches[0] + ' ')
      else if (matches.length > 1)
        print(
          <>
            <span className="t-prompt">$</span> {input}
          </>,
          <Key>{matches.join('  ')}</Key>,
        )
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault()
      setEntries([])
    }
  }

  const showIntro = shown <= runnerLines.length

  return (
    <div className="runner terminal" onClick={(e) => e.target === e.currentTarget && inputRef.current?.focus()}>
      <div className="runner-bar">
        <span className="dot" />
        <span className="dot" />
        <span className="dot" />
        <span className="runner-title">vipin@qa ~ portfolio</span>
      </div>
      <div
        ref={bodyRef}
        className="runner-body"
        aria-live="polite"
        onClick={() => window.getSelection()?.isCollapsed && inputRef.current?.focus({ preventScroll: true })}
      >
        {showIntro && (
          <>
            <p className="muted">&gt; running regression suite…</p>
            {runnerLines.slice(0, shown).map((l) => (
              <p key={l.name}>
                <span className="pass">✓</span> {l.name}
                <span className="muted"> ({l.time})</span>
              </p>
            ))}
            {introDone && (
              <>
                <p className="summary">
                  <span className="pass">{runnerLines.length} passed</span>
                  <span className="muted">, 0 failed, 0 flaky</span>
                </p>
                <p className="t-hint">
                  Type <Key>help</Key> to explore, or run the checks below.
                </p>
              </>
            )}
          </>
        )}
        {entries.map((e) => (
          <p key={e.id}>{e.content}</p>
        ))}
        {introDone && (
          <label className="t-input-row">
            <span className="t-prompt" aria-hidden="true">
              $
            </span>
            <input
              ref={inputRef}
              className="t-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              disabled={busy}
              placeholder={entries.length ? '' : 'type a command, e.g. help'}
              aria-label="Terminal command"
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="go"
            />
          </label>
        )}
        {!introDone && <p className="cursor">▍</p>}
      </div>
      <div className="runner-foot">
        <button type="button" className="runner-run" onClick={() => void execute('test')} disabled={busy}>
          {busy ? 'Running…' : ranTests ? '↻ Run again' : '▶ Run tests on this page'}
        </button>
        <span className="runner-hint">Real checks, live in your browser</span>
      </div>
    </div>
  )
}

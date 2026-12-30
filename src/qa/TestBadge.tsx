import { useEffect, useState } from 'react'
import specSource from '../../tests/portfolio.spec.ts?raw'

// Live badge for the Playwright suite that GitHub Actions runs against this site.
// Status comes from the public GitHub API; the test count is read from the spec file at build time.

const REPO = 'vipins1723/portfolio'
const WORKFLOW = 'tests.yml'
// Public HTML report of the latest run, published by CI and served from this site (vercel.json).
const REPORT_URL = '/report/'
const testCount = (specSource.match(/^\s*test\(/gm) ?? []).length

type Run = { conclusion: string | null; updated_at: string }

function timeAgo(iso: string) {
  const s = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 1000))
  const units: [number, string][] = [
    [86400, 'd'],
    [3600, 'h'],
    [60, 'm'],
  ]
  for (const [size, label] of units) if (s >= size) return `${Math.floor(s / size)}${label} ago`
  return 'just now'
}

export function TestBadge() {
  const [run, setRun] = useState<Run | null | 'error'>(null)

  useEffect(() => {
    const ctrl = new AbortController()
    fetch(`https://api.github.com/repos/${REPO}/actions/workflows/${WORKFLOW}/runs?branch=main&status=completed&per_page=1`, {
      signal: ctrl.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => setRun(d.workflow_runs?.[0] ?? 'error'))
      .catch((e) => {
        if (e?.name !== 'AbortError') setRun('error')
      })
    return () => ctrl.abort()
  }, [])

  const state = run === null ? 'loading' : run === 'error' ? 'unknown' : run.conclusion === 'success' ? 'pass' : 'fail'
  const label =
    state === 'loading'
      ? 'checking latest run…'
      : state === 'unknown'
        ? 'view test report'
        : `${state === 'pass' ? 'passing' : 'failing'} · last run ${timeAgo((run as Run).updated_at)}`

  return (
    <a
      className={`test-badge test-badge-${state}`}
      href={REPORT_URL}
      target="_blank"
      rel="noreferrer"
      title="Open the latest Playwright test report: every test, timing and screenshot from the last CI run"
    >
      <span className="test-badge-dot" aria-hidden="true" />
      <span>
        <strong>{testCount} Playwright tests</strong> {label}
      </span>
      <span aria-hidden="true">↗</span>
    </a>
  )
}

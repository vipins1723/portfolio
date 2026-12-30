import { useState } from 'react'
import {
  agenticHld,
  agenticLessons,
  agenticOverview,
  agenticSequence,
  agenticStages,
  agenticTradeoffs,
  agenticTrust,
  agenticVerdicts,
  featured,
} from './data'

type View = 'overview' | 'hld' | 'pipeline' | 'lld' | 'decisions'

const VIEWS: { id: View; label: string; sub: string }[] = [
  { id: 'overview', label: 'Overview', sub: '10-sec read' },
  { id: 'hld', label: 'HLD', sub: 'system view' },
  { id: 'pipeline', label: 'Pipeline', sub: 'stages 0–8' },
  { id: 'lld', label: 'LLD', sub: 'MCP sequence' },
  { id: 'decisions', label: 'Decisions', sub: 'trust & trade-offs' },
]

function Overview() {
  return (
    <div className="ag-ov">
      <ol className="ag-ov-cols">
        {agenticOverview.columns.map((c) => (
          <li key={c.name} className="ag-ov-col">
            <span className="ag-ov-icon" aria-hidden="true">
              {c.icon}
            </span>
            <b>{c.name}</b>
            <small>{c.role}</small>
            <ul>
              {c.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <span className="ag-ov-out">
              <em>Output</em>
              {c.output}
            </span>
          </li>
        ))}
      </ol>
      <p className="ag-ov-tag">
        {agenticOverview.tagline.map((t) => (
          <span key={t}>{t}</span>
        ))}
        <strong>🧑 Humans approve at 2 gates</strong>
      </p>
    </div>
  )
}

function Decisions() {
  return (
    <div className="ag-dec">
      <section>
        <h4>🛡️ How I made an LLM trustworthy for QA</h4>
        <div className="ag-trust">
          {agenticTrust.map((t) => (
            <div key={t.title}>
              <b>
                <span aria-hidden="true">{t.icon}</span> {t.title}
              </b>
              <p>{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="ag-dec-cols">
        <section>
          <h4>⚖️ Verdict rules</h4>
          <table className="ag-table">
            <thead>
              <tr>
                <th>When</th>
                <th>Verdict</th>
                <th>Jira</th>
              </tr>
            </thead>
            <tbody>
              {agenticVerdicts.map((v) => (
                <tr key={v.when}>
                  <td>{v.when}</td>
                  <td>
                    <span className={`ag-pill ${v.verdict === 'QA Done' ? 'ok' : v.verdict === 'QA Fail' ? 'bad' : 'warn'}`}>{v.verdict}</span>
                  </td>
                  <td>{v.jira}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section>
          <h4>🧭 Design trade-offs</h4>
          <ul className="ag-trade">
            {agenticTradeoffs.map((t) => (
              <li key={t.decision}>
                <b>{t.decision}</b>
                <span>
                  <i className="ok">✓</i> {t.why}
                </span>
                <span>
                  <i className="warn">↔</i> {t.cost}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section>
        <h4>📓 Lessons from real runs</h4>
        <div className="ag-lessons">
          {agenticLessons.map((l) => (
            <div key={l.problem}>
              <p>
                <em>Problem</em>
                {l.problem}
              </p>
              <p>
                <em>Fix</em>
                {l.fix}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function Hld({ active, select }: { active: string; select: (id: string) => void }) {
  return (
    <div className="ag-hld">
      {agenticHld.map((band, i) => (
        <div key={band.id} className="ag-band-wrap">
          {i > 0 && (
            <div className="ag-link" aria-hidden="true">
              {['', 'starts the run', 'governed by', 'tool calls · JSON schema', 'drive', 'write'][i]}
            </div>
          )}
          <button
            type="button"
            className={`ag-band${active === band.id ? ' on' : ''}${band.id === 'L2' ? ' ctrl' : ''}`}
            aria-pressed={active === band.id}
            aria-label={`${band.id} ${band.name}`}
            onClick={() => select(band.id)}
          >
            <span className="ag-band-label">
              <span className="ag-lvl">{band.id}</span>
              <b>
                <span aria-hidden="true">{band.icon}</span> {band.name}
              </b>
            </span>
            <span className="ag-band-boxes">
              {band.boxes.map((b) => (
                <span key={b.name} className="ag-box">
                  <b>{b.name}</b>
                  <small>{b.tech}</small>
                  <span className="dg-chips">
                    {b.chips.map((c) => (
                      <span key={c}>{c}</span>
                    ))}
                  </span>
                </span>
              ))}
            </span>
          </button>
        </div>
      ))}
    </div>
  )
}

function Pipeline({ active, select }: { active: number; select: (i: number) => void }) {
  return (
    <ol className="ag-stages">
      {agenticStages.map((s, i) => (
        <li key={s.n}>
          <button
            type="button"
            className={`ag-stage${active === i ? ' on' : ''}${s.optional ? ' opt' : ''}${s.gate ? ' gate' : ''}`}
            aria-pressed={active === i}
            aria-label={`Stage ${s.n} ${s.name}`}
            onClick={() => select(i)}
          >
            <span className="ag-sn">{s.n}</span>
            <span className="ag-si" aria-hidden="true">
              {s.icon}
            </span>
            <b>{s.name}</b>
            {s.gate && <span className="ag-gate">🧑 {s.gate}</span>}
            {s.optional && <span className="ag-opt">conditional</span>}
          </button>
        </li>
      ))}
    </ol>
  )
}

const LANE = 100 / agenticSequence.lanes.length

function Lld() {
  return (
    <div className="ag-lld">
      <div className="ag-seq-scroll">
        <div className="ag-seq" role="img" aria-label="Sequence diagram of one agentic QA run across the QA engineer, LLM agent, Atlassian MCP, Playwright MCP and Git">
          <div className="ag-lanes">
            {agenticSequence.lanes.map((l, i) => (
              <span key={l} className={`ag-lane${i === 1 ? ' main' : ''}`}>
                {l}
              </span>
            ))}
          </div>
          <div className="ag-msgs">
            {agenticSequence.lanes.map((l, i) => (
              <i key={l} className="ag-life" style={{ left: `${LANE * i + LANE / 2}%` }} />
            ))}
            {agenticSequence.messages.map((m, i) => {
              const self = m.from === m.to
              const lo = Math.min(m.from, m.to)
              const hi = Math.max(m.from, m.to)
              const style = self
                ? { left: `${LANE * m.from + LANE / 2}%`, width: `${LANE * 0.6}%` }
                : { left: `${LANE * lo + LANE / 2}%`, width: `${LANE * (hi - lo)}%` }
              const cls = ['ag-msg', self && 'self', m.to < m.from && 'left', m.reply && 'reply', m.gate && 'gate']
                .filter(Boolean)
                .join(' ')
              return (
                <div key={i} className="ag-row">
                  <span className="ag-step">{i + 1}</span>
                  <div className={cls} style={style}>
                    <span>
                      {m.gate && '🧑 '}
                      {m.label}
                    </span>
                    <i />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
      <div className="ag-guard">
        <b>🛡️ Guardrails</b>
        {agenticSequence.guardrails.map((g) => (
          <span key={g}>{g}</span>
        ))}
      </div>
    </div>
  )
}

export function AgenticArch() {
  const [view, setView] = useState<View>('overview')
  const [band, setBand] = useState('L1')
  const [stage, setStage] = useState(3)

  const hld = agenticHld.find((b) => b.id === band) ?? agenticHld[0]
  const st = agenticStages[stage]

  return (
    <article id="agentic" className="featured ag">
      <div className="featured-head">
        <p className="eyebrow">Featured project · {featured.where}</p>
        <h3>{featured.title}</h3>
        <p>{featured.summary}</p>
        <div className="arch-badges">
          {featured.badges.map((b) => (
            <span key={b}>{b}</span>
          ))}
        </div>
      </div>

      <div className="dg-toggle" role="group" aria-label="Agentic workflow view">
        {VIEWS.map((v) => (
          <button key={v.id} type="button" className={view === v.id ? 'on' : ''} aria-pressed={view === v.id} onClick={() => setView(v.id)}>
            {v.label}
            <small>{v.sub}</small>
          </button>
        ))}
      </div>

      <div className="dg" key={view}>
        {view === 'overview' && <Overview />}
        {view === 'hld' && <Hld active={band} select={setBand} />}
        {view === 'pipeline' && <Pipeline active={stage} select={setStage} />}
        {view === 'lld' && <Lld />}
        {view === 'decisions' && <Decisions />}
        <div className="dg-legend">
          {view === 'overview' && (
            <>
              <span>Left to right: requirement → connection → reasoning → execution</span>
              <span>Switch to HLD, Pipeline or LLD for the details</span>
            </>
          )}
          {view === 'decisions' && <span>The engineering choices behind the workflow</span>}
          {view === 'hld' && (
            <>
              <span>L0–L5 · layered architecture</span>
              <span>Click a layer for details ↓</span>
            </>
          )}
          {view === 'pipeline' && (
            <>
              <span><i className="lg-gate" />human approval gate</span>
              <span><i className="lg-zone" />conditional stage</span>
              <span>Click a stage for details ↓</span>
            </>
          )}
          {view === 'lld' && (
            <>
              <span><i className="lg-flow" />call</span>
              <span><i className="lg-dep" />response</span>
              <span>🧑 human gate · one run, end to end</span>
            </>
          )}
        </div>
      </div>

      {view === 'hld' && (
        <div className="arch-detail ag-detail" key={hld.id} aria-live="polite">
          <div>
            <h4>
              <span aria-hidden="true">{hld.icon}</span> {hld.title}
            </h4>
            <p className="arch-what">{hld.what}</p>
          </div>
          <ul>
            {hld.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
            <li>
              <b>Result: {hld.result}</b>
            </li>
          </ul>
        </div>
      )}

      {view === 'pipeline' && (
        <div className="arch-detail ag-detail" key={st.n} aria-live="polite">
          <div>
            <h4>
              <span aria-hidden="true">{st.icon}</span> Stage {st.n} · {st.name}
              {st.gate && <span className="ag-gate inline">🧑 {st.gate}</span>}
            </h4>
            <p className="arch-what">{st.what}</p>
            <p className="ag-out-label">Outputs</p>
            <div className="dg-chips ag-out">
              {st.outputs.map((o) => (
                <span key={o}>{o}</span>
              ))}
            </div>
          </div>
          <ul>
            {st.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="featured-foot">
        <div className="outcomes">
          {featured.outcomes.map((o) => (
            <div key={o.label}>
              <strong>{o.value}</strong>
              <span>{o.label}</span>
            </div>
          ))}
        </div>
        <div className="tags">
          {featured.stack.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

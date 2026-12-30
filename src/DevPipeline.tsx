import { devPipeline } from './data'

// Compact card for the multi-agent dev pipeline: 10-agent chain + model routing.
export function DevPipeline() {
  let n = 0
  return (
    <article className="featured dp">
      <div className="featured-head">
        <p className="eyebrow">Agentic project · {devPipeline.where}</p>
        <h3>{devPipeline.title}</h3>
        <p>{devPipeline.summary}</p>
        <div className="arch-badges">
          {devPipeline.badges.map((b) => (
            <span key={b}>{b}</span>
          ))}
        </div>
      </div>

      <div className="dg dp-canvas">
        <p className="dp-cmd">
          <span aria-hidden="true">$</span> {devPipeline.command}
        </p>

        <ol className="dp-phases" aria-label="Agent chain">
          {devPipeline.phases.map((ph) => (
            <li key={ph.name} className={`dp-phase dp-${ph.name.toLowerCase()}`}>
              <span className="dp-phase-name">{ph.name}</span>
              <ol className="dp-agents">
                {ph.agents.map((a) => (
                  <li key={a} className="dp-agent">
                    <span className="dp-num">{++n}</span>
                    {a}
                  </li>
                ))}
              </ol>
              {ph.loop && <span className="dp-loop">↺ {ph.loop}</span>}
            </li>
          ))}
        </ol>

        <div className="dp-routing">
          <h4>🧭 Smart model routing</h4>
          <div className="dp-models">
            {devPipeline.models.map((m) => (
              <div key={m.name} className={`dp-model dp-${m.name.toLowerCase()}`}>
                <b>{m.name}</b>
                <small>{m.tier}</small>
                <p>{m.use}</p>
              </div>
            ))}
          </div>
          <p className="dp-why">Right-size model per task: small models for simple steps, Opus only where deep reasoning pays off.</p>
        </div>

        <div className="dp-extras">
          {devPipeline.extras.map((x) => (
            <div key={x.title}>
              <b>{x.title}</b>
              <p>{x.text}</p>
            </div>
          ))}
        </div>
      </div>
    </article>
  )
}

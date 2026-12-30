import { useState, type ReactNode } from 'react'
import { framework } from './data'

type LayerId = (typeof framework.layers)[number]['id']
type View = 'hld' | 'lld'

const KEYWORDS =
  /\b(public|private|static|class|extends|return|new|if|null|void|byte|true|false|stage|script|artifacts|when|paths)\b/

// Tiny highlighter for the short samples: comments, strings, annotations and keywords.
function highlight(code: string): ReactNode[] {
  const tokens = code.split(/(\/\/.*|#.*|"[^"]*"|@\w+|\b\w+\b)/g)
  return tokens.map((t, i) => {
    if (t.startsWith('//') || t.startsWith('#')) return <span key={i} className="hl-c">{t}</span>
    if (t.startsWith('"')) return <span key={i} className="hl-s">{t}</span>
    if (t.startsWith('@')) return <span key={i} className="hl-a">{t}</span>
    if (KEYWORDS.test(t) && /^\w+$/.test(t)) return <span key={i} className="hl-k">{t}</span>
    return t
  })
}

type Pick = { active: LayerId; select: (id: LayerId) => void }

// HLD component box: icon, name, tech and sub-component chips. Selects its framework layer.
function Box({ id, icon, name, tech, chips = [], label, active, select }: Pick & {
  id: LayerId
  icon: string
  name: string
  tech: string
  chips?: string[]
  label?: string
}) {
  return (
    <button
      type="button"
      className={`dg-box${active === id ? ' on' : ''}`}
      aria-pressed={active === id}
      aria-label={label ?? `${name} (${tech})`}
      onClick={() => select(id)}
    >
      <span className="dg-bh">
        <span className="dg-ic" aria-hidden="true">
          {icon}
        </span>
        <span>
          <b>{name}</b>
          <small>{tech}</small>
        </span>
      </span>
      {chips.length > 0 && (
        <span className="dg-chips">
          {chips.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </span>
      )}
    </button>
  )
}

const Arrow = ({ label, className = '' }: { label: ReactNode; className?: string }) => (
  <div className={`dg-arrow ${className}`} aria-hidden="true">
    <span>{label}</span>
    <i />
  </div>
)

const Down = ({ label }: { label: string }) => (
  <div className="dg-down" aria-hidden="true">
    {label}
  </div>
)

function Hld(p: Pick) {
  return (
    <div className="hld">
      <div className="dg-zone z-trig">
        <span className="dg-zl">Trigger</span>
        <Box {...p} id="ci" icon="🔁" name="GitLab CI/CD" tech="pipeline" chips={['mvn test', 'per release']} />
      </div>
      <Arrow className="a-run" label="runs" />
      <div className="dg-zone z-out">
        <span className="dg-zl">Output</span>
        <Box {...p} id="reports" icon="📊" name="Allure report" tech="HTML" chips={['steps', 'screenshots']} />
      </div>
      <Arrow className="a-res back" label="results" />

      <div className="dg-zone z-fw">
        <span className="dg-zl">Mobile automation framework</span>
        <span className="dg-zr">Java · Maven · built with Claude Code</span>
        <div className="dg-fw">
          <div className="dg-stack">
            <Box {...p} id="tests" icon="🧪" name="Test layer" tech="TestNG" chips={['Smoke suite', 'Regression suite', 'testng.xml', '300+ tests']} />
            <Down label="uses" />
            <Box {...p} id="pages" icon="📄" name="Page Object layer" tech="POM" chips={['BasePage', 'LoginPage', 'HomePage', '…one per screen']} />
            <Down label="calls" />
            <Box {...p} id="driver" icon="⚙️" name="Driver core" tech="Appium Java client" chips={['DriverManager', 'ConfigReader', 'shared session']} />
          </div>
          <div className="dg-util">
            <b>🧰 Utilities</b>
            {['Waits', 'Gestures', 'Test data', 'Assertions', 'Allure listener'].map((u) => (
              <span key={u}>{u}</span>
            ))}
          </div>
        </div>
      </div>

      <Arrow
        className="a-wd"
        label={
          <>
            W3C
            <br /> WebDriver
          </>
        }
      />

      <div className="dg-zone z-exec">
        <span className="dg-zl">Execution</span>
        <Box {...p} id="devices" icon="🖥️" name="Appium server" tech="2.x" chips={['session pool']} />
        <Down label="drives" />
        <div className="dg-dev">
          <Box {...p} id="devices" icon="🤖" name="Android" tech="UiAutomator2" />
          <Box {...p} id="devices" icon="🍎" name="iOS" tech="XCUITest" />
        </div>
      </div>
    </div>
  )
}

// LLD class card in UML style: «stereotype», name, fields, methods.
function Cls({ id, name, stereo, fields, methods, active, select }: Pick & {
  id: LayerId
  name: string
  stereo?: string
  fields?: string[]
  methods: string[]
}) {
  const fmt = (m: string) => {
    const [, ann, rest] = m.match(/^(@\w+ )?(.*)$/) ?? []
    return (
      <>
        {ann && <b>{ann}</b>}
        {rest}
      </>
    )
  }
  return (
    <button
      type="button"
      className={`dg-cls${active === id ? ' on' : ''}`}
      aria-pressed={active === id}
      aria-label={`Class ${name}`}
      onClick={() => select(id)}
    >
      <span className="dg-cn">
        {stereo && <em>«{stereo}»</em>}
        {name}
      </span>
      {fields && (
        <span className="dg-cf">
          {fields.map((f) => (
            <span key={f}>{f}</span>
          ))}
        </span>
      )}
      <span className="dg-cm">
        {methods.map((m) => (
          <span key={m}>{fmt(m)}</span>
        ))}
      </span>
    </button>
  )
}

const Ext = ({ label = 'extends' }: { label?: string }) => (
  <div className="dg-ext" aria-hidden="true">
    {label}
  </div>
)

function Lld(p: Pick) {
  return (
    <div className="lld">
      <div className="dg-pkg">
        <span className="dg-pt">📦 tests</span>
        <Cls {...p} id="tests" name="BaseTest" stereo="abstract" fields={['# driver: AppiumDriver']} methods={['@BeforeClass setUp()', '@AfterClass tearDown()']} />
        <Ext />
        <Cls {...p} id="tests" name="LoginTest" methods={['@Test userCanLogIn()', '@Test invalidOtpShowsError()']} />
        <div className="dg-gap" />
        <Cls {...p} id="reports" name="AllureListener" stereo="ITestListener" methods={['+ onTestFailure(result)', '+ attachScreenshot()']} />
      </div>
      <Arrow className="dep" label="uses" />
      <div className="dg-pkg">
        <span className="dg-pt">📦 pages</span>
        <Cls {...p} id="pages" name="BasePage" stereo="abstract" fields={['# driver: AppiumDriver']} methods={['# tap(el)', '# type(el, text)', '# swipe(direction)', '# waitFor(el)']} />
        <Ext />
        <Cls {...p} id="pages" name="LoginPage" fields={['- phone: WebElement', '- otp: WebElement']} methods={['+ enterPhone(n): LoginPage', '+ submitOtp(c): HomePage']} />
      </div>
      <Arrow className="dep" label="uses" />
      <div className="dg-pkg">
        <span className="dg-pt">📦 core</span>
        <Cls {...p} id="driver" name="DriverManager" stereo="singleton" fields={['- driver: AppiumDriver']} methods={['+ get(): AppiumDriver', '+ quit()', '- create(platform)']} />
        <Ext label="reads" />
        <Cls {...p} id="devices" name="ConfigReader" fields={['- props: Properties']} methods={['+ platform(): String', '+ device(): String', '+ appPath(): String']} />
      </div>
    </div>
  )
}

export function FrameworkArch() {
  const [view, setView] = useState<View>('hld')
  const [active, setActive] = useState<LayerId>('driver') // the most impressive layer
  const layer = framework.layers.find((l) => l.id === active) ?? framework.layers[0]
  const pick: Pick = { active, select: setActive }

  return (
    <article id="framework" className="arch">
      <div className="arch-head">
        <p className="eyebrow">Framework architecture · {framework.where}</p>
        <h3>{framework.title}</h3>
        <p className="arch-sub">{framework.summary}</p>
        <div className="arch-badges">
          {framework.badges.map((b) => (
            <span key={b}>{b}</span>
          ))}
        </div>
      </div>

      <div className="dg-toggle" role="group" aria-label="Diagram view">
        <button type="button" className={view === 'hld' ? 'on' : ''} aria-pressed={view === 'hld'} onClick={() => setView('hld')}>
          HLD<small>system view</small>
        </button>
        <button type="button" className={view === 'lld' ? 'on' : ''} aria-pressed={view === 'lld'} onClick={() => setView('lld')}>
          LLD<small>class view</small>
        </button>
      </div>

      <div className="dg" key={view}>
        {view === 'hld' ? <Hld {...pick} /> : <Lld {...pick} />}
        <div className="dg-legend">
          {view === 'hld' ? (
            <>
              <span><i className="lg-flow" />data / control flow</span>
              <span><i className="lg-zone" />system boundary</span>
            </>
          ) : (
            <>
              <span><i className="lg-ext" />inheritance</span>
              <span><i className="lg-dep" />dependency</span>
              <span>«stereotype» · # protected · + public · - private</span>
            </>
          )}
          <span>Click any component for details ↓</span>
        </div>
      </div>

      <div className="arch-detail" key={layer.id} aria-live="polite">
        <div>
          <h4>
            <span aria-hidden="true">{layer.icon}</span> {layer.title}
          </h4>
          <p className="arch-what">{layer.what}</p>
          <ul>
            {layer.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
            <li>
              <b>Result: {layer.result}</b>
            </li>
          </ul>
          <div className="tags">
            {layer.tags.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
        </div>
        <pre className="arch-code" aria-label={`${layer.name} code example`}>
          <code>{highlight(layer.code)}</code>
        </pre>
      </div>
    </article>
  )
}

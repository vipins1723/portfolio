import fleetxLogo from './assets/logos/fleetx.png'
import incedoLogo from './assets/logos/incedo.png'
import paytmLogo from './assets/logos/paytm.svg'
import nitjLogo from './assets/logos/nitj.png'

export const profile = {
  name: 'Vipin Singh',
  role: 'Senior SDE – QA',
  company: 'Fleetx',
  location: 'India',
  email: 'vipinsnitj@gmail.com',
  phone: '+91-9001380664',
  linkedin: 'https://www.linkedin.com/in/vipin-singh-05v12a',
  // Served from public/; replace that file to update the resume.
  resume: '/Vipin_Singh_Resume.pdf',
  headline: 'I break software on purpose, so your users never do.',
  summary:
    'QA engineer with 3+ years building automation frameworks across web, mobile and APIs at Paytm, Fleetx and Incedo. ' +
    'I design test systems that catch regressions early, keep pipelines green and give teams the confidence to ship every sprint. ' +
    'Lately I build agentic QA workflows that turn Jira requirements into executed, validated tests.',
}

export const stats = [
  { value: '1,000+', label: 'automated test cases written and maintained' },
  { value: '60%', label: 'less manual testing effort at Paytm' },
  { value: '45%', label: 'faster regression execution' },
  { value: '40%', label: 'fewer regression defects leaking to production' },
]

export type Job = {
  company: string
  logo: string
  role: string
  period: string
  location: string
  blurb: string
  points: string[]
  tags: string[]
}

export const experience: Job[] = [
  {
    company: 'Fleetx Technologies',
    logo: fleetxLogo,
    role: 'Senior Software Development Engineer – QA',
    period: 'Aug 2026 – Present',
    location: 'India',
    blurb: 'Quality owner for a fleet-management SaaS product shipping every 15 days.',
    points: [
      'Own end-to-end QA for every 15-day sprint release, covering feature readiness, functional, manual, UI, API, regression and database testing, release validation and automation code reviews in collaboration with engineering and product teams; mentor 2 junior engineers by planning sprint deliverables and reviewing automation code before merge.',
      'Built a cross-platform mobile automation framework from scratch using Java, Appium, Selenium WebDriver, TestNG and Maven, leveraging Claude Code to accelerate framework development. Followed POM architecture to automate 300+ end-to-end test cases across Android and iOS; integrated GitLab CI/CD and Allure reporting, reducing suite execution time by ~80% through shared Appium sessions.',
      'Designed and developed a scalable end-to-end UI test automation framework from scratch using Playwright, JavaScript (Node.js) and the Page Object Model (POM), with 60+ automated test suites covering ERP, TMS, billing, consignment, contract and tyre management modules of a fleet management SaaS platform. Built reusable helper libraries, custom fixtures, session-based authentication, data-driven testing (Chance.js, dotenv) and multi-environment execution (QA/UAT/Production), plus parallel runs with retries, trace/video/screenshot capture on failure, Allure and HTML reporting, and GitLab CI/CD with Slack notifications. This reduced manual regression effort by 70%.',
      'Expanded API test automation coverage by writing and maintaining automated test suites for 25+ new REST APIs across FMS, ERP and TMS modules using Playwright and JavaScript (Node.js). Covered functional, negative, boundary, field-level and data-driven test cases with schema and response validation, ran them across Staging, Pre-Prod and Production through a GitLab CI/CD pipeline with Slack notifications, and found defects early to improve regression stability and release quality.',
    ],
    tags: ['Playwright', 'Appium', 'Java', 'JavaScript', 'REST APIs', 'GitLab CI/CD', 'Allure', 'Release ownership', 'Mentoring'],
  },
  {
    company: 'Paytm (One97 Communications)',
    logo: paytmLogo,
    role: 'QA Engineer',
    period: 'Dec 2024 – Aug 2026',
    location: 'India',
    blurb: 'Quality for Paytm’s Bus business across desktop web, mobile web, Android and iOS.',
    points: [
      'Developed and maintained UI, API and mobile automation across DWEB, MWEB, Android and iOS using Java, Selenium, TestNG, Rest Assured, Appium, Playwright and JavaScript (Node.js), reducing manual testing effort by 60% and regression execution time by 45%.',
      'Built and maintained 1,000+ automated test cases, achieving 70% automation coverage across 20+ critical business workflows; validated 15+ customer-facing Bus features, including Paytm Assured, Bus Sorting, Smart AI Filters, Smart AI Chatbot and Boarding/Dropping Point Location Services, reducing regression defect leakage by 40%.',
      'Owned QA for 2-week Agile sprint releases across 50+ pipeline runs, performing SQL-based database validation and analyzing execution logs, API payloads and application responses to debug automation failures and perform root cause analysis (RCA), reducing flaky test failures by 30% and supporting production release readiness.',
      'Developed a 14-stage Agentic AI-powered QA workflow integrating LLMs, MCP, Playwright and Jira to automate requirement analysis, test scenario generation, browser test execution, result validation and defect reporting; incorporated human-in-the-loop review and approval gates to improve QA traceability and control automated actions.',
    ],
    tags: ['Java', 'Selenium', 'Appium', 'Rest Assured', 'TestNG', 'Playwright', 'JavaScript', 'SQL', 'LLM / MCP', 'CI pipelines'],
  },
  {
    company: 'Incedo Inc.',
    logo: incedoLogo,
    role: 'Software Engineer',
    period: 'Jul 2023 – Aug 2024',
    location: 'India',
    blurb: 'Automation engineer working daily with a US-based product team.',
    points: [
      'Developed and executed 300+ UI and API automation tests in Java and Selenium, reducing manual testing by roughly 80–90%.',
      'Re-engineered automation reporting with FreeMarker templates, cutting report generation from ~600 ms to ~350 ms.',
      'Extended Jenkins reports with author names, bug IDs and Jira links for end-to-end traceability.',
    ],
    tags: ['Java', 'Selenium', 'Jenkins', 'FreeMarker', 'Jira'],
  },
]

export const featured = {
  title: 'Agentic QA Workflow',
  where: 'Paytm',
  summary:
    'An AI-orchestrated QA pipeline I initiated and architected for Paytm Bus. An LLM agent follows a 14-stage skill playbook: it pulls the Jira story over MCP, designs exhaustive test scenarios, runs them on real browsers and devices, files bugs, moves the Jira ticket and opens a PR with every artifact. Humans step in at just two approval gates.',
  badges: ['14-stage pipeline', '4 MCP servers', 'dweb · mweb · Android · iOS', '2 human gates', '~2,700-line skill playbook'],
  outcomes: [
    { value: '40%', label: 'less manual effort and test-cycle time' },
    { value: '457+', label: 'scenarios in the self-growing regression registry' },
    { value: '57/57', label: 'acceptance criteria covered on one ticket (79 scenarios)' },
    { value: '5', label: 'engineers adopted it daily · approved by management' },
  ],
  stack: ['LLM agents', 'MCP', 'Cursor', 'Claude Code', 'Playwright', 'LambdaTest', 'Appium', 'Jira', 'Git'],
}

// 10-second overview: who does what, left to right.
export const agenticOverview = {
  columns: [
    {
      icon: '📋',
      name: 'Jira',
      role: 'Source of truth',
      points: ['Fetches story, AC and comments', 'Pulls linked Figma designs', 'Detects clients and regression scope', 'Freshness check avoids re-fetching'],
      output: 'Structured context for testing',
    },
    {
      icon: '🔌',
      name: 'MCP servers',
      role: 'The bridge',
      points: ['Atlassian: Jira and Confluence', 'Playwright: real browser', 'Figma: design frames', 'Git / Bitbucket: pull requests'],
      output: 'AI acts on real systems, not just text',
    },
    {
      icon: '🧠',
      name: 'AI agent',
      role: 'Autonomous QA engineer',
      points: ['Analyzes acceptance criteria', 'Designs scenarios across 11 categories', 'Self-reviews as QA Lead and SDET', 'Files bugs and decides the verdict', 'Learns from previous runs'],
      output: 'Reviewed test plan + honest verdict',
    },
    {
      icon: '🎭',
      name: 'Execution',
      role: 'Runs on every client',
      points: ['Playwright MCP: desktop web', 'LambdaTest: real mobile devices', 'Appium: Android and iOS apps', 'Selenium / TestNG: CI regression'],
      output: 'Evidence: results, screenshots, report',
    },
  ],
  tagline: ['Jira provides requirements', 'MCP provides connectivity', 'AI provides intelligence', 'Playwright provides execution'],
}

// "Decisions" view: why the system can be trusted, and what I traded off.
export const agenticTrust = [
  { icon: '📏', title: 'Hard coverage rules', text: 'Every AC clause, route and user state needs at least one scenario.' },
  { icon: '🧮', title: 'Traceability blocks QA Done', text: 'Any uncovered AC stops the ticket from passing.' },
  { icon: '🧑', title: 'Human gate before execution', text: 'A person approves the test strategy; the agent can’t skip it.' },
  { icon: '⚖️', title: 'No false green', text: 'Skipped or blocked tests leave Jira untouched.' },
  { icon: '🗂️', title: 'Full audit trail', text: 'Every stage writes a file committed to Git.' },
  { icon: '🔁', title: 'Loop caps & hard stops', text: 'Self-review loops are capped; failures halt, never guess.' },
]

export const agenticVerdicts = [
  { when: 'Any AC not fully covered', verdict: 'Inconclusive', jira: 'No change' },
  { when: 'Any Fail or regression', verdict: 'QA Fail', jira: 'Moves' },
  { when: 'Anything Blocked / Skipped', verdict: 'Inconclusive', jira: 'No change' },
  { when: 'All Pass + every AC covered', verdict: 'QA Done', jira: 'Moves' },
]

export const agenticTradeoffs = [
  { decision: 'Skills as a state machine (markdown, not code)', why: 'Fast to iterate, readable, works in Cursor and Claude Code', cost: 'Relies on LLM compliance, so guards were added' },
  { decision: 'MCP instead of direct API calls', why: 'Pluggable, schema-validated; swap a server without touching the playbook', cost: 'Depends on server availability, so REST fallbacks exist' },
  { decision: 'Playwright MCP for exploration + Selenium for CI', why: 'LLM explores fast; Java harness gives deterministic, parallel runs', cost: 'Specs must be ported to the harness' },
  { decision: 'Only two human gates', why: 'Balances automation speed with control', cost: 'Approval can slow urgent runs' },
]

export const agenticLessons = [
  { problem: 'A run showed 30 passes but had silently missed routes and user states.', fix: 'Added a hard “comprehensive coverage” rule and traceability check.' },
  { problem: 'The agent once approved its own scenarios.', fix: 'Made the human review a hard stop the agent cannot bypass.' },
  { problem: 'A false QA Fail on a tracking-event name.', fix: 'Added an AC surface-existence check before failing a ticket.' },
]

// Second agentic project: multi-agent dev pipeline (Node.js + Claude Code).
export const devPipeline = {
  where: 'Paytm',
  title: 'Agentic Dev Pipeline',
  summary:
    'A Node.js orchestrator that turns a backend Jira ticket into a reviewed pull request. Ten Claude Code agents run in sequence, each with one job, and smart model routing balances cost against quality.',
  command: 'npm run workflow -- --ticket JIRA-123',
  badges: ['10 Claude Code agents', 'Haiku · Sonnet · Opus routing', 'review loop ≤ 2', 'Jira · Confluence · Bitbucket'],
  phases: [
    { name: 'Understand', agents: ['Analyze Jira', 'Repo context', 'Solution design'] },
    { name: 'Build', agents: ['Implement', 'Unit tests'] },
    { name: 'Verify', agents: ['Code review', 'Pre-checkin'], loop: 'fix loop ≤ 2 → back to Implement' },
    { name: 'Ship', agents: ['QA handoff', 'Docs', 'Monitoring'] },
  ],
  models: [
    { name: 'Haiku', tier: 'fast · low cost', use: 'Parsing: reads and structures the Jira ticket' },
    { name: 'Sonnet', tier: 'balanced', use: 'Writing: documentation and summaries' },
    { name: 'Opus', tier: 'deepest reasoning', use: 'Hard work: implementing and reviewing code' },
  ],
  extras: [
    { title: 'Context budget per agent', text: 'Each agent gets full repo context, a knowledge-base summary or none, to save tokens.' },
    { title: 'Per-run context store', text: 'Every agent reads the previous artifact and writes its own, so runs are traceable.' },
    { title: 'MCP wrappers', text: 'Jira, Confluence and Bitbucket clients the agents call programmatically.' },
  ],
}

// Layered system view (HLD) of the agentic workflow. Each band opens a detail panel.
export const agenticHld = [
  {
    id: 'L0',
    name: 'Human trigger',
    icon: '🧑‍💻',
    boxes: [{ name: 'QA engineer', tech: 'one chat prompt', chips: ['skill + Jira ticket', 'client', 'runner', 'regression scope'] }],
    title: 'L0 · One prompt starts the whole run',
    what: 'A QA engineer types a single instruction: follow the skill for this Jira ticket. Optional parameters pick the clients, the runner and the regression scope.',
    points: [
      'Trigger parameters: client (dweb, mweb, android, ios), runner (cloud or local), app version',
      'Unknown parameters abort early with a clear message instead of guessing',
      'The engineer only returns for two approvals',
    ],
    result: 'From ticket to tested in one prompt',
  },
  {
    id: 'L1',
    name: 'Agent runtime',
    icon: '🧠',
    boxes: [
      { name: 'LLM orchestrator', tech: 'Cursor · Claude Code', chips: ['reads skill', 'plans stages', 'calls tools', 'writes artifacts'] },
      { name: 'Personas', tech: 'same model, different roles', chips: ['QA Lead', 'SDET', 'Executor', 'Bug filer', 'Release closer'] },
    ],
    title: 'L1 · The LLM is the workflow engine, not a chatbot',
    what: 'There is no separate daemon: the agent itself reads the playbook, runs each stage in order, calls tools, and switches persona when a stage needs a reviewer.',
    points: [
      'Senior QA Lead persona reviews scenarios and auto-loops fixes (up to 3 rounds)',
      'Senior SDET persona maps every scenario to the automation framework',
      'Each stage loads its contract + the previous artifact, so nothing is re-derived',
    ],
    result: 'Senior-level review on every ticket',
  },
  {
    id: 'L2',
    name: 'Control plane',
    icon: '🛡️',
    boxes: [
      { name: 'Skills', tech: 'SKILL.md playbooks', chips: ['14 stages', 'templates', 'sub-skills'] },
      { name: 'Rules & hooks', tech: '.mdc · shell hooks', chips: ['auto-routing', 'secrets-guard', 'stage guards'] },
      { name: 'Team memory', tech: 'run journal', chips: ['prior runs', 'pitfalls', 'learnings'] },
    ],
    title: 'L2 · Policy-as-code for AI agents',
    what: 'The agent is governed by versioned markdown playbooks, rules and hooks, so behaviour is reviewable in Git and consistent across the team.',
    points: [
      '~2,700-line skill playbook defines every stage contract and output schema',
      'Guard scripts block Stage 2, bug filing and QA Done until checks pass',
      'Secrets-guard hook and gitleaks stop tokens or PII from being committed',
      'Shared team memory lets a new session inherit lessons from earlier runs',
    ],
    result: 'Predictable, auditable AI behaviour',
  },
  {
    id: 'L3',
    name: 'MCP layer',
    icon: '🔌',
    boxes: [
      { name: 'Atlassian MCP', tech: 'Jira · Confluence', chips: ['get issue', 'create bug', 'transition'] },
      { name: 'Playwright MCP', tech: 'browser', chips: ['navigate', 'snapshot', 'network'] },
      { name: 'Figma MCP', tech: 'designs', chips: ['design context', 'REST fallback'] },
      { name: 'Git / Bitbucket', tech: 'PRs', chips: ['branch', 'commit', 'pull request'] },
    ],
    title: 'L3 · MCP connects the LLM to real systems',
    what: 'Model Context Protocol servers expose Jira, browsers, Figma and Git as typed tools. The agent reads each tool schema before calling it, so no integration is hard-coded.',
    points: [
      'Atlassian MCP: status gate, context fetch, bug creation, transitions and comments',
      'Playwright MCP: drives the browser, captures accessibility snapshots and network calls',
      'Documented fallbacks (REST helpers) when an MCP server is unavailable',
    ],
    result: 'Pluggable integrations, zero glue code',
  },
  {
    id: 'L4',
    name: 'Execution',
    icon: '🚀',
    boxes: [
      { name: 'Desktop web', tech: 'Playwright MCP', chips: ['1280×800'] },
      { name: 'Mobile web', tech: 'LambdaTest', chips: ['real device', 'mobile UA'] },
      { name: 'Android · iOS', tech: 'Appium', chips: ['LambdaTest', 'local USB'] },
      { name: 'CI regression', tech: 'Selenium · TestNG', chips: ['Java 21', 'Allure'] },
    ],
    title: 'L4 · Every client, cloud or local',
    what: 'Each scenario runs on the right surface: Playwright for desktop web, real devices on LambdaTest for mobile web and apps, local Appium when a phone is plugged in.',
    points: [
      'Runs the full booking journey: Home → Search → Seat → Review → Payment → Order → Cancel',
      'Mobile web always uses a real mobile User-Agent to avoid false passes',
      'Deterministic Selenium/TestNG harness in CI for repeatable regression',
    ],
    result: '4 clients covered per ticket',
  },
  {
    id: 'L5',
    name: 'Artifacts',
    icon: '🗂️',
    boxes: [
      { name: 'Run folder', tech: 'per ticket', chips: ['context.md', 'scenarios.md', 'execution.csv', 'bugs.md'] },
      { name: 'Regression registry', tech: 'append-only CSV', chips: ['full pack', 'P0 sanity'] },
      { name: 'Jira', tech: 'status · bugs', chips: ['QA Done / Fail', 'evidence'] },
      { name: 'Pull request', tech: 'with review', chips: ['artifacts', 'pr-review.md'] },
    ],
    title: 'L5 · Durable evidence for every decision',
    what: 'Every stage writes a file, so a run can be audited, resumed or reused. Executed scenarios feed a cumulative regression registry that grows with every ticket.',
    points: [
      '20+ artifacts per ticket: context, scenarios, traceability, coverage, execution, bugs',
      'Registry de-duplicates by ticket + scenario + surface and stays append-only',
      'Jira gets the verdict, a scenarios comment and a zipped report',
    ],
    result: 'Regression suite that builds itself',
  },
]

// Stages 0–8 of the pipeline. `gate` marks the only two human approvals.
export const agenticStages = [
  {
    n: '0',
    name: 'Pre-flight',
    icon: '🛫',
    what: 'Checks the ticket is really ready for QA, then sets up an isolated branch for the run.',
    points: ['Aborts unless Jira status is Ready for QA / In QA', 'Creates a timestamped feature branch', 'Parses client, runner and app version'],
    outputs: ['branch', 'context.md (metadata)'],
  },
  {
    n: '1',
    name: 'Context',
    icon: '📥',
    what: 'Builds the full picture of the story from Jira, Figma and the dev repo.',
    points: ['Freshness gate: full Jira fetch only when something changed (saves tokens)', 'Figma gate with MCP → REST fallback', 'Client resolution recorded once, never re-guessed'],
    outputs: ['context.md', 'discovery.md'],
  },
  {
    n: '1.5',
    name: 'Repo & UI knowledge',
    icon: '🔎',
    what: 'Reads the frontend code and existing framework so scenarios match the real app.',
    points: ['Per-screen routes, DOM landmarks and network calls', 'Theme variants with source citations', 'Prior framework coverage'],
    outputs: ['repo-analysis.md', 'knowledge.md'],
  },
  {
    n: '2',
    name: 'Scenario design',
    icon: '🧩',
    gate: 'Human gate #1',
    what: 'The most complex stage: writes exhaustive scenarios, reviews them, and waits for a human to approve.',
    points: [
      '11 categories A–K: happy path, edge, negative, security, a11y, visual, API, cross-flow…',
      'Hard rule: every AC clause, route and user state has at least one scenario',
      'QA Lead review, traceability and coverage loops, then SDET automation mapping',
    ],
    outputs: ['scenarios.md', 'traceability.md', 'coverage.md', 'automation-mapping.md', 'review-strategy.md'],
  },
  {
    n: '3',
    name: 'Execute',
    icon: '▶️',
    what: 'Runs every approved scenario on each client and records evidence.',
    points: ['dweb via Playwright MCP; mweb, Android, iOS via LambdaTest or local Appium', 'Default booking → payment → cancel journey', 'Screenshots and network logs on failure'],
    outputs: ['execution.csv per client', 'screenshots', 'logs'],
  },
  {
    n: '4',
    name: 'Regression',
    icon: '🔁',
    optional: true,
    what: 'Only when the ticket asks for it: runs the sanity (P0) or full regression pack.',
    points: ['Scope read from the Jira description and comments', 'Compares with a baseline to detect regressions', 'Covers consumer, operator and seller panels'],
    outputs: ['suite execution.csv', 'baseline.csv', 'summary.md'],
  },
  {
    n: '5',
    name: 'Bug filing',
    icon: '🐞',
    what: 'Turns every failure into a properly linked Jira bug with evidence.',
    points: ['Linked to the story and its epic; sprint and assignee copied', 'Frontend vs API bugs routed to the right project', 'Screenshot attached automatically'],
    outputs: ['bugs.md', 'Jira bugs'],
  },
  {
    n: '6',
    name: 'Verdict',
    icon: '⚖️',
    what: 'Decides the Jira status with a strict verdict matrix, so a green run can’t hide gaps.',
    points: ['Partial AC coverage → no transition', 'Any Fail → QA Fail; Blocked/Skipped → inconclusive', 'All pass + full coverage → QA Done, registry updated'],
    outputs: ['Jira transition + comment', 'registry rows', 'report.zip'],
  },
  {
    n: '7',
    name: 'Revisit & memory',
    icon: '🧠',
    what: 'Suggests follow-ups and saves what was learned for the next run.',
    points: ['Recommendations only; never auto-edits the suite', 'Persists run memory to the team journal'],
    outputs: ['revisit-recommendations.md', 'RUN_JOURNAL'],
  },
  {
    n: '8',
    name: 'Pull request',
    icon: '📬',
    gate: 'Human gate #2',
    what: 'Commits all artifacts and opens a reviewed PR, after asking before the first push.',
    points: ['Conventional commit, PR against the base branch', 'QA Lead persona auto-reviews the PR', 'Never merges, never force-pushes'],
    outputs: ['pull request', 'pr-review.md', 'Jira PR comment'],
  },
]

// LLD sequence diagram: lanes and messages (from/to are lane indexes).
export const agenticSequence = {
  lanes: ['QA engineer', 'LLM agent', 'Atlassian MCP', 'Playwright MCP', 'Git / PR'],
  messages: [
    { from: 0, to: 1, label: 'follow skill + Jira ticket' },
    { from: 1, to: 2, label: 'getJiraIssue(status, AC)' },
    { from: 2, to: 1, label: 'issue JSON', reply: true },
    { from: 1, to: 1, label: 'write context.md · scenarios.md' },
    { from: 1, to: 0, label: 'review strategy: approve?', gate: true },
    { from: 0, to: 1, label: 'approved', reply: true },
    { from: 1, to: 3, label: 'navigate · click · snapshot' },
    { from: 3, to: 1, label: 'DOM snapshot + network', reply: true },
    { from: 1, to: 2, label: 'createJiraIssue(bug) · transition' },
    { from: 1, to: 0, label: 'push artifacts?', gate: true },
    { from: 1, to: 4, label: 'commit · push · create PR' },
    { from: 1, to: 2, label: 'comment PR link on ticket' },
  ],
  guardrails: [
    'Never merges or force-pushes',
    'Secrets-guard hook + gitleaks',
    'PII masked in logs and fixtures',
    'Stage 7 never auto-edits the suite',
    'Reads tool schema before every MCP call',
  ],
}

export const projects = [
  {
    title: 'Cross-platform automation suite',
    where: 'Paytm',
    text: 'One framework covering desktop web, mobile web, Android and iOS for the Bus booking flow. Shared page objects, API-level test data setup and CI-friendly TestNG suites.',
    metric: '70% coverage · 20+ workflows',
  },
  {
    title: 'Agentic module test framework',
    where: 'Fleetx',
    text: 'API and UI automation for agentic AI features, designed from the ground up to catch failures early while the AI capabilities are integrated into a mature product.',
    metric: 'In progress · built from scratch',
  },
  {
    title: 'Faster, traceable test reports',
    where: 'Incedo',
    text: 'Rebuilt report generation on FreeMarker templates and enriched Jenkins output with authors, bug IDs and Jira links so every failure points to an owner.',
    metric: '600 ms → 350 ms',
  },
]

// Shown as the highlighted "core stack" strip and emphasised inside each group.
export const coreSkills = [
  'Java',
  'JavaScript',
  'Python',
  'Playwright',
  'Selenium WebDriver',
  'Appium',
  'Rest Assured',
  'TestNG',
  'API Automation',
  'CI/CD Pipelines',
  'Test Automation Framework Design',
]

export type SkillGroup = {
  group: string
  icon: 'code' | 'device' | 'api' | 'pipeline' | 'check' | 'tool' | 'cpu'
  items: string[]
}

export const skills: SkillGroup[] = [
  { group: 'Programming', icon: 'code', items: ['Java', 'JavaScript', 'Python', 'SQL'] },
  {
    group: 'UI & Mobile Automation',
    icon: 'device',
    items: ['Selenium WebDriver', 'Appium', 'TestNG', 'Playwright', 'Page Object Model (POM)'],
  },
  {
    group: 'API & Database Testing',
    icon: 'api',
    items: ['Rest Assured', 'REST APIs', 'Swagger', 'Postman', 'API Automation', 'Database Testing', 'SQL'],
  },
  {
    group: 'CI/CD & DevOps',
    icon: 'pipeline',
    items: ['Jenkins', 'Maven', 'Git', 'GitHub', 'GitLab', 'Bitbucket', 'Docker', 'Kubernetes', 'CI/CD Pipelines'],
  },
  {
    group: 'Testing',
    icon: 'check',
    items: [
      'Functional Testing',
      'Regression Testing',
      'Exploratory Testing',
      'Integration Testing',
      'End-to-End Testing',
      'Mobile Testing',
      'API Testing',
      'BDD',
      'Test Strategy',
      'Root Cause Analysis',
    ],
  },
  { group: 'Tools', icon: 'tool', items: ['Jira', 'Charles Proxy', 'JMeter', 'Claude', 'Cursor'] },
  {
    group: 'Engineering',
    icon: 'cpu',
    items: [
      'Object-Oriented Programming',
      'Data Structures and Algorithms',
      'DBMS',
      'System Design Fundamentals',
      'Test Automation Framework Design',
      'Agile/Scrum',
    ],
  },
]

export const leadership = [
  {
    title: 'Mentor',
    where: 'Paytm & Fleetx',
    text: 'Trained 3 interns in testing and automation; all three earned PPOs. Now guiding 2 junior engineers and reviewing their code before merge.',
  },
  {
    title: 'Overall Coordinator, Techniti',
    where: 'NIT Jalandhar',
    text: 'Led a 5-person team inside a 30–40 member committee for a tech fest of 500 participants and 25–30 events. Directly ran 15 events plus scheduling, venues, volunteers and sponsors in a ₹20 lakh sponsorship environment.',
  },
  {
    title: 'Volunteer Teacher, Prayas',
    where: 'NIT Jalandhar · 2 years',
    text: 'Taught 30–40 children from nearby underprivileged communities through weekend and weekday sessions.',
  },
]

export const education = {
  logo: nitjLogo,
  school: 'Dr. B. R. Ambedkar National Institute of Technology, Jalandhar',
  degree: 'B.Tech',
  period: '2019 – 2023',
  grade: 'CGPA 7.41 / 10',
  internships: [
    {
      org: 'Dow Chemical International',
      period: 'Jun – Aug 2022',
      text: 'Industry project on physical recycling of rigid polyurethane foam for PU moulding.',
    },
    {
      org: 'RINL – Visakhapatnam Steel Plant',
      period: 'Dec 2021 – Jan 2022',
      text: 'Technical training at the Coke Oven & Coal Chemicals Plant; project on effluent treatment.',
    },
  ],
}

export const interests = ['Product & technology', 'Entrepreneurship', 'Badminton', 'Travel', 'Fitness']

// Lines printed by the hero's fake test runner.
export const runnerLines = [
  { name: 'jira_story_to_scenarios', time: '2.1s' },
  { name: 'bus_search_dweb', time: '1.4s' },
  { name: 'seat_selection_android', time: '3.2s' },
  { name: 'payment_flow_ios', time: '2.7s' },
  { name: 'booking_api_contract', time: '0.4s' },
  { name: 'agentic_module_regression', time: '1.9s' },
]

// The 30-second "Recruiter mode" summary (opened from the hero, or directly via /#recruiter).
export const recruiter = {
  title: 'Senior SDE – QA · 3+ years in test automation',
  pitch:
    'I build automation frameworks from scratch for web, mobile and APIs, and I use AI (agentic workflows, Claude Code, Cursor) to test faster and smarter.',
  lookingFor: 'Open to SDET / Senior QA Automation roles',
  numbers: [
    { value: '1,000+', label: 'automated tests built' },
    { value: '300+', label: 'mobile E2E tests (Android + iOS)' },
    { value: '70%', label: 'less manual regression' },
    { value: '40%', label: 'less effort with AI QA workflow' },
  ],
  automation: [
    {
      area: 'Web UI',
      stack: 'Playwright · Selenium · JS / Java',
      proof: 'Playwright + POM framework from scratch: 60+ suites across 6 SaaS modules.',
    },
    {
      area: 'Mobile',
      stack: 'Appium · Java · TestNG',
      proof: '300+ E2E tests on Android & iOS; ~80% faster runs via shared sessions.',
    },
    {
      area: 'API',
      stack: 'Rest Assured · Playwright',
      proof: '25+ new REST APIs automated with schema, negative and data-driven tests.',
    },
    {
      area: 'CI/CD',
      stack: 'GitLab CI · Jenkins · Allure',
      proof: 'Suites run every release across QA, UAT and Production with Slack alerts.',
    },
  ],
  ai: [
    {
      title: 'Agentic QA workflow',
      text: 'Jira story → LLM writes scenarios → Playwright runs them → agent files bugs (MCP). Adopted by 5 engineers, 40% less effort.',
    },
    {
      title: 'AI-assisted framework building',
      text: 'Used Claude Code to build the 300+ test Appium framework faster.',
    },
    {
      title: 'Testing AI features',
      text: 'Designing API + UI automation for agentic AI modules at Fleetx.',
    },
  ],
  aiTools: ['Claude Code', 'Cursor', 'MCP', 'LLM agents'],
}

// Interactive architecture diagram of the Fleetx mobile framework (Work section).
// Code samples are short generic illustrations, not Fleetx source code.
export const framework = {
  where: 'Fleetx',
  title: 'How I built the mobile automation framework',
  summary:
    'A cross-platform Appium framework built from scratch. Switch between the system view and the class view, and click any component.',
  badges: ['300+ E2E tests', 'Android + iOS', '~80% faster runs', 'Built with Claude Code'],
  layers: [
    {
      id: 'tests',
      icon: '🧪',
      name: 'Tests',
      tech: 'TestNG',
      title: 'Test layer: readable end-to-end scenarios',
      what: 'Where test cases live. Each test reads like a user journey and only talks to page objects, never to raw locators.',
      points: [
        '300+ end-to-end test cases covering Android and iOS',
        'Grouped into smoke and regression suites with TestNG',
        'Same test code runs on both platforms',
      ],
      result: 'One suite, two platforms',
      tags: ['Java', 'TestNG', 'Maven'],
      code: `// Simplified example
@Test(groups = {"smoke", "regression"})
public void userCanLogIn() {
  new LoginPage()
      .enterPhone("9000000000")
      .submitOtp("1234");

  assertTrue(new HomePage().isLoaded());
}`,
    },
    {
      id: 'pages',
      icon: '📄',
      name: 'Page Objects',
      tech: 'POM',
      title: 'Page Objects: one class per screen',
      what: 'Every app screen is a class that hides its locators and exposes actions, so UI changes are fixed in one place.',
      points: [
        'Page Object Model architecture across the whole app',
        'Shared base page with reusable taps, typing, waits and swipes',
        'Platform-specific locators behind one common API',
      ],
      result: 'UI change = one-line fix',
      tags: ['POM', 'Java', 'Appium'],
      code: `// Simplified example
public class LoginPage extends BasePage {
  @AndroidFindBy(id = "phone_input")
  @iOSXCUITFindBy(accessibility = "phone")
  private WebElement phone;

  public LoginPage enterPhone(String number) {
    type(phone, number);   // waits + types
    return this;
  }
}`,
    },
    {
      id: 'driver',
      icon: '⚙️',
      name: 'Driver core',
      tech: 'Appium',
      title: 'Driver core: shared Appium sessions',
      what: 'The engine under every test: one place that creates, reuses and tears down Appium sessions for both platforms.',
      points: [
        'Driver factory picks Android or iOS capabilities from config',
        'Shared sessions across tests instead of a fresh app launch each time',
      ],
      result: '~80% faster suite execution',
      tags: ['Java', 'Appium', 'Selenium WebDriver'],
      code: `// Simplified example
public class DriverManager {
  private static AppiumDriver driver;

  public static AppiumDriver get() {
    if (driver == null) driver = create(Config.platform());
    return driver; // reused across tests
  }
}`,
    },
    {
      id: 'devices',
      icon: '📱',
      name: 'Devices',
      tech: 'Android · iOS',
      title: 'Devices: Android and iOS from one config',
      what: 'Tests choose the platform at run time; the framework supplies the right capabilities for each device.',
      points: [
        'Android (UiAutomator2) and iOS (XCUITest) support',
        'Platform and device picked through config, not code changes',
        'Runs on emulators, simulators and real devices',
      ],
      result: 'Switch platform with one flag',
      tags: ['Android', 'iOS', 'Appium'],
      code: `// Simplified example
UiAutomator2Options android = new UiAutomator2Options()
    .setDeviceName(Config.device())
    .setApp(Config.appPath());

XCUITestOptions ios = new XCUITestOptions()
    .setDeviceName(Config.device())
    .setApp(Config.appPath());`,
    },
    {
      id: 'ci',
      icon: '🔁',
      name: 'CI/CD',
      tech: 'GitLab',
      title: 'CI/CD: tests run in the pipeline',
      what: 'The suite runs automatically in GitLab CI/CD, so every release is checked before it ships.',
      points: [
        'GitLab CI/CD pipeline builds and runs suites with Maven',
        'Smoke and regression suites triggered per release',
        'Results published as Allure reports for the team',
      ],
      result: 'Every 15-day release is tested',
      tags: ['GitLab CI/CD', 'Maven'],
      code: `# Simplified example
mobile-regression:
  stage: test
  script:
    - mvn clean test -Dgroups=regression
  artifacts:
    when: always
    paths: [allure-results/]`,
    },
    {
      id: 'reports',
      icon: '📊',
      name: 'Reports',
      tech: 'Allure',
      title: 'Reports: Allure with screenshots',
      what: 'Every run produces an Allure report with steps, timings and evidence, so failures are easy to debug.',
      points: [
        'Step-by-step Allure reports for every test',
        'Screenshot attached automatically on failure',
        'Trends across runs to spot flaky tests',
      ],
      result: 'Failures debugged in minutes',
      tags: ['Allure', 'TestNG listeners'],
      code: `// Simplified example
@Override
public void onTestFailure(ITestResult result) {
  byte[] shot = DriverManager.get()
      .getScreenshotAs(OutputType.BYTES);
  Allure.addAttachment("Failure", "image/png",
      new ByteArrayInputStream(shot), "png");
}`,
    },
  ],
}

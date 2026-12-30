import { expect, test, type Page } from '@playwright/test'

// The live badge's test count is read from this file: keep one `test(` per line start.

const EMAIL = 'vipinsnitj@gmail.com'
const SECTIONS = ['experience', 'work', 'skills', 'about', 'contact']

// Keep tests hermetic: stub the GitHub API (live badge) and the form-to-email service.
async function stubNetwork(page: Page, formStatus = 200) {
  await page.route('https://api.github.com/**', (route) =>
    route.fulfill({
      json: { workflow_runs: [{ conclusion: 'success', updated_at: new Date().toISOString(), html_url: 'https://github.com' }] },
    }),
  )
  await page.route('https://formsubmit.co/**', (route) =>
    route.fulfill({
      status: formStatus,
      json: formStatus === 200 ? { success: 'true', message: 'ok' } : { success: 'false', message: 'Service unavailable.' },
    }),
  )
}

test.beforeEach(async ({ page }) => {
  await stubNetwork(page)
})

test.describe('page basics', () => {
  test('has a descriptive title and meta description', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/Vipin Singh/)
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /QA/)
  })

  test('loads without console errors', async ({ page }) => {
    const errors: string[] = []
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
    page.on('pageerror', (e) => errors.push(e.message))
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    expect(errors).toEqual([])
  })

  test('hero shows name, role and call-to-action buttons', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1, name: 'Vipin Singh' })).toBeVisible()
    await expect(page.locator('.hero .eyebrow')).toContainText('Senior SDE – QA')
    await expect(page.getByRole('link', { name: /Get in touch/ })).toBeVisible()
    await expect(page.getByRole('link', { name: /View resume/ })).toBeVisible()
  })

  test('has exactly one h1 and every button has an accessible name', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('h1')).toHaveCount(1)
    for (const button of await page.getByRole('button').all()) {
      const name = (await button.getAttribute('aria-label')) || (await button.innerText()).trim()
      expect(name, 'button without accessible name').not.toBe('')
    }
  })

  test('loads in under 3 seconds', async ({ page }) => {
    await page.goto('/')
    const ms = await page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming
      return nav.loadEventEnd - nav.startTime
    })
    expect(ms).toBeLessThan(3000)
  })
})

test.describe('navigation', () => {
  test('nav has a link for every section', async ({ page }) => {
    await page.goto('/')
    const nav = page.getByRole('navigation', { name: 'Sections' })
    for (const id of SECTIONS) await expect(nav.locator(`a[href="#${id}"]`)).toHaveCount(1)
  })

  test('every in-page link points to an existing section', async ({ page }) => {
    await page.goto('/')
    const hashes = await page.locator('a[href^="#"]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).hash))
    for (const hash of hashes.filter((h) => h.length > 1)) await expect(page.locator(hash)).toHaveCount(1)
  })

  test('clicking a nav link scrolls to the section and highlights it', async ({ page }) => {
    await page.goto('/')
    const link = page.getByRole('navigation', { name: 'Sections' }).locator('a[href="#skills"]')
    await link.click()
    await expect(page.locator('#skills')).toBeInViewport()
    await expect(link).toHaveClass(/active/)
  })
})

test.describe('content', () => {
  test('experience lists all three companies with details', async ({ page }) => {
    await page.goto('/')
    for (const company of ['Fleetx Technologies', 'Paytm', 'Incedo']) {
      await expect(page.locator('.job-company', { hasText: company })).toBeVisible()
    }
    expect(await page.locator('.job-points li').count()).toBeGreaterThanOrEqual(10)
  })

  test('experience bullets slide in when scrolled into view', async ({ page }) => {
    await page.goto('/')
    const bullet = page.locator('.job-points li').first()
    await bullet.scrollIntoViewIfNeeded()
    await expect(bullet).toHaveClass(/in-view/)
    await expect(bullet).toHaveCSS('opacity', '1')
  })

  test('skills section highlights the core stack', async ({ page }) => {
    await page.goto('/')
    const core = page.locator('.core-tags')
    for (const skill of ['Java', 'Playwright', 'Appium', 'Rest Assured']) {
      await expect(core.getByText(skill, { exact: true })).toBeVisible()
    }
  })

  test('all images load and have alt text', async ({ page }) => {
    await page.goto('/')
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await page.waitForLoadState('networkidle')
    for (const img of await page.locator('img:visible').all()) {
      await img.scrollIntoViewIfNeeded()
      await expect(img).toHaveAttribute('alt', /.+/)
      await expect.poll(() => img.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
    }
  })
})

test.describe('links & resume', () => {
  test('resume link serves a PDF', async ({ page, request }) => {
    await page.goto('/')
    const href = await page.getByRole('link', { name: /View resume/ }).getAttribute('href')
    const res = await request.get(href!)
    expect(res.status()).toBe(200)
    expect(res.headers()['content-type']).toContain('pdf')
  })

  test('external links open in a new tab safely', async ({ page }) => {
    await page.goto('/')
    for (const link of await page.locator('a[target="_blank"]').all()) {
      await expect(link).toHaveAttribute('rel', /noreferrer|noopener/)
    }
  })

  test('email contact card uses the correct address', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('.contact-card', { hasText: 'Email' })).toHaveAttribute('href', new RegExp(`^mailto:${EMAIL}`))
  })
})

test.describe('contact form', () => {
  test('blocks submitting an empty form', async ({ page }) => {
    let sent = false
    page.on('request', (r) => r.url().includes('formsubmit.co') && (sent = true))
    await page.goto('/#contact')
    await page.getByRole('button', { name: 'Send message' }).click()
    expect(await page.locator('.contact-form').evaluate((f) => (f as HTMLFormElement).checkValidity())).toBe(false)
    expect(sent).toBe(false)
  })

  test('rejects an invalid email address', async ({ page }) => {
    await page.goto('/#contact')
    const email = page.locator('input[name="email"]')
    await email.fill('not-an-email')
    expect(await email.evaluate((el) => (el as HTMLInputElement).validity.typeMismatch)).toBe(true)
  })

  test('sends a valid message and shows a confirmation', async ({ page }) => {
    await page.goto('/#contact')
    await page.locator('input[name="name"]').fill('QA Bot')
    await page.locator('input[name="email"]').fill('qa@example.com')
    await page.locator('textarea[name="message"]').fill('Automated test message from the Playwright suite.')
    const request = page.waitForRequest('https://formsubmit.co/**')
    await page.getByRole('button', { name: 'Send message' }).click()
    const body = (await request).postDataJSON()
    expect(body).toMatchObject({ name: 'QA Bot', email: 'qa@example.com' })
    await expect(page.getByText('Message sent!')).toBeVisible()
  })

  test('shows a helpful error when sending fails', async ({ page }) => {
    await page.unrouteAll()
    await stubNetwork(page, 500)
    await page.goto('/#contact')
    await page.locator('input[name="name"]').fill('QA Bot')
    await page.locator('input[name="email"]').fill('qa@example.com')
    await page.locator('textarea[name="message"]').fill('This send is expected to fail.')
    await page.getByRole('button', { name: 'Send message' }).click()
    await expect(page.getByRole('alert')).toContainText(EMAIL)
  })
})

test.describe('interactive features', () => {
  test('theme toggle switches theme and remembers it after reload', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' })
    await page.goto('/')
    await page.getByRole('button', { name: 'Toggle colour theme' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  })

  test('"Run tests on this page" runs live checks and all pass', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: /Run tests on this page/ }).click()
    const summary = page.locator('.runner .live-summary')
    await expect(summary).toContainText(/\d+ passed/, { timeout: 15_000 })
    await expect(summary).toContainText(', 0 failed')
    await expect(page.locator('.runner .fail')).toHaveCount(0)
  })

  test('live test badge shows the suite status', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('.test-badge')).toContainText(/Playwright tests passing/)
    await expect(page.locator('.test-badge')).toHaveAttribute('href', '/report/')
  })
})

test.describe('recruiter mode', () => {
  test('opens the 30-second summary with automation and AI highlights', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: /30-second summary/ }).click()
    const dialog = page.getByRole('dialog', { name: 'Vipin Singh' })
    await expect(dialog).toBeVisible()
    await expect(dialog).toContainText('Automation experience')
    await expect(dialog).toContainText('How I use AI in QA')
    await expect(dialog.getByRole('link', { name: 'Download resume' })).toHaveAttribute('href', /\.pdf$/)
    await expect(dialog.getByRole('link', { name: 'Email me' })).toHaveAttribute('href', `mailto:${EMAIL}`)
  })

  test('background page stays still while the summary is open', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 600 })
    await page.goto('/')
    await page.getByRole('button', { name: /30-second summary/ }).click()
    const dialog = page.getByRole('dialog', { name: 'Vipin Singh' })
    await dialog.hover()
    for (let i = 0; i < 8; i++) await page.mouse.wheel(0, 800) // scroll well past the popup's end
    await expect.poll(() => dialog.evaluate((d) => d.scrollTop)).toBeGreaterThan(0)
    expect(await page.evaluate(() => window.scrollY)).toBe(0)
    await page.keyboard.press('Escape')
    await expect(page.locator('html')).not.toHaveClass(/modal-open/)
    await page.mouse.wheel(0, 800)
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0)
  })

  test('closes with Escape and the close button, and opens from a #recruiter link', async ({ page }) => {
    await page.goto('/#recruiter')
    const dialog = page.getByRole('dialog', { name: 'Vipin Singh' })
    await expect(dialog).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await page.getByRole('button', { name: /30-second summary/ }).click()
    await dialog.getByRole('button', { name: 'Close summary' }).click()
    await expect(dialog).toBeHidden()
  })
})

test.describe('agentic workflow architecture', () => {
  test('opens on a 10-second overview: Jira → MCP → AI agent → Execution', async ({ page }) => {
    await page.goto('/')
    const card = page.locator('.ag')
    await expect(card.getByRole('button', { name: /^Overview/ })).toHaveAttribute('aria-pressed', 'true')
    await expect(card.locator('.ag-ov-col > b')).toHaveText(['Jira', 'MCP servers', 'AI agent', 'Execution'])
    await expect(card.locator('.ag-ov-tag')).toContainText('Humans approve at 2 gates')
  })

  test('decisions view explains trust layers, verdict rules and trade-offs', async ({ page }) => {
    await page.goto('/')
    const card = page.locator('.ag')
    await card.getByRole('button', { name: /^Decisions/ }).click()
    await expect(card.locator('.ag-trust > div')).toHaveCount(6)
    await expect(card.locator('.ag-table tbody tr')).toHaveCount(4)
    await expect(card.locator('.ag-trade li')).toHaveCount(4)
    await expect(card.locator('.ag-lessons > div')).toHaveCount(3)
  })

  test('HLD shows six layers and opens layer details', async ({ page }) => {
    await page.goto('/')
    const card = page.locator('.ag')
    await card.getByRole('button', { name: /^HLD/ }).click()
    await expect(card.locator('.ag-band')).toHaveCount(6)
    await card.getByRole('button', { name: 'L3 MCP layer' }).click()
    await expect(card.locator('.arch-detail')).toContainText('MCP connects the LLM to real systems')
  })

  test('pipeline shows stages 0–8 with two human gates', async ({ page }) => {
    await page.goto('/')
    const card = page.locator('.ag')
    await card.getByRole('button', { name: /^Pipeline/ }).click()
    await expect(card.locator('.ag-stage')).toHaveCount(10)
    await expect(card.locator('.ag-stage.gate')).toHaveCount(2)
    await card.getByRole('button', { name: 'Stage 6 Verdict' }).click()
    await expect(card.locator('.arch-detail')).toContainText('QA Done')
  })

  test('LLD shows the MCP sequence diagram with guardrails', async ({ page }) => {
    await page.goto('/')
    const card = page.locator('.ag')
    await card.getByRole('button', { name: /^LLD/ }).click()
    await expect(card.locator('.ag-lane')).toHaveCount(5)
    await expect(card.locator('.ag-row')).toHaveCount(12)
    await expect(card.locator('.ag-guard')).toContainText('Never merges')
  })
})

test.describe('agentic dev pipeline', () => {
  test('shows the 10-agent chain and Haiku/Sonnet/Opus routing', async ({ page }) => {
    await page.goto('/')
    const card = page.locator('.dp')
    await expect(card.locator('h3')).toHaveText('Agentic Dev Pipeline')
    await expect(card.locator('.dp-agent')).toHaveCount(10)
    await expect(card.locator('.dp-model b')).toHaveText(['Haiku', 'Sonnet', 'Opus'])
    await expect(card.locator('.dp-loop')).toContainText('fix loop')
  })
})

test.describe('framework architecture', () => {
  test('HLD view shows the system and starts on the driver core', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('.arch').getByRole('button', { name: /^HLD/ })).toHaveAttribute('aria-pressed', 'true')
    await expect(page.getByRole('button', { name: 'Driver core (Appium Java client)' })).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('.arch .arch-detail')).toContainText('~80% faster')
    await page.getByRole('button', { name: 'Allure report (HTML)' }).click()
    await expect(page.locator('.arch-detail .arch-code')).toContainText('onTestFailure')
  })

  test('LLD view shows UML classes that open their layer details', async ({ page }) => {
    await page.goto('/')
    await page.locator('.arch').getByRole('button', { name: /^LLD/ }).click()
    await expect(page.locator('.dg-cls')).toHaveCount(7)
    await page.getByRole('button', { name: 'Class LoginPage' }).click()
    await expect(page.locator('.arch .arch-detail')).toContainText('Page Objects: one class per screen')
  })
})

test.describe('command palette', () => {
  test('Ctrl/⌘+K opens it, typing filters, Esc closes', async ({ page }) => {
    await page.goto('/')
    await page.keyboard.press('ControlOrMeta+K')
    const palette = page.getByRole('dialog', { name: 'Command palette' })
    await expect(palette).toBeVisible()
    await expect(page.getByRole('combobox', { name: 'Type a command or search' })).toBeFocused()
    await page.keyboard.type('res')
    await expect(palette.getByRole('option').first()).toHaveText(/Download resume/)
    await expect(palette.getByRole('option').first()).toHaveAttribute('aria-selected', 'true')
    await page.keyboard.type('zzz')
    await expect(palette).toContainText('No results')
    await page.keyboard.press('Escape')
    await expect(palette).toBeHidden()
  })

  test('arrow keys + Enter jump to a section', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Open command palette' }).click()
    await page.keyboard.type('skill')
    await page.keyboard.press('Enter')
    await expect(page.getByRole('dialog', { name: 'Command palette' })).toBeHidden()
    await expect(page.locator('#skills')).toBeInViewport()
    await page.keyboard.press('ControlOrMeta+K')
    await page.keyboard.press('ArrowDown')
    await expect(page.locator('#cmd-experience')).toHaveAttribute('aria-selected', 'true')
  })

  test('copy email action copies the address and confirms', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await page.goto('/')
    await page.keyboard.press('ControlOrMeta+K')
    await page.keyboard.type('copy email')
    await page.keyboard.press('Enter')
    await expect(page.getByRole('status').filter({ hasText: 'Email copied' })).toBeVisible()
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(EMAIL)
  })
})

test.describe('interactive terminal', () => {
  async function run(page: Page, command: string) {
    const input = page.getByRole('textbox', { name: 'Terminal command' })
    await input.fill(command)
    await input.press('Enter')
  }

  test('help lists the available commands', async ({ page }) => {
    await page.goto('/')
    await run(page, 'help')
    const body = page.locator('.terminal .runner-body')
    for (const cmd of ['experience', 'skills', 'contact', 'resume', 'test']) await expect(body).toContainText(cmd)
  })

  test('skills and experience print real portfolio data', async ({ page }) => {
    await page.goto('/')
    await run(page, 'skills')
    await expect(page.locator('.terminal .runner-body')).toContainText('Playwright')
    await run(page, 'experience')
    await expect(page.locator('.terminal .runner-body')).toContainText('Fleetx Technologies')
  })

  test('contact prints a working email link', async ({ page }) => {
    await page.goto('/')
    await run(page, 'contact')
    await expect(page.locator(`.terminal a[href="mailto:${EMAIL}"]`)).toBeVisible()
  })

  test('unknown commands get a helpful message', async ({ page }) => {
    await page.goto('/')
    await run(page, 'rm -rf /')
    await expect(page.locator('.terminal .runner-body')).toContainText('command not found: rm')
  })

  test('arrow up recalls history and clear empties the terminal', async ({ page }) => {
    await page.goto('/')
    await run(page, 'whoami')
    const input = page.getByRole('textbox', { name: 'Terminal command' })
    await input.press('ArrowUp')
    await expect(input).toHaveValue('whoami')
    await input.fill('clear')
    await input.press('Enter')
    await expect(page.locator('.terminal .runner-body p')).toHaveCount(0)
  })

  test('tab autocompletes a command', async ({ page }) => {
    await page.goto('/')
    const input = page.getByRole('textbox', { name: 'Terminal command' })
    await input.fill('expe')
    await input.press('Tab')
    await expect(input).toHaveValue('experience ')
  })
})

test.describe('mobile', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })

  test('has no horizontal scrolling on a phone', async ({ page }) => {
    await page.goto('/')
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(1)
  })

  test('contact form fields stack on a phone', async ({ page }) => {
    await page.goto('/#contact')
    const name = await page.locator('input[name="name"]').boundingBox()
    const email = await page.locator('input[name="email"]').boundingBox()
    expect(email!.y).toBeGreaterThan(name!.y + name!.height - 1)
  })
})

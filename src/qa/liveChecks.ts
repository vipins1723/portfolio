// Real checks the hero "Run tests" button executes against the page the visitor is looking at.
// Each check returns a short detail string on success and throws with the reason on failure.

export type LiveCheck = { name: string; run: () => Promise<string> }

const sectionIds = ['experience', 'work', 'skills', 'about', 'contact']

async function reachable(url: string) {
  const res = await fetch(url, { method: 'HEAD', cache: 'no-store' })
  if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`)
  return res
}

export function buildLiveChecks(resumeUrl: string): LiveCheck[] {
  return [
    {
      name: 'page_has_title_and_description',
      run: async () => {
        if (!document.title.trim()) throw new Error('document.title is empty')
        if (!document.querySelector('meta[name="description"]')?.getAttribute('content'))
          throw new Error('meta description missing')
        return 'ok'
      },
    },
    {
      name: 'all_sections_render',
      run: async () => {
        const missing = sectionIds.filter((id) => !document.getElementById(id))
        if (missing.length) throw new Error(`missing: ${missing.join(', ')}`)
        return `${sectionIds.length} sections`
      },
    },
    {
      name: 'nav_links_resolve',
      run: async () => {
        const links = [...document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')]
        const broken = links.filter((a) => a.hash.length > 1 && !document.getElementById(a.hash.slice(1)))
        if (broken.length) throw new Error(`broken: ${broken.map((a) => a.hash).join(', ')}`)
        return `${links.length} links`
      },
    },
    {
      name: 'resume_pdf_available',
      run: async () => {
        const res = await reachable(resumeUrl)
        const type = res.headers.get('content-type') ?? ''
        if (!type.includes('pdf')) throw new Error(`content-type is "${type}"`)
        return 'HTTP 200 · pdf'
      },
    },
    {
      name: 'images_load_with_alt_text',
      run: async () => {
        const imgs = [...document.images]
        const noAlt = imgs.filter((img) => !img.alt.trim())
        if (noAlt.length) throw new Error(`${noAlt.length} image(s) without alt`)
        await Promise.all(
          imgs.map(async (img) => {
            if (img.complete && img.naturalWidth > 0) return
            if (img.complete) throw new Error(`failed to load ${img.src}`)
            await reachable(img.currentSrc || img.src) // lazy image not fetched yet
          }),
        )
        return `${imgs.length} images`
      },
    },
    {
      name: 'external_links_open_safely',
      run: async () => {
        const links = [...document.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]')]
        const unsafe = links.filter((a) => !/noreferrer|noopener/.test(a.rel))
        if (unsafe.length) throw new Error(`${unsafe.length} link(s) missing rel`)
        return `${links.length} links`
      },
    },
    {
      name: 'contact_form_validates_input',
      run: async () => {
        const form = document.querySelector<HTMLFormElement>('.contact-form')
        if (!form || form.tagName !== 'FORM') throw new Error('contact form not found')
        const email = form.querySelector<HTMLInputElement>('input[name="email"]')
        const required = ['name', 'email', 'message'].filter(
          (n) => !form.querySelector<HTMLInputElement>(`[name="${n}"]`)?.required,
        )
        if (required.length) throw new Error(`not required: ${required.join(', ')}`)
        if (email?.type !== 'email') throw new Error('email field is not type="email"')
        return '3 required fields'
      },
    },
    {
      name: 'single_h1_and_named_buttons',
      run: async () => {
        const h1 = document.querySelectorAll('h1').length
        if (h1 !== 1) throw new Error(`found ${h1} h1 elements`)
        const unnamed = [...document.querySelectorAll('button')].filter(
          (b) => !(b.textContent?.trim() || b.getAttribute('aria-label')),
        )
        if (unnamed.length) throw new Error(`${unnamed.length} button(s) without a name`)
        return 'accessible'
      },
    },
    {
      name: 'no_horizontal_overflow',
      run: async () => {
        const extra = document.documentElement.scrollWidth - window.innerWidth
        if (extra > 1) throw new Error(`page is ${extra}px wider than the screen`)
        return `${window.innerWidth}px wide`
      },
    },
    {
      name: 'page_loads_under_3s',
      run: async () => {
        const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
        const ms = Math.round(nav ? (nav.loadEventEnd || nav.domContentLoadedEventEnd) - nav.startTime : 0)
        if (ms > 3000) throw new Error(`loaded in ${ms} ms`)
        return ms ? `${ms} ms` : 'ok'
      },
    },
  ]
}

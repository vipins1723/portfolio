# Vipin Singh · Portfolio

**Live:** https://meet-vipinsingh.vercel.app

Personal portfolio of Vipin Singh, Senior SDE – QA. Covers test automation across web, mobile and APIs, and agentic AI-driven QA workflows.

Built with React, TypeScript and Vite. No backend.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
```

## Edit content

All text (experience, projects, skills, contact details) lives in [`src/data.ts`](src/data.ts). Layout is in `src/App.tsx`, styles in `src/index.css` and `src/App.css`.

## Tests

The site is covered by an end-to-end [Playwright](https://playwright.dev) suite in [`tests/`](tests/portfolio.spec.ts). It checks navigation, content, the resume link, the contact form, the theme toggle, accessibility basics, performance and mobile layout.

```bash
npx playwright install chromium   # first time only
npm test                          # builds the site and runs the suite
npm run test:report               # open the HTML report
```

GitHub Actions ([`.github/workflows/tests.yml`](.github/workflows/tests.yml)) runs the suite on every push to `main` and once a day. The badge under the hero terminal shows the latest result and links to the full HTML report of that run, which CI publishes to GitHub Pages and the site serves at [`/report`](https://meet-vipinsingh.vercel.app/report/) (see [`vercel.json`](vercel.json)). The terminal's **Run tests on this page** button runs a set of live checks in the visitor's browser.

## Build

```bash
npm run build    # outputs to dist/
npm run preview  # serve the production build
```

Deployed on Vercel: every push to `main` goes live automatically.

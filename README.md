# Playwright E2E Framework (TypeScript)

[![Playwright tests](https://github.com/KrzWit/playwright-e2e-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/KrzWit/playwright-e2e-framework/actions/workflows/playwright.yml)

**Latest test report: https://krzwit.github.io/playwright-e2e-framework/**

A UI + API test automation framework built with Playwright and strict TypeScript. It shows how I structure tests so they stay readable, fast and stable as a suite grows: page objects injected through fixtures, schema-validated API clients, generated test data, cross-browser runs and a sharded CI pipeline that publishes its report.

Applications under test (public demo apps made for practising test automation):

| Layer | App                                                                      | What is covered                                             |
| ----- | ------------------------------------------------------------------------ | ----------------------------------------------------------- |
| UI    | [SauceDemo](https://www.saucedemo.com)                                   | login, product list, sorting, cart, checkout, accessibility |
| API   | [Restful Booker](https://restful-booker.herokuapp.com/apidoc/index.html) | auth, CRUD on bookings, error codes, response contracts     |

## Highlights

- **Page Object Model + custom fixtures.** Tests ask for `loginPage` or `bookingApi` and never build objects themselves. One import: `import { test, expect } from '@fixtures'`.
- **Log in once.** A `setup` project signs in and saves `storageState`. Every UI test starts already authenticated, and tests of the login form opt out explicitly.
- **Contract checks on every API call.** Responses are parsed with [Zod](https://zod.dev) schemas, so a renamed or retyped field fails the test with a clear message.
- **Independent, parallel-safe tests.** Each test generates its own data with Faker and creates what it needs through the API. No order dependencies, `fullyParallel: true`.
- **Stable selectors.** `data-test` attributes via `testIdAttribute` and role-based locators. No CSS chains, no XPath, no fixed waits (blocked by lint).
- **Beyond happy paths.** Data-driven negative tests, network mocking (`page.route`) and accessibility scans with axe-core.
- **Cross-browser.** Chromium, Firefox and WebKit, plus `@smoke` tests on a mobile viewport.
- **CI that tells you something.** Lint, format and type checks gate the tests. Tests run in 4 shards with retries, and traces, screenshots and video are kept on failure. Blob reports are merged into one HTML report and published to GitHub Pages. A weekday schedule catches changes in the apps under test.
- **Validated config.** `.env` is parsed with Zod at startup, so a typo fails immediately and not as a flaky test.

## Project structure

```
├── src/
│   ├── api/                 # typed API clients + Zod schemas
│   ├── config/              # env validation, shared paths
│   ├── data/                # test users, data factories (Faker)
│   ├── fixtures/            # test.extend: pages, API clients, axe
│   └── pages/               # page objects (BasePage → Login, Inventory, Checkout)
├── tests/
│   ├── setup/               # auth.setup.ts → saves storageState
│   ├── ui/                  # login, inventory, checkout, accessibility
│   └── api/                 # booking CRUD and error handling
├── playwright.config.ts     # projects: setup, chromium, firefox, webkit, mobile, api
└── .github/workflows/       # lint → sharded tests → merged report → Pages
```

## Test strategy

| Level            | Where                            | Why                                                                                                   |
| ---------------- | -------------------------------- | ----------------------------------------------------------------------------------------------------- |
| API              | `tests/api`                      | Fast, stable checks of business rules and contracts. Most negative cases live here.                   |
| UI               | `tests/ui`                       | Critical user journeys and the behaviour of the UI itself (validation messages, sorting, cart state). |
| Smoke (`@smoke`) | tagged across both               | A small, fast subset for every browser and the mobile viewport.                                       |
| Accessibility    | `tests/ui/accessibility.spec.ts` | Critical WCAG violations fail the build. Everything else is attached to the report.                   |

Out of scope on purpose: visual regression (the demo app has no stable baseline) and load testing (it belongs in k6 or similar, not in E2E).

## Run locally

Requires Node.js 20+.

```bash
npm install
npx playwright install --with-deps
cp .env.example .env          # optional: defaults point at the public demo apps
```

```bash
npm test                      # everything
npm run test:api              # API only
npm run test:smoke            # @smoke on every project
npm run test:headed           # watch Chromium run
npm run test:debug            # Playwright Inspector
npm run report                # open the last HTML report
npx playwright test --ui      # interactive UI mode
```

Quality checks:

```bash
npm run lint && npm run format:check && npm run typecheck
```

## Publish the report on GitHub Pages

In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**. Every push to `main` then publishes the merged report.

## Roadmap

- [ ] Tests for my own projects: the [Open-Meteo dashboard](https://github.com/KrzWit/Open-Meteo-API) and [Flask Notes API](https://github.com/KrzWit/flask-notes-api)
- [ ] Visual regression with `toHaveScreenshot` against a self-hosted app
- [ ] Allure or a custom reporter with trend history
- [ ] Docker image with pinned browsers for fully reproducible runs

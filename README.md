# Playwright E2E & API Automation Framework (POM)

[![Playwright E2E & API CI](https://github.com/egurlamadhusudhan15/playwright-e2e-api-pom-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/egurlamadhusudhan15/playwright-e2e-api-pom-framework/actions/workflows/playwright.yml)

An end-to-end UI and REST API test automation framework built with **Playwright** and **JavaScript**, implementing the **Page Object Model (POM)** design pattern, custom Playwright fixtures, hybrid API + UI test data lifecycle management, and **GitHub Actions CI** execution strictly targeting **Chromium**.

## Key Engineering Highlights

* **Page Object Model (`pages/`):** Encapsulates UI locators and user interactions inside `BasePage`, `LoginPage`, `ProductsPage`, and `CartPage`, keeping test assertions clean and maintainable.
* **Hybrid API + UI Fixtures (`fixtures/testFixtures.js`):** Provisions isolated test accounts via `POST /api/createAccount` before E2E authentication tests and removes them via `DELETE /api/deleteAccount` during teardown.
* **REST API Suite (`tests/api/`):** Validates `GET`, `POST`, `PUT`, and `DELETE` endpoints along with negative HTTP status codes (`400`, `404`, `405`).
* **Chromium-Only Execution:** Configured in `playwright.config.js` to run exclusively on Desktop Chromium with automatic failure screenshots, video retention, and Trace Viewer archives on retry.
* **CI/CD Integration (`.github/workflows/playwright.yml`):** Executes both API and E2E suites automatically on every push and uploads the Playwright HTML report artifact.

## Project Structure

```text
playwright-e2e-api-pom-framework/
├── .github/workflows/
│   └── playwright.yml                 # GitHub Actions CI pipeline (Chromium)
├── fixtures/
│   └── testFixtures.js                # Custom POM & API user lifecycle fixtures
├── pages/
│   ├── BasePage.js                    # Shared header & navigation actions
│   ├── LoginPage.js                   # Login & signup page objects
│   ├── ProductsPage.js                # Catalog search & add-to-cart actions
│   └── CartPage.js                    # Cart verification & item removal
├── test-data/
│   └── products.json                  # Externalized UI test inputs
├── tests/
│   ├── api/
│   │   └── automationExerciseApi.spec.js  # REST API CRUD & negative tests
│   └── e2e/
│       ├── auth.spec.js               # Hybrid API-seeded login/logout specs
│       └── shopping.spec.js           # Product search & cart E2E specs
├── utils/
│   └── apiHelper.js                   # Reusable Playwright APIRequestContext wrapper
├── package.json
└── playwright.config.js               # Desktop Chromium & reporter configuration
```

## Setup & Execution

```bash
# 1. Clone the repository
git clone [https://github.com/egurlamadhusudhan15/playwright-e2e-api-pom-framework.git](https://github.com/egurlamadhusudhan15/playwright-e2e-api-pom-framework.git)
cd playwright-e2e-api-pom-framework

# 2. Install dependencies and Chromium binary
npm ci
npx playwright install chromium

# 3. Run test suites
npm test                 # Run all API and E2E suites
npm run test:api         # Run REST API tests only
npm run test:e2e         # Run Chromium E2E POM tests only
npm run test:headed      # Run E2E tests in headed Chromium mode
npm run report           # Open the interactive HTML report
```
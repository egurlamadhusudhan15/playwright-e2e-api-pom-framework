# Playwright E2E & API Automation Framework (POM)

[![Playwright E2E & API CI](https://github.com/egurlamadhusudhan15/playwright-e2e-api-pom-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/egurlamadhusudhan15/playwright-e2e-api-pom-framework/actions/workflows/playwright.yml)

An end-to-end UI and REST API test automation framework built with **Playwright** and **JavaScript**, implementing the **Page Object Model (POM)** design pattern, custom Playwright fixtures, hybrid API + UI test data lifecycle management, **Ajv JSON Schema contract validation**, **network interception (`page.route`)**, and **GitHub Actions CI** execution strictly targeting **Chromium**.

## Key Engineering Highlights

* **Page Object Model (`pages/`):** Encapsulates UI locators and user actions inside `BasePage`, `LoginPage`, `ProductsPage`, `CartPage`, and `CheckoutPage`.
* **Hybrid API + UI Fixtures (`fixtures/testFixtures.js`):** Provisions isolated test accounts via `POST /api/createAccount` before E2E tests, deletes them via `DELETE /api/deleteAccount` during teardown, and blocks third-party ad scripts via `page.route`.
* **REST API & Contract Validation Suite (`tests/api/` & `schemas/`):** Covers 13 API tests across `GET`, `POST`, `PUT`, and `DELETE` endpoints with **Ajv** JSON Schema checks, response-time SLA assertions, data-driven queries, and negative boundary checks (`400`, `404`, `405`).
* **Chromium-Only E2E & Network Mocking (`tests/e2e/`):** Covers 7 E2E tests including authentication, product search, cart operations, full checkout payment flow, request URL interception (`route.continue`), and `500` server error mocking (`route.fulfill`).
* **CI/CD Integration (`.github/workflows/playwright.yml`):** Runs all 20 automated tests on every push and archives the Playwright HTML report artifact.

## Project Structure

```text
playwright-e2e-api-pom-framework/
├── .github/workflows/
│   └── playwright.yml                     # GitHub Actions CI pipeline (Chromium)
├── fixtures/
│   └── testFixtures.js                    # Ad-blocking route fixture, POM & API user lifecycle
├── pages/
│   ├── BasePage.js                        # Shared header & navigation actions
│   ├── LoginPage.js                       # Login & signup page objects
│   ├── ProductsPage.js                    # Catalog search & add-to-cart actions
│   ├── CartPage.js                        # Cart verification & item removal
│   └── CheckoutPage.js                    # Delivery review, payment & order confirmation
├── schemas/
│   └── apiSchemas.js                      # Ajv JSON Schema contracts for API responses
├── test-data/
│   ├── apiSearchQueries.json              # Data-driven API search payloads
│   └── products.json                      # Externalized UI test inputs
├── tests/
│   ├── api/
│   │   ├── apiContractAndEdgeCases.spec.js # Schema, SLA, data-driven & boundary API tests
│   │   └── automationExerciseApi.spec.js  # REST API CRUD & negative status tests
│   └── e2e/
│       ├── auth.spec.js                   # Hybrid API-seeded login/logout specs
│       ├── checkoutAndMocking.spec.js     # Full checkout journey & page.route mocking
│       └── shopping.spec.js               # Product search & cart E2E specs
├── utils/
│   ├── apiHelper.js                       # Reusable Playwright APIRequestContext wrapper
│   └── schemaValidator.js                 # Ajv schema compiler and error formatter
├── package.json
└── playwright.config.js                   # Desktop Chromium & reporter configuration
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
npm test                 # Run all 20 API and Chromium E2E tests
npm run test:api         # Run 13 REST API tests only
npm run test:e2e         # Run 7 Chromium E2E POM tests only
npm run test:headed      # Run E2E tests in headed Chromium mode
npm run report           # Open the interactive HTML report
```
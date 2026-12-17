# TypeScript Playwright Repository

This repository contains Playwright end-to-end tests written in TypeScript.

## Prerequisites

- Node.js
- npm

## Setup

```bash
npm install
npx playwright install
```

## Run Tests

Run the complete test suite:

```bash
npm test
```

Run a specific test file:

```bash
npx playwright test tests/10_WebTables/22_WT_Filter.spec.ts
```

Run tests in a specific browser:

```bash
npx playwright test --project=chromium
```

## Test Structure

- `tests/01_Playwright_Basics` - Playwright basics
- `tests/02_Test_Annotations` - Test annotations and grouping
- `tests/03_Playwright_Codegen` - Tests generated with Playwright codegen
- `tests/04_BCP` - Browser compatibility and cart examples
- `tests/05_Locator_Commands` - Locator commands and trial workflows
- `tests/06_Playwright_Locators` - Locator examples
- `tests/07_Session_Storage` - Session storage scenarios
- `tests/08_Custom_Reporter` - Custom reporter examples
- `tests/09_MultiElement` - Multi-element filtering scenarios
- `tests/10_WebTables` - Web table examples, including row filtering

## Reports

The Playwright configuration generates HTML, Allure, and custom reporter output.

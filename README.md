# Swag Labs Login Automation

Playwright + TypeScript tests for Swag Labs login functionality.

**Repository:** [https://github.com/aytaceskerova/saucedemo-playwright-tests](https://github.com/aytaceskerova/saucedemo-playwright-tests)

## What's Tested

1. **Valid login** - Checks successful redirect to products page
2. **Invalid login** - Checks error message appears

## Quick Start

```bash
# Install dependencies
npm install

# Install browsers
npx playwright install

# Run tests
npm test
```

## Running Tests

```bash
npm test              # Headless mode (default)
npm run test:headed   # See the browser
npm run test:ui       # Interactive UI mode
npm run test:debug    # Debug mode
```

## Project Structure

```
.
├── page-objects/
│   ├── LoginPage.ts      # Login page interactions
│   └── ProductsPage.ts  # Products page interactions
├── tests/
│   └── login.spec.ts     # Test cases
├── playwright.config.ts  # Playwright settings
└── package.json
```

## Test Details

**Valid Login:**
- Credentials: `standard_user` / `secret_sauce`
- Verifies redirect to `/inventory.html`
- Checks products page loads

**Invalid Login:**
- Uses invalid credentials
- Verifies error message shows
- Checks user stays on login page

## Tech Stack

- Playwright for E2E testing
- TypeScript for type safety
- Page Object Model pattern

## Notes

- Base URL: `https://www.saucedemo.com`
- Uses `data-test` attributes for locators
- No hardcoded timeouts - uses Playwright's auto-waiting
- Runs on Chromium, Firefox, and WebKit

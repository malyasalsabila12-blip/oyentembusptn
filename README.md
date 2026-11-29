# Playwright Automation Framework - oyentembusptn.ai

This framework uses the **Page Object Model (POM)** pattern for automated testing.

## Prerequisites
- Node.js (v18+)
- NPM

## Installation
```bash
npm install
npx playwright install chromium
```

## Configuration & Authentication Setup
1. Copy `.env.example` to `.env` and fill in your Google test account credentials (`GOOGLE_EMAIL` and `GOOGLE_PASSWORD`):
   ```bash
   copy .env.example .env
   ```
2. `tests/auth.setup.ts` automatically logs in via Google OAuth (using system Chrome with `--disable-blink-features=AutomationControlled`) and caches the authenticated `HttpOnly` session state into `playwright/.auth/user.json` (gitignored). Subsequent test runs reuse the valid session state automatically.

## Running Tests
```bash
# Run only the 20 Authentication Test Cases
npm run test:auth

# Run all E2E tests (Setup + Auth 20 TCs + Dashboard 30 TCs + Tryout 35 TCs + Belajar 35 TCs)
npm run test:e2e

# Run only the Belajar Feature test cases
npx playwright test tests/e2e/belajar.spec.ts

# Run only the Tryout Feature test cases
npx playwright test tests/e2e/tryout.spec.ts

# Run by tag (e.g., smoke or security tests)
npx playwright test --grep @smoke
npx playwright test --grep @security

# Run with UI mode
npx playwright test --ui
```

## Allure Reporting
The framework is configured with **Allure Report**.
1. **Run tests and generate report:**
   ```bash
   npm run test:allure
   ```
2. **Manually generate/open:**
   ```bash
   npm run allure:generate
   npm run allure:open
   ```

## Folder Structure
- `pages/`: Page Object Model classes (`LoginPage.ts`, `RegisterPage.ts`, `DashboardPage.ts`, `AccountPage.ts`).
- `tests/auth.setup.ts`: Global Google OAuth setup generating `playwright/.auth/user.json`.
- `tests/e2e/auth.spec.ts`: 20 end-to-end authentication test cases (`TC-AUTH-01` – `TC-AUTH-20`) covering Guest UI, Cross-Navigation & `callbackUrl`, OAuth Popups & Loading States, Error Banners, Route Guards, Session API Security Contracts, Open-Redirect & `HttpOnly` Cookie Checks, Authenticated Session Lifecycle, Sign-Out, Mobile Responsiveness, and Keyboard Accessibility.
- `tests/e2e/dashboard.spec.ts`: 30 dashboard test cases covering authenticated missions, practice, tryouts, navigation, empty-data states, access guards, runtime errors, and mobile layout.
- `tests/e2e/tryout.spec.ts`: 35 tryout test cases covering event listings, filters, archives, schedules, FAQ, scoring information, guest access, and invalid event routes.
- `tests/e2e/belajar.spec.ts`: 35 Belajar test cases covering pattern drills, flashcards, video explanations, Tutor Oyen, study schedules, guest access, and validation states.
- `pages/BelajarPage.ts`: Page Object Model for the Belajar feature pages.
- `utils/env.ts`: Lightweight `.env` loader with zero external dependencies.
- `playwright.config.ts`: Global configuration for environments, `setup` project dependencies, and reporters.

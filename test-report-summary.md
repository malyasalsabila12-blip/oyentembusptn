# Test Execution Summary Report

**Execution Date:** 2026-12-01
**Total Tests Run:** 303
**Total Passed:** 232
**Total Failed:** 71
**Total Duration:** ~12.1 minutes

## High-Level Overview
The End-to-End (e2e) test suite was executed across multiple environments/devices including **Desktop Web** and **Realme 5 Pro** emulations.

- **Success Rate:** ~76.5% (232 out of 303 passed)
- **Failures:** 71 tests failed. Many of the failures appear to be `expect(locator).toBeVisible()` or `expect(locator).toHaveCount(expected)` timeouts, indicating that elements either didn't load in time or are missing from the DOM.

## Key Areas with Failures
From the test execution log, the failures were clustered in the following areas across both Desktop and Mobile views:
1. **Belajar Feature**
   - Flashcard dashboard (Review and mastery totals visibility)
   - Empty wrong-answer deck navigation
   - Flashcard decks and counts availability
   - Study schedule calendar day updates
   - Selecting a pattern to open its practice question

2. **Dashboard Feature**
   - Mission card title and guidance visibility
   - Current practice question rendering
   - Accuracy panel empty state explanations

3. **Mobile & Authentication Features (Realme 5 Pro & Desktop)**
   - Brute force protection (`MOB-AUTH-06: Max Retry Limit`)
   - Invalid password and unregistered email handling
   - Device rotation on video (`MOB-STU-04`)
   - Tryout flow navigation & offline answer submission (`MOB-TO-06`)
   - Background timer sync (`MOB-TO-05`)

4. **Android Automation Testing**
   - `tests\android.spec.ts:3:1` failed due to a timeout. This is likely due to the test attempting to connect to a physical device or emulator that wasn't fully initialized or available.

## Next Steps & Evidence
All test run evidence (including screenshots, video recordings of failures, and error contexts) has been aggregated into the Allure report format.

1. **Detailed Test Report:**
   The fully detailed evidence and interactive report have been built into the `allure-report` folder.
   
2. **How to View the Report:**
   Run the following command in your terminal to open the comprehensive test report locally:
   ```bash
   npm run allure:open
   ```
   *This will start a local server and open the report in your default web browser, showing step-by-step traces, videos, and screenshots for every failed test.*
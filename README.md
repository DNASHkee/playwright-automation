# Playwright Test Automation Portfolio

[![Playwright Tests](https://github.com/DNASHkee/playwright-automation/actions/workflows/playwright.yml/badge.svg?branch=master)](https://github.com/DNASHkee/playwright-automation/actions/workflows/playwright.yml)
![Playwright](https://img.shields.io/badge/Playwright-Automation-green)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6)
![POM](https://img.shields.io/badge/Design_Pattern-POM-orange)
![Browsers](https://img.shields.io/badge/Browsers-Chromium_%26_Firefox-purple)

A junior software test automation portfolio built through software testing training and independent practice. With a background in web development, I focus on functional and end-to-end testing, reusable test components and maintainable code.

## Technologies & skills

- Playwright, TypeScript, JavaScript, Node.js, npm
- Page Object Model (POM), OOP, inheritance, async/await and reusable helpers
- Functional, E2E, cross-browser, positive and negative testing
- Data-driven testing with JSON and Excel (SheetJS), environment variables, HTTP status checks and soft assertions
- Git, GitHub Actions (CI), GitHub Secrets, HTML reporting and debugging

## Featured tests

| Project                                                             | What it demonstrates                                                          |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| [Tricky Forms](tests/high-flyer/trickyForm.spec.ts)                 | Data-driven form automation using Excel, dynamic locators and soft assertions |
| [Login Application](tests/pom/login-app/tests/registration.spec.ts) | POM-based registration, login, account deletion and logout; JSON test data    |
| [Hotel Application](tests/hotel-app/hotel-tasks.spec.ts)            | Navigation, filtering, authentication and reusable helpers                    |
| [Broken Images](tests/the-internet/broken-images.spec.js)           | HTTP status validation, soft assertions and expected failures                 |
| [DuckDuckGo](tests/pom/duckduckgo/tests/duckduckgo.spec.ts)         | Search automation using a reusable page object                                |

The [POM directory](tests/pom/) contains page classes that separate locators and user actions from test scenarios. A shared [BasePage](tests/pom/BasePage.ts) provides common browser operations.

Additional scenarios cover cookies, dropdowns, checkboxes, dynamic loading, form validation, multi-step workflows and interactive demo applications. Browse the [tests directory](tests/) for the full suite.

## Getting started

Requirements: Node.js 22 (used in CI) and npm.

```bash
git clone https://github.com/DNASHkee/playwright-automation.git
cd playwright-automation
npm ci
npx playwright install chromium firefox
```

Copy `.env.example` to `.env` and provide valid HotelApp test credentials:

```dotenv
HOTEL_EMAIL=
HOTEL_PASSWORD=
```

Never commit `.env` or real credentials.

| Purpose          | Command                                         |
| ---------------- | ----------------------------------------------- |
| Run all tests    | `npx playwright test`                           |
| Chromium only    | `npx playwright test --project=chromium`        |
| Firefox only     | `npx playwright test --project=firefox`         |
| Interactive UI   | `npx playwright test --ui`                      |
| List test cases  | `npx playwright test --list --project=chromium` |
| TypeScript check | `npx tsc --noEmit`                              |
| HTML report      | `npx playwright show-report`                    |

## Continuous Integration

The [GitHub Actions workflow](.github/workflows/playwright.yml) runs on pushes and pull requests targeting `master` and can also be started manually.

It installs dependencies and browsers on Ubuntu, checks TypeScript, runs the Chromium and Firefox test suites, and uploads the HTML report as an artifact retained for 30 days. HotelApp credentials are supplied through GitHub Secrets. Xvfb provides a virtual display for headed execution.

The initial CI run completed successfully. Current workflow results and reports are available under [Actions](https://github.com/DNASHkee/playwright-automation/actions).

## Known limitations

- Tricky Forms occasionally swaps the Phone Number and Role in Company values in the results table. The test uses soft assertions to report these discrepancies while continuing to validate the remaining records.
- External demo sites may change or become unavailable.
- DuckDuckGo runs in headed mode because headless execution has previously redirected to a 418 error page.
- Broken Images TC003 uses `test.fail()` to demonstrate expected failures on intentionally broken resources while continuing checks with soft assertions.
- WebKit is excluded due to an observed local compatibility issue.
- The login workflow uses fixed test data; account deletion is not independently verified by attempting to log in again.
- HotelApp authentication requires valid credentials; secrets are not available to workflows triggered by fork pull requests.

## Additional QA knowledge

Manual testing, test design (EP, BVA, decision tables, state transitions), regression testing, defect reporting, Jira, Zephyr, SQL, Linux and REST API fundamentals.

---

[Magyar dokumentáció](README.hu.md)

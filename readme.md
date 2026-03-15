
# Playwright SDET Automation Assessment

## Overview
This project demonstrates a **UI automation framework** built using **Playwright with TypeScript**.  
The framework follows **Page Object Model (POM)** design principles to ensure scalability, maintainability, and reusability.

The automation suite validates key user journeys of the demo e‑commerce application:
https://www.saucedemo.com

---

## Tech Stack

- **Automation Tool:** Playwright
- **Language:** TypeScript
- **Design Pattern:** Page Object Model (POM)
- **Test Runner:** Playwright Test
- **Reporting:** Playwright HTML Reporter

---

## Project Structure

```
playwright-sdet-assessment
│
├── pages
│   ├── LoginPage.ts
│   └── ProductsPage.ts
│
├── tests
│   ├── login.spec.ts
│   └── cart.spec.ts
│
├── utils
│   ├── logger.ts
│   └── testData.ts
│
├── fixtures
│   └── testFixture.ts
│
├── playwright.config.ts
├── .env
├── README.md
└── test-design.md
```

---

## Test Coverage

### Login Module

| Scenario | Type |
|--------|------|
| Valid login | Positive |
| Invalid username  | Negative |
| Invalid password  | Negative |
| Empty credentials | Negative |

### Cart Module

| Scenario | Type |
|--------|------|
| Add product to cart | Functional |
| Cart badge validation | UI validation |
| Remove product from cart | Functional |

---

## Framework Features

- Page Object Model architecture
- Reusable utilities
- Environment configuration using `.env`
- Parallel test execution
- Retry mechanism for unstable tests
- Automatic screenshots on failure
- Video recording on failure
- HTML test reports

---

## Installation

Clone the repository:

```
git clone <your-repo-url>
```

Navigate to the project folder:

```
cd sdet--automation-assessment
```

Install dependencies:

```
npm install
```

Install Playwright browsers:

```
npx playwright install
```

---

## Running Tests

Run all tests:

```
npx playwright test
```

Run tests in headed mode:

```
npx playwright test --headed
```

Run tests using Playwright UI mode:

```
npx playwright test --ui
```

---

## Test Report

After test execution, view the HTML report:

```
npx playwright show-report
```

The report provides:
- Test execution summary
- Screenshots on failure
- Video recordings of failed tests

---

## Environment Configuration

Environment variables are stored in the `.env` file.

Example:

```
BASE_URL=https://www.saucedemo.com
USERNAME=standard_user
PASSWORD=secret_sauce
```

This allows the framework to easily switch between environments.

---

## Design Decisions

The framework uses **Page Object Model** to:

- Separate UI locators from test logic
- Improve maintainability
- Enable reusable page actions

Utilities such as logging and custom waits help improve debugging and test stability.

---

## Future Enhancements

Potential improvements include:

- CI/CD integration using GitHub Actions
- API test integration
- Cross-browser parallel execution
- Advanced reporting dashboards

---

## Author

Priyanka Mane  

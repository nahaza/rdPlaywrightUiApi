# FOP Help - E2E Tests

## Project Description

This project contains automated E2E tests for the FOP Help web application. Tests cover functionality for working with incomes, expenses, taxes, and reports.

Tests are organized with tags:
- `@ui` - UI tests for user interface interactions
- `@api` - API tests for backend functionality

## Technologies Used

- **Playwright** - E2E testing framework
- **TypeScript** - typed programming language
- **Node.js** - JavaScript runtime environment
- **ESLint** - static code analysis
- **Prettier** - code formatting
- **Faker** - test data generation

## Installation and Running Tests

### 1. Clone the repository

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the project root with the following variables:

```
USER_EMAIL=your_email@example.com
USER_PASSWORD=your_password
```

### 4. Run tests

Run all UI tests:

```bash
npm run test-ui
```

Run all API tests:

```bash
npm run test-api
```

Run all tests:

```bash
npx playwright test
```

Open Playwright Inspector UI:

```bash
npx playwright test --ui
```

View test report:

```bash
npx playwright show-report
```

## Storage State Management

The project uses Playwright's storage state feature to maintain authentication across test runs:

- **`.auth/user.json`** - Saved authentication state
- Setup script (`auth.setup.ts`) runs automatically before tests
- Authentication state is reused for all subsequent tests
- No manual setup is required

## GitHub Workflows

This project includes automated CI/CD workflows:

### Test Workflows

The `.github/workflows/tests.yml` file defines two parallel jobs:

1. **API Tests** - Runs all API tests with the `@api` tag
2. **UI Tests** - Runs all UI tests with the `@ui` tag

Both jobs:
- Trigger on push to `main` and `develop` branches
- Run on pull requests to `main` and `develop` branches
- Use Node.js 18
- Install Playwright browsers
- Use `USER*name*_EMAIL` and `USER*name*_PASSWORD` secrets for authentication
- Upload test results as artifacts

### Setting up GitHub Secrets

Before workflows run, add these secrets to your repository settings:

1. Go to Settings → Secrets and variables → Actions
2. Add the following secrets:
   - `USER*name*_EMAIL` - Your FOP Help account email
   - `USER*name*_PASSWORD` - Your FOP Help account password

**Local Environment Setup:**

For local testing, create a `.env` file in the project root:

```
USER*name*_EMAIL=your_email@example.com
USER*name*_PASSWORD=your_password
```

The credentials must match those used in GitHub Secrets for consistent test behavior.

## Project Structure

```
pw-test/
├── src/
│   ├── api/           # API methods
│   ├── fixtures/      # Playwright fixtures
│   ├── helpers/       # Helper functions
│   ├── models/        # Interfaces and types
│   ├── test-data/     # Test data
│   └── ui/            # Page Object Model
├── tests/             # Test files
├── playwright.config.ts
├── tsconfig.json
├── eslint.config.mjs
└── package.json
```

## Prerequisites

- Node.js 24.* installed
- Active account on https://new.fophelp.pro/
- Valid credentials in `.env` file


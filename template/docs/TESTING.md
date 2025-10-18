# Testing Guide

This project includes comprehensive testing setup with multiple testing strategies to ensure code quality and reliability.

## Testing Stack

- **Unit Tests**: Vitest + React Testing Library
- **Component Tests**: Storybook + Chromatic
- **E2E Tests**: Playwright
- **Accessibility Tests**: Playwright + axe-core
- **Visual Regression**: Storybook + Chromatic

## Running Tests

### Unit Tests

```bash
# Run all unit tests
npm run test

# Run tests in watch mode
npm run test -- --watch

# Run tests with coverage
npm run test:coverage

# Run tests with UI
npm run test:ui
```

### Component Documentation (Storybook)

```bash
# Start Storybook development server
npm run storybook

# Build Storybook for production
npm run build-storybook
```

### End-to-End Tests

```bash
# Run all E2E tests
npm run test:e2e

# Run E2E tests with UI
npm run test:e2e:ui

# Run E2E tests in headed mode
npm run test:e2e:headed

# Debug E2E tests
npm run test:e2e:debug
```

## Test Structure

```
tests/
├── e2e/                    # End-to-end tests
│   ├── setup.ts           # Test setup and utilities
│   ├── homepage.spec.ts   # Homepage tests
│   ├── components-demo.spec.ts  # Component demo tests
│   ├── error-pages.spec.ts     # Error page tests
│   └── accessibility.spec.ts   # Accessibility tests
├── unit/                   # Unit tests
│   └── Button.test.tsx    # Component unit tests
└── setup.ts               # Test configuration
```

## Writing Tests

### Unit Tests

Unit tests focus on testing individual components and functions in isolation.

```tsx
// tests/unit/Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '@/components/ui/Button';

describe('Button', () => {
  it('renders with correct text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('handles click events', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    fireEvent.click(screen.getByText('Click me'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

### E2E Tests

E2E tests verify the complete user journey across the application.

```tsx
// tests/e2e/homepage.spec.ts
import { test, expect } from '@playwright/test';

test('should load the homepage successfully', async ({ page }) => {
  await page.goto('/');
  
  await expect(page).toHaveTitle(/My Next.js App/);
  await expect(page.getByRole('heading', { name: /Welcome/i })).toBeVisible();
});
```

### Storybook Stories

Storybook stories document components and provide visual testing.

```tsx
// src/components/ui/Button.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'UI/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Button',
  },
};
```

## Test Configuration

### Vitest Configuration

```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/tests/setup.ts'],
    globals: true,
  },
});
```

### Playwright Configuration

```typescript
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
```

## Testing Best Practices

### 1. Test Structure

- **Arrange**: Set up test data and conditions
- **Act**: Perform the action being tested
- **Assert**: Verify the expected outcome

```tsx
test('should update counter when button is clicked', () => {
  // Arrange
  render(<Counter />);
  const button = screen.getByRole('button');
  
  // Act
  fireEvent.click(button);
  
  // Assert
  expect(screen.getByText('1')).toBeInTheDocument();
});
```

### 2. Test Naming

- Use descriptive test names that explain what is being tested
- Include the expected behavior in the test name
- Use consistent naming conventions

```tsx
// Good
test('should display error message when form validation fails')

// Bad
test('form test')
```

### 3. Test Data

- Use realistic test data
- Create reusable test fixtures
- Keep test data minimal and focused

```tsx
// Good
const mockUser = {
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
};

// Bad
const mockUser = {
  id: '1',
  name: 'Test User',
  email: 'test@test.com',
  // ... many unnecessary fields
};
```

### 4. Accessibility Testing

- Test keyboard navigation
- Verify ARIA attributes
- Check color contrast
- Test with screen readers

```tsx
test('should be accessible with keyboard navigation', async ({ page }) => {
  await page.goto('/');
  
  // Test tab navigation
  await page.keyboard.press('Tab');
  const focusedElement = page.locator(':focus');
  await expect(focusedElement).toBeVisible();
});
```

### 5. Performance Testing

- Test loading times
- Verify lazy loading
- Check bundle sizes
- Monitor memory usage

## CI/CD Integration

### GitHub Actions

```yaml
# .github/workflows/test.yml
name: Tests
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run test
      - run: npm run test:e2e
      - run: npm run build-storybook
```

### Test Reports

- **Unit Tests**: Coverage reports in `coverage/` directory
- **E2E Tests**: HTML reports in `test-results/` directory
- **Storybook**: Static build in `storybook-static/` directory

## Debugging Tests

### Unit Tests

```bash
# Run specific test file
npm run test Button.test.tsx

# Run tests in debug mode
npm run test -- --inspect-brk
```

### E2E Tests

```bash
# Run specific test file
npx playwright test homepage.spec.ts

# Debug specific test
npx playwright test --debug homepage.spec.ts

# Run tests in headed mode
npx playwright test --headed
```

### Storybook

```bash
# Start Storybook with debug info
npm run storybook -- --debug
```

## Common Issues

### 1. Async Operations

Always wait for async operations to complete:

```tsx
// Good
await waitFor(() => {
  expect(screen.getByText('Loading complete')).toBeInTheDocument();
});

// Bad
expect(screen.getByText('Loading complete')).toBeInTheDocument();
```

### 2. Element Selection

Use accessible selectors when possible:

```tsx
// Good
screen.getByRole('button', { name: /Submit/i })

// Bad
screen.getByTestId('submit-button')
```

### 3. Test Isolation

Ensure tests don't affect each other:

```tsx
// Good
beforeEach(() => {
  cleanup();
});

// Bad
// Tests depend on each other
```

## Resources

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Playwright Documentation](https://playwright.dev/)
- [Storybook Documentation](https://storybook.js.org/docs)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)

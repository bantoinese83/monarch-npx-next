import { test as base } from '@playwright/test';

// Extend the base test with custom fixtures
export const test = base.extend({
  // Custom page with common setup
  page: async ({ page }, use) => {
    // Set up common page configurations
    await page.setViewportSize({ width: 1280, height: 720 });
    
    // Add common event listeners
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        console.error(`Console error: ${msg.text()}`);
      }
    });
    
    page.on('pageerror', (error) => {
      console.error(`Page error: ${error.message}`);
    });
    
    await use(page);
  },
});

// Global setup for all tests
test.beforeAll(async () => {
  console.log('Starting E2E tests...');
});

// Global teardown for all tests
test.afterAll(async () => {
  console.log('E2E tests completed.');
});

// Common test utilities
export const testUtils = {
  // Wait for page to be fully loaded
  waitForPageLoad: async (page: any) => {
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('body');
  },
  
  // Take screenshot for debugging
  takeScreenshot: async (page: any, name: string) => {
    await page.screenshot({ path: `test-results/screenshots/${name}.png` });
  },
  
  // Check if element is visible and clickable
  isClickable: async (page: any, selector: string) => {
    const element = page.locator(selector);
    await expect(element).toBeVisible();
    await expect(element).toBeEnabled();
  },
  
  // Fill form with data
  fillForm: async (page: any, formData: Record<string, string>) => {
    for (const [field, value] of Object.entries(formData)) {
      const input = page.getByLabel(field);
      await input.fill(value);
    }
  },
  
  // Wait for toast notification
  waitForToast: async (page: any, message: string) => {
    await expect(page.getByText(message)).toBeVisible();
    // Wait for toast to disappear
    await page.waitForTimeout(3000);
  },
};

export { expect } from '@playwright/test';

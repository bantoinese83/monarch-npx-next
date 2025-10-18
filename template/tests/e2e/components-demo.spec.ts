import { test, expect } from '@playwright/test';

test.describe('Components Demo Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/components-demo');
  });

  test('should load the components demo page', async ({ page }) => {
    await expect(page).toHaveTitle(/Components Demo/);
    await expect(page.getByRole('heading', { name: /Components Demo/i })).toBeVisible();
  });

  test('should display all component sections', async ({ page }) => {
    // Check if all component sections are visible
    await expect(page.getByRole('heading', { name: /Buttons/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Toast Notifications/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Modals/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Loading States/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Empty States/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Data Table/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Search & Filters/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Forms/i })).toBeVisible();
  });

  test('should test button interactions', async ({ page }) => {
    // Test different button variants
    const primaryButton = page.getByRole('button', { name: /Primary/i });
    const outlineButton = page.getByRole('button', { name: /Outline/i });
    const secondaryButton = page.getByRole('button', { name: /Secondary/i });
    
    await expect(primaryButton).toBeVisible();
    await expect(outlineButton).toBeVisible();
    await expect(secondaryButton).toBeVisible();
    
    // Test button clicks
    await primaryButton.click();
    await outlineButton.click();
    await secondaryButton.click();
  });

  test('should test toast notifications', async ({ page }) => {
    // Test toast buttons
    const successToastButton = page.getByRole('button', { name: /Success Toast/i });
    const errorToastButton = page.getByRole('button', { name: /Error Toast/i });
    const warningToastButton = page.getByRole('button', { name: /Warning Toast/i });
    const infoToastButton = page.getByRole('button', { name: /Info Toast/i });
    
    await successToastButton.click();
    await expect(page.getByText(/Success!/i)).toBeVisible();
    
    await errorToastButton.click();
    await expect(page.getByText(/Error!/i)).toBeVisible();
    
    await warningToastButton.click();
    await expect(page.getByText(/Warning!/i)).toBeVisible();
    
    await infoToastButton.click();
    await expect(page.getByText(/Info/i)).toBeVisible();
  });

  test('should test modal interactions', async ({ page }) => {
    // Test opening modal
    const openModalButton = page.getByRole('button', { name: /Open Modal/i });
    await openModalButton.click();
    
    // Check if modal is visible
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.getByText(/Example Modal/i)).toBeVisible();
    
    // Test closing modal
    const closeButton = page.getByRole('button', { name: /Cancel/i });
    await closeButton.click();
    
    // Check if modal is closed
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('should test confirmation modal', async ({ page }) => {
    // Test confirmation modal
    const confirmationButton = page.getByRole('button', { name: /Confirmation Modal/i });
    await confirmationButton.click();
    
    // Check if confirmation modal is visible
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.getByText(/Are you sure/i)).toBeVisible();
    
    // Test cancel action
    const cancelButton = page.getByRole('button', { name: /Cancel/i });
    await cancelButton.click();
    
    // Check if modal is closed
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('should test alert modal', async ({ page }) => {
    // Test alert modal
    const alertButton = page.getByRole('button', { name: /Alert Modal/i });
    await alertButton.click();
    
    // Check if alert modal is visible
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.getByText(/Alert/i)).toBeVisible();
    
    // Test close action
    const closeButton = page.getByRole('button', { name: /Close/i });
    await closeButton.click();
    
    // Check if modal is closed
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('should test loading states toggle', async ({ page }) => {
    // Test skeleton toggle
    const skeletonButton = page.getByRole('button', { name: /Toggle Skeleton/i });
    await skeletonButton.click();
    
    // Check if skeleton components are visible
    await expect(page.getByTestId('skeleton-card')).toBeVisible();
    
    // Test loading toggle
    const loadingButton = page.getByRole('button', { name: /Toggle Loading/i });
    await loadingButton.click();
    
    // Check if loading states are visible
    await expect(page.getByTestId('loading-state')).toBeVisible();
  });

  test('should test empty states toggle', async ({ page }) => {
    // Test empty state toggle
    const emptyStateButton = page.getByRole('button', { name: /Toggle Empty State/i });
    await emptyStateButton.click();
    
    // Check if empty state components are visible
    await expect(page.getByText(/No data available/i)).toBeVisible();
    await expect(page.getByText(/No results found/i)).toBeVisible();
  });

  test('should test data table functionality', async ({ page }) => {
    // Check if data table is visible
    await expect(page.getByRole('table')).toBeVisible();
    
    // Check if table headers are present
    await expect(page.getByRole('columnheader', { name: /Name/i })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: /Email/i })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: /Role/i })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: /Status/i })).toBeVisible();
    
    // Check if table rows are present
    const tableRows = page.getByRole('row');
    await expect(tableRows).toHaveCount(4); // Header + 3 data rows
  });

  test('should test search and filter functionality', async ({ page }) => {
    // Test search input
    const searchInput = page.getByPlaceholder(/Search.../i);
    await searchInput.fill('John');
    
    // Test filter toggle
    const filterButton = page.getByRole('button', { name: /Filters/i });
    await filterButton.click();
    
    // Check if filter options are visible
    await expect(page.getByText(/Role/i)).toBeVisible();
    await expect(page.getByText(/Status/i)).toBeVisible();
  });

  test('should test form functionality', async ({ page }) => {
    // Test form inputs
    const nameInput = page.getByLabel(/Name/i);
    const emailInput = page.getByLabel(/Email/i);
    const messageTextarea = page.getByLabel(/Message/i);
    
    await nameInput.fill('John Doe');
    await emailInput.fill('john@example.com');
    await messageTextarea.fill('This is a test message');
    
    // Test form buttons
    const cancelButton = page.getByRole('button', { name: /Cancel/i });
    const submitButton = page.getByRole('button', { name: /Submit/i });
    
    await expect(cancelButton).toBeVisible();
    await expect(submitButton).toBeVisible();
  });

  test('should be accessible with keyboard navigation', async ({ page }) => {
    // Test tab navigation
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    
    // Test that focus is visible
    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeVisible();
  });

  test('should work on mobile devices', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Check if page is still accessible
    await expect(page.getByRole('heading', { name: /Components Demo/i })).toBeVisible();
    
    // Test mobile navigation
    const mobileMenuButton = page.getByRole('button', { name: /Menu/i });
    if (await mobileMenuButton.isVisible()) {
      await mobileMenuButton.click();
    }
  });
});

import { test, expect } from '@playwright/test';

test.describe('Error Pages', () => {
  test('should display 404 page for non-existent routes', async ({ page }) => {
    await page.goto('/non-existent-page');
    
    // Check if 404 page is displayed
    await expect(page.getByRole('heading', { name: /Page Not Found/i })).toBeVisible();
    await expect(page.getByText(/Sorry, we couldn't find the page/i)).toBeVisible();
    
    // Check if navigation buttons are present
    await expect(page.getByRole('link', { name: /Go Home/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Go Back/i })).toBeVisible();
  });

  test('should navigate back to home from 404 page', async ({ page }) => {
    await page.goto('/non-existent-page');
    
    // Click Go Home button
    await page.getByRole('link', { name: /Go Home/i }).click();
    
    // Check if redirected to home page
    await expect(page).toHaveURL('/');
    await expect(page.getByRole('heading', { name: /Welcome to Your Next.js App/i })).toBeVisible();
  });

  test('should go back in browser history from 404 page', async ({ page }) => {
    // First go to a valid page
    await page.goto('/about');
    await expect(page.getByRole('heading', { name: /About Us/i })).toBeVisible();
    
    // Then go to 404 page
    await page.goto('/non-existent-page');
    await expect(page.getByRole('heading', { name: /Page Not Found/i })).toBeVisible();
    
    // Click Go Back button
    await page.getByRole('button', { name: /Go Back/i }).click();
    
    // Check if we're back to the previous page
    await expect(page).toHaveURL('/about');
    await expect(page.getByRole('heading', { name: /About Us/i })).toBeVisible();
  });

  test('should have proper SEO meta tags on 404 page', async ({ page }) => {
    await page.goto('/non-existent-page');
    
    // Check meta description
    const metaDescription = page.locator('meta[name="description"]');
    await expect(metaDescription).toHaveAttribute('content', /Page Not Found/);
    
    // Check that robots meta tag indicates no indexing
    const robotsMeta = page.locator('meta[name="robots"]');
    await expect(robotsMeta).toHaveAttribute('content', /noindex/);
  });

  test('should be accessible on 404 page', async ({ page }) => {
    await page.goto('/non-existent-page');
    
    // Test keyboard navigation
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    
    // Check if focus is visible
    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeVisible();
    
    // Test that buttons are accessible
    const goHomeLink = page.getByRole('link', { name: /Go Home/i });
    const goBackButton = page.getByRole('button', { name: /Go Back/i });
    
    await expect(goHomeLink).toBeVisible();
    await expect(goBackButton).toBeVisible();
  });

  test('should work on mobile devices', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    await page.goto('/non-existent-page');
    
    // Check if 404 page is still accessible on mobile
    await expect(page.getByRole('heading', { name: /Page Not Found/i })).toBeVisible();
    await expect(page.getByText(/Sorry, we couldn't find the page/i)).toBeVisible();
    
    // Check if buttons are still clickable
    await expect(page.getByRole('link', { name: /Go Home/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Go Back/i })).toBeVisible();
  });
});

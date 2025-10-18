import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('should load the homepage successfully', async ({ page }) => {
    await page.goto('/');
    
    // Check if the page title is correct
    await expect(page).toHaveTitle(/My Next.js App/);
    
    // Check if the main heading is visible
    await expect(page.getByRole('heading', { name: /Welcome to Your Next.js App/i })).toBeVisible();
    
    // Check if the description is visible
    await expect(page.getByText(/A modern, full-stack application/i)).toBeVisible();
  });

  test('should have working navigation links', async ({ page }) => {
    await page.goto('/');
    
    // Test navigation links
    await expect(page.getByRole('link', { name: /Home/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /About/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Contact/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Dashboard/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Components/i })).toBeVisible();
    
    // Test navigation to About page
    await page.getByRole('link', { name: /About/i }).click();
    await expect(page).toHaveURL('/about');
    await expect(page.getByRole('heading', { name: /About Us/i })).toBeVisible();
  });

  test('should have working call-to-action buttons', async ({ page }) => {
    await page.goto('/');
    
    // Test Get Started button
    const getStartedButton = page.getByRole('button', { name: /Get Started/i });
    await expect(getStartedButton).toBeVisible();
    
    // Test Learn More button
    const learnMoreButton = page.getByRole('button', { name: /Learn More/i });
    await expect(learnMoreButton).toBeVisible();
  });

  test('should be responsive on mobile devices', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    // Check if the page is still accessible on mobile
    await expect(page.getByRole('heading', { name: /Welcome to Your Next.js App/i })).toBeVisible();
    
    // Check if navigation is accessible (might be in a mobile menu)
    await expect(page.getByRole('link', { name: /Home/i })).toBeVisible();
  });

  test('should have proper meta tags for SEO', async ({ page }) => {
    await page.goto('/');
    
    // Check meta description
    const metaDescription = page.locator('meta[name="description"]');
    await expect(metaDescription).toHaveAttribute('content', /A modern Next.js application/);
    
    // Check Open Graph tags
    const ogTitle = page.locator('meta[property="og:title"]');
    await expect(ogTitle).toHaveAttribute('content', /My Next.js App/);
    
    // Check Twitter Card tags
    const twitterCard = page.locator('meta[name="twitter:card"]');
    await expect(twitterCard).toHaveAttribute('content', 'summary_large_image');
  });
});

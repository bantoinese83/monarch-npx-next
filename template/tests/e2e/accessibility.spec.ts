import { test, expect } from '@playwright/test';

test.describe('Accessibility', () => {
  test('should have proper heading hierarchy', async ({ page }) => {
    await page.goto('/');
    
    // Check if h1 is present
    const h1 = page.locator('h1');
    await expect(h1).toBeVisible();
    
    // Check if there's only one h1
    const h1Count = await h1.count();
    expect(h1Count).toBe(1);
  });

  test('should have proper alt text for images', async ({ page }) => {
    await page.goto('/');
    
    // Check all images have alt text
    const images = page.locator('img');
    const imageCount = await images.count();
    
    for (let i = 0; i < imageCount; i++) {
      const img = images.nth(i);
      const altText = await img.getAttribute('alt');
      expect(altText).toBeTruthy();
    }
  });

  test('should have proper form labels', async ({ page }) => {
    await page.goto('/components-demo');
    
    // Check form inputs have labels
    const nameInput = page.getByLabel(/Name/i);
    const emailInput = page.getByLabel(/Email/i);
    const messageTextarea = page.getByLabel(/Message/i);
    
    await expect(nameInput).toBeVisible();
    await expect(emailInput).toBeVisible();
    await expect(messageTextarea).toBeVisible();
  });

  test('should have proper button labels', async ({ page }) => {
    await page.goto('/components-demo');
    
    // Check that buttons have accessible names
    const buttons = page.locator('button');
    const buttonCount = await buttons.count();
    
    for (let i = 0; i < buttonCount; i++) {
      const button = buttons.nth(i);
      const accessibleName = await button.getAttribute('aria-label') || 
                           await button.textContent() || 
                           await button.getAttribute('title');
      expect(accessibleName).toBeTruthy();
    }
  });

  test('should have proper link text', async ({ page }) => {
    await page.goto('/');
    
    // Check that links have descriptive text
    const links = page.locator('a');
    const linkCount = await links.count();
    
    for (let i = 0; i < linkCount; i++) {
      const link = links.nth(i);
      const linkText = await link.textContent();
      expect(linkText).toBeTruthy();
      expect(linkText?.trim()).not.toBe('');
    }
  });

  test('should be navigable with keyboard only', async ({ page }) => {
    await page.goto('/');
    
    // Test tab navigation through interactive elements
    const interactiveElements = [
      'link',
      'button',
      'input',
      'textarea',
      'select',
      '[tabindex]:not([tabindex="-1"])'
    ];
    
    const selector = interactiveElements.join(', ');
    const elements = page.locator(selector);
    const elementCount = await elements.count();
    
    // Tab through all interactive elements
    for (let i = 0; i < elementCount; i++) {
      await page.keyboard.press('Tab');
      
      // Check if focus is visible
      const focusedElement = page.locator(':focus');
      await expect(focusedElement).toBeVisible();
    }
  });

  test('should have proper ARIA attributes', async ({ page }) => {
    await page.goto('/components-demo');
    
    // Check for proper ARIA attributes on modals
    const openModalButton = page.getByRole('button', { name: /Open Modal/i });
    await openModalButton.click();
    
    const modal = page.getByRole('dialog');
    await expect(modal).toBeVisible();
    
    // Check if modal has proper ARIA attributes
    const modalAriaLabel = await modal.getAttribute('aria-labelledby') || 
                          await modal.getAttribute('aria-label');
    expect(modalAriaLabel).toBeTruthy();
  });

  test('should have proper color contrast', async ({ page }) => {
    await page.goto('/');
    
    // This is a basic test - in a real application, you'd use a tool like axe-core
    // to check color contrast ratios
    
    // Check if text is visible (basic contrast check)
    const headings = page.locator('h1, h2, h3, h4, h5, h6');
    const headingCount = await headings.count();
    
    for (let i = 0; i < headingCount; i++) {
      const heading = headings.nth(i);
      await expect(heading).toBeVisible();
    }
  });

  test('should have proper focus management', async ({ page }) => {
    await page.goto('/components-demo');
    
    // Test focus management in modals
    const openModalButton = page.getByRole('button', { name: /Open Modal/i });
    await openModalButton.click();
    
    const modal = page.getByRole('dialog');
    await expect(modal).toBeVisible();
    
    // Check if focus is trapped in modal
    await page.keyboard.press('Tab');
    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeVisible();
    
    // Close modal
    const closeButton = page.getByRole('button', { name: /Cancel/i });
    await closeButton.click();
    
    // Check if focus returns to trigger button
    await expect(openModalButton).toBeFocused();
  });

  test('should work with screen readers', async ({ page }) => {
    await page.goto('/');
    
    // Check for proper semantic HTML
    const main = page.locator('main');
    await expect(main).toBeVisible();
    
    const nav = page.locator('nav');
    await expect(nav).toBeVisible();
    
    // Check for proper heading structure
    const h1 = page.locator('h1');
    await expect(h1).toBeVisible();
  });

  test('should have proper skip links', async ({ page }) => {
    await page.goto('/');
    
    // Check if skip link is present
    const skipLink = page.getByRole('link', { name: /Skip to main content/i });
    await expect(skipLink).toBeVisible();
    
    // Test skip link functionality
    await skipLink.click();
    
    // Check if focus moved to main content
    const main = page.locator('main');
    await expect(main).toBeFocused();
  });
});

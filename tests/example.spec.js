import { test, expect } from '@playwright/test';

test.describe.serial('Playwright Website Tests', () => { // Run tests sequentially

  test('has title', async ({ page }) => {
    await page.goto('https://playwright.dev/', { waitUntil: 'load' }); // Ensure full load

    // Debugging: Ensure the page is still open
    console.log('Page title:', await page.title());

    await expect(page).toHaveTitle(/Playwright/);
  });

});

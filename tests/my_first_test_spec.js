 const {test,expect} = require('@playwright/test')
 test ('My first test',async ({page}) =>{
     
  await  page.goto("https://google.com ")
  await expect(page). toHaveTitle('Google')
 })
 import { test, expect } from '@playwright/test';

test('my first test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example Domain/);
});
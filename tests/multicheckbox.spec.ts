import { test, expect } from '@playwright/test';

test('Check multiple checkboxes using loop', async ({ page }) => {
  await page.goto('https://qa-practice.netlify.app/checkboxes');

  const checkboxes = page.locator('input.form-check-input');

  const count = await checkboxes.count();

  for (let i = 0; i < count; i++) 
    {
    await checkboxes.nth(i).check();
    await expect(checkboxes.nth(i)).toBeChecked();
  }

  for (let i = 0; i < count; i++) {
    await checkboxes.nth(i).uncheck();
    await expect(checkboxes.nth(i)).not.toBeChecked();
  }
})

import { test, expect } from '@playwright/test';

test('Handling Checkbox', async ({ page }) => {
  await page.goto('https://mail.rediff.com/cgi-bin/login.cgi');
const checkbox = page.getByLabel('Remember my email ID on this computer')

  const count = await checkbox.count();

  
    await checkbox.check();
await expect(checkbox).toBeChecked();

await checkbox.uncheck();
await expect(checkbox).not.toBeChecked();
  
})


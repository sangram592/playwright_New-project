import { test } from '@playwright/test';
test('validate get methods', async function ({ page }) {
  await page.goto('https://gmail.com');
await page.waitForTimeout(4000);
const Expected='https://'
const Actual=page.url()
 if (Actual.startsWith(Expected)) 
  {
    console.log(`URL is secured: ${Expected} ${Actual}`);
  } else {
    console.log(`URL is not secured: ${Expected} ${Actual}`);
  }
})
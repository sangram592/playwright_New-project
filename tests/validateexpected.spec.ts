import { test } from '@playwright/test';

test('validate get methods', async ({ page }) => {
  await page.goto('https://google.com');

  await page.waitForTimeout(4000);

  const Expected_title = 'Google';
  const Actual_title = await page.title();

  if (Actual_title .match (Expected_title)) 
    {
    console.log(`Title is matching ${Expected_title} ${Actual_title}`);
  } else {
    console.log(`Title is not matching ${Expected_title} ${Actual_title}`);
  }
});
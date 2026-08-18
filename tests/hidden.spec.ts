

import { test, expect } from "@playwright/test";

test("Handling hidden Elements", async ({ page }) => {
  await page.goto("https://qa-practice.netlify.app/show-hide-element");

  await expect(page.locator("#hiddenText")).toBeVisible();
     await page.waitForTimeout(3000)

  await page.locator("#showHideBtn").click();
     await page.waitForTimeout(3000)

  // Assert text is hidden
  await expect(page.locator("#hiddenText")).toBeHidden();
     await page.waitForTimeout(3000)

  await page.locator("#showHideBtn").click();
   await page.waitForTimeout(3000)
  await expect(page.locator("#hiddenText")).toBeVisible();
     await page.waitForTimeout(3000)
});


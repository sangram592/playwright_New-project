// import { test, expect } from '@playwright/test'
// test('Handling Popup / New Tab', async ({ page }) => {



//   // Open RedBus
//   await page.goto('https://www.redbus.in/');

//   // Wait for popup BEFORE clicking
//   const popupPromise = page.waitForEvent('popup');

//   // Click Help / link that opens new tab
//   await page.locator('a.navOption___a9315a').nth(1).click();

//   // Get popup / new tab
//   const helpPage = await popupPromise;

//   // Wait for popup to load
//   await helpPage.waitForLoadState();

//   // Display popup title
//   console.log('Help page title:', await helpPage.title());

//   // Go back to parent page
//   await page.bringToFront();
 

// })





import { test, expect } from '@playwright/test'; 
test('RedBus From To', async ({ page }) => { 
  
await page.goto('https://www.redbus.in/'); 
  await page.waitForTimeout(3000) 
  await page.locator('#srcinput').fill('Hyderabad'); 
  await page.waitForTimeout(3000)
  // Select To await page.getByLabel('To').click(); 
  await page.locator('#destinput').fill('Bangalore'); 
  await page.waitForTimeout(3000)
  // await page.getByText('button',  { exact: true }).click({ force: true })
  await page.locator('.primaryButton___a26a7d.searchButtonWrapper___48550e').click()
   })
  
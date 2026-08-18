import { test } from '@playwright/test';

test('Privacy Policy - New Window', async ({ page }) => {

  // Open Rediff Mail
  await page.goto('https://mail.rediff.com/cgi-bin/login.cgi');

  await page.waitForTimeout(3000);
      page.waitForEvent('popup')
//Click Privacy policy
  await page.getByText("Privacy Policy" ).click();
//  / Get the new window
  const Privacypolicy = await page.waitForEvent("popup");

  // Wait for the new page to load
  await page.waitForLoadState()
  console.log("Privacy Policy page title")
  await Privacypolicy.close()
await page.bringToFront()

});



// test("Privacy Policy - New Window", async ({ page }) => {

//   // Open Rediff Mail
//   await page.goto("https://mail.rediff.com/cgi-bin/login.cgi");
//   await page.waitForTimeout(3000)
// //  / /Wait for "popup" event to appear on the page -  page.waitForEvent("popup")
//   page.waitForEvent('popup')
// // Click Disclaimer
//   await page.getByText("Disclaimer").click();

//   // Get the new window
//   const disclaimerPage = await page.waitForEvent("popup");

//   // Wait for the new page to load
//   await page.waitForLoadState()

//   // Get title
//   console.log(
//     "Disclaimer page title:",
//     await disclaimerPage.title()
//   );

import test from "@playwright/test";
test('url place' ,async({page})=>{
    await page.goto('https://login.yahoo.com/account/create')
await page .waitForTimeout(3000)
   await page.locator('input[id^="reg-firstName"]').fill('sangram');
   await page.locator('input#reg-lastName').fill('nalawade')
   await page.locator('input.Y00e5f144').nth(2).fill('sangram_nalawade@yahoo.com')
   await page.locator('div.p-4.border-tertiary.rounded.border-thin.flex >span> input#reg-password').fill('sang@123456')
  await page .waitForTimeout(3000)
})

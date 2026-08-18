import test from "@playwright/test";
test('Using built Locators',async({page})=>{
await page.goto('https://www.flipkart.com')
await page.waitForTimeout(3000)
await page.getByRole('textbox').first().fill('nalawade90@gmail.com')
await page.getByRole('button', { name: 'Request OTP' }).click()
await page.waitForTimeout(3000)
  })
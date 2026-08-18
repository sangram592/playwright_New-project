import test from "@playwright/test";
test('locate url' ,async({page})=>{
await page.goto('https://user.mockplus.com/signup')
await page.waitForTimeout(3000)
await page.locator('input#signup-account').fill("test@123.com")
await page.locator("input[placeholder*='word']").nth(0).fill("Sang@1234567890")
await page.locator("input[placeholder*='word']").nth(1).fill("Sang@1234567890")
await page.locator("#email-register-button").click();
await page.waitForTimeout(3000)
})

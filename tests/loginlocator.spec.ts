import test from "@playwright/test";
test('login' ,async({page})=>{
await page.goto('https://login.yahoo.com/')
await page.waitForTimeout(4000)
await page.locator('input#username').fill('sangram1234')
await page.locator("input#persistent").click()
await page.locator("button[name$='in']").click();
await page.waitForTimeout(4000)
})
import test from "@playwright/test";
test ('basic css selector', async ({page})=>{
await page.goto ('https://qa-practice.netlify.app/register')
await page.waitForTimeout(3000)//hard coded time
await page.locator('input#firstName').fill('sangram')
await page.locator('input.form-control').nth(1).fill('test@123')
await page.locator('div.form-group>#phone').fill('12345678')
await page.locator("select[class='browser-default custom-select']").selectOption('India')
await page.locator("input[class^='form']").nth(3).fill("test@gmail.com")
await page.locator("input[placeholder*='word']").fill('test@34567')
await page.locator("input[class$='input']").click()
await page.locator("button.btn.btn-primary").click()
await page.waitForTimeout(3000)
})
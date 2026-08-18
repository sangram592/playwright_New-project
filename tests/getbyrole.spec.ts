import test from "@playwright/test";
test('theme wagon',async({page})=>{
await page.goto('https://themewagon.com/my-account/')
await page.waitForTimeout(3000)
await page.getByRole('textbox',{ name : 'First name' }).fill ('sangram')
await page.getByLabel('Last name ').fill('nalawade')
await page.getByLabel('Email ').fill('Test@1234.com')
await page.getByText('Password  ').fill('Test123456')
await page.getByRole('button',{ name: 'Register'}).click()
await page.waitForTimeout(3000)
})
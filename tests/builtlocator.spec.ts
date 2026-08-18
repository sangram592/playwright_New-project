import test from "@playwright/test";
test('Using built Locators',async({page})=>{
await page.goto('https://flights.qedgetech.com/')
await page.waitForTimeout(3000)
await page.getByRole('link', { name: 'Register' }).click()
await page.getByLabel('Name' ).fill('John');
await page.getByPlaceholder('Email').fill('Test@test123.com')
await page.getByRole('textbox',{ name: 'Contact Number '}).fill('1234567890')
await page.getByPlaceholder('Password').fill('nalawade123')
await page.getByRole('combobox').selectOption('Male');
await page.getByPlaceholder('Date of Birth in DD-MM-YYYY').fill('25-07-1995')
await page.getByLabel('By Clicking Register button you agree to the QEdge privacy policy', { exact: true }).click({ force: true })
await page.getByRole('button', { name: 'register' }).click() 
})
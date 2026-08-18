import test, { expect } from "@playwright/test";
test('assertion',async({page})=>{
await page.goto('https://qa-practice.netlify.app/auth_ecommerce')
await page.waitForTimeout(3000)
//Apply assert test is visible
await expect(page.getByRole('heading',{name :'Login - Shop'})).toBeVisible()
//enter email
await page.getByPlaceholder('Enter email - insert admin@admin.com').fill('admin@admin.com')
await expect.soft(page.getByPlaceholder('Enter email - insert admin@admin.com')).toHaveValue('admin@admin.com')
//capture value in email text
const emailvalue=await page.getByPlaceholder('Enter email - insert admin@admin.com').inputValue()
console.log(emailvalue)
//enter password
await page.getByLabel('Password').fill('admin123')
await expect.soft(page.getByLabel('Password')).toHaveValue('admin123')
const passwordvalue= await page.getByLabel('Password').inputValue()
console.log(passwordvalue)
await page.getByText('Submit', { exact: true }).click({ force: true })
await expect(page.getByRole('heading',{name :'SHOPPING CART'})).toBeVisible()
await page.waitForTimeout(3000)
})
import test from "@playwright/test";
test('Using built in Locators',async({page})=>{
await page.goto('https://qa-practice.razvanvancea.ro/')
await page.waitForTimeout(3000)
await page.getByText('Forms',{exact:true}).click({force:true})
await page.getByText('Register',{exact:true}).click({force:true})
await page.getByRole('textbox', { name: 'First Name' }).fill('sangram');
await page.getByPlaceholder('Enter last name').fill('Test@123')
await page.getByPlaceholder('Enter phone number').fill('1234567890')
await page.getByRole('combobox').selectOption('India')
await page.getByRole('textbox',{name:'Enter email'}).fill('test@gmail.com')
await page.getByRole('textbox',{name:'Password'}).fill('RTY3545')
await page.getByLabel('I agree with the terms and conditions',{exact:true}).click({force:true})
await page.getByRole('button',{name:'Register'}).click({force:true})
await page.waitForTimeout(5000)
})
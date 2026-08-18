import test, { expect } from "@playwright/test";
test('Multiple mouse hover',async({page})=>{
    await page.goto('https://www.myntra.com/')
await page.locator('#desktop-header-cnt').getByRole('link', { name: 'Men', exact: true }).hover();
await page.getByRole('link', { name: 'Sweatshirts', exact: true }).click();
await page.locator('#desktop-header-cnt').getByRole('link', { name: 'Kids' }).hover();
await page.getByRole('link', { name: 'Kurta Sets' }).click();
await page.locator('#desktop-header-cnt').getByRole('link', { name: 'Beauty' }).hover();
await page.getByRole('link', { name: 'Hair Oil' }).click();

})
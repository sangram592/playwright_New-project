import { test, expect } from '@playwright/test';
 test('Handling Alert',async({page})=>{ 
await page.goto('https://www.redbus.in')
await page.locator('div').filter({ hasText: /^From$/ }).nth(1).click();
await page.getByRole('button', { name: 'Hyderabad, ,' }).click();
await page.getByRole('button', { name: 'Chennai,' }).click();
await page.getByRole('button', { name: 'Search buses' }).click();
await page.getByLabel('Proceed').click();


})
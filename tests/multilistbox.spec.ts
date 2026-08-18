import test, { expect } from "@playwright/test";
test('Handling Multioption listbox',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(3000)
    //select options using values
     await page.locator('#colors').selectOption([
    { value: 'red' },
    { value: 'blue' },
    { value: 'green' }
  ]);

  await page.waitForTimeout(3000);

  // Select options using labels
  await page.getByLabel('colors').selectOption([
    { label: 'Red' },
    { label: 'Blue' }
  ]);

  await page.waitForTimeout(3000)

})
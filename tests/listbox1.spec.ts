import test from "@playwright/test";
test('Handling single listbox',async({page})=>{
    await page.goto('https://www.ebay.com/')
    await page.waitForTimeout(3000)
    //select optin in listbox using values
    await page.locator('#gh-cat').selectOption('Coins & Paper Money')
    await page.waitForTimeout(3000)
    //select option from listbox using label
    await page.locator('#gh-cat').selectOption({label:'Health & Beauty'})
    await page.waitForTimeout(3000)
      //select option from listbox using value
      await page.locator('#gh-cat').selectOption({value:'1281'})
      await page.waitForTimeout(3000)
      //select option from listbox using index
      await page.locator('#gh-cat').selectOption({index:2})
      await page.waitForTimeout(3000)
})
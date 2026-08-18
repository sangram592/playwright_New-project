import test, { expect } from "@playwright/test";
test('Using built Locators',async({page})=>{
await page.goto('https://www.Yahoo.com')
await page.waitForTimeout(3000)
//get all links in a webpage which are stored into html tag
const all_links = page.locator ('a')
//count all links
const count_links = await all_links.all()
console.log(`No of links are ${count_links.length}`)
//iterate all links
for(const element of count_links)
{
    
//capture each link text
const eachlinkname = await element.textContent()
console.log(eachlinkname);
}

})



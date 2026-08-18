import test from "@playwright/test";
test('Using built Locators',async({page})=>{
await page.goto('https://www.facebook.com')
await page.waitForTimeout(3000)
//get all links in a webpage which are stored into html tag
const all_links = page.locator ('a')
//count all links
const count_links = await all_links.count()
console.log(`No of links are ${count_links}`)
//iterate all links
for(let i=0;i<count_links;i++)
{
//capture each link text
const linkname = await all_links.nth(i).textContent()
console.log(`Link position ${i}: ${linkname}`)
}

})

import test from "@playwright/test";
test('capture link text and url',async({page})=>{
await page.goto('https://google.com')
await page.waitForTimeout(3000)
//capture gmail text
const gmailText = await page.getByRole('link', { name: 'Gmail' }).innerText()
console.log(gmailText)
//capture gamil uRL
const gmailUrl = await page.getByRole('link', { name: 'Gmail' }).getAttribute('href');
console.log(gmailUrl)
})
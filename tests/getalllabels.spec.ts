import test from "@playwright/test";
test ('get all labels', async ({page})=>{
await page.goto ('https://qa-practice.netlify.app/register')
await page.waitForTimeout(3000)
//get all albels from page
const all_Labels = await page.locator("form#registerForm>div label").allTextContents()
console.log(all_Labels)
})

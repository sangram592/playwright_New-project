//script to count no of radio button and print each radio name
import test, { Locator } from "@playwright/test";
test('Radio button ',async({page})=>{
    await page.goto('https://testkru.com/Elements/RadioButtons')
    await page.waitForTimeout(3000)
    const radiobuttons = page.locator("input[type='radio']")
    const count = await radiobuttons.count()
    console.log(count)
    const  allradio = await page.locator("div.mt-2.row.text-dark div.col-6 label").allInnerTexts()
    console.log(allradio)
})
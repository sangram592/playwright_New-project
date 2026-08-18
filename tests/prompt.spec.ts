import test, { expect } from "@playwright/test";
test('Handling prompt', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
    await page.waitForTimeout(3000)
    page.on('dialog',async(dialog)=>{
        const alerttype = dialog.type()
        console.log(alerttype)
        const alermess = dialog.message()
        console.log(alermess)
        await page.waitForTimeout(3000)
        dialog.accept('Akhilesh Hello')

    })
    await page.getByText('Click for JS Prompt').click()
    const locator = await (page.getByText('Akhilesh Hello'))
    const webtext = await page.locator('#result').innerText()
    console.log(webtext)
    await expect(page.locator('#result')).toHaveText(/You entered:/)
})
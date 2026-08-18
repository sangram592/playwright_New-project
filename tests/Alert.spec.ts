//Handling Alert
import test, { expect } from "@playwright/test";
      test('Handling Alert',async({page})=>{    //get dialog message
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
    await page.waitForTimeout(3000)
    page.on('dialog',async(dialog)=>{
        //get alert type
        const alertytpe = dialog.type()
    
        const alertmessage = dialog.message()
        console.log(alertytpe)
        console.log(alertmessage)
        await page.waitForTimeout(4000)
        dialog.accept()

    })
    await page.getByText('Click for JS Alert').click()
    await page.waitForTimeout(3000)
const webtext = await page.getByText('Click for JS Alert').textContent()
    console.log(webtext)
    await expect(page.getByText('Click for JS Alert')).toContainText

})


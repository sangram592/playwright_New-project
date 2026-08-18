//Handling confirm
import test, { expect } from "@playwright/test";
test('Handling confirm',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
    await page.waitForTimeout(3000)
    page.on('dialog',async(dialog)=>{
        //capture alert type
        const alerttype = dialog.type()
        console.log(alerttype)
        //capture error message
        const err_mess = dialog.message()
        console.log(err_mess)
        await page.waitForTimeout(3000)
        dialog.dismiss()

    })
//     await page.getByText('Click for JS Confirm').click()
//     const webtext = page.getByText('Click for JS Confirm').textContent()
//     console.log(webtext)
//    await expect(page.getByText('Click for JS Confirm')).toBeVisible();

 })



//Handling prompt


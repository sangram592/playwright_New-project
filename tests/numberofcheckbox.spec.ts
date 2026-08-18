//script to count no of checkboxes and print each check box name
import test, { Locator } from "@playwright/test";
test('Handling Checkbox',async({page})=>{
    await page.goto('file:///C:/Users/Randhir/Downloads/checkbox_1_lyst1785827341565.html')
    await page.waitForTimeout(3000)
    //store all checkboxes
    const checkboxes:Locator = await page.locator("input[type='checkbox']")
    //count no of checkboxes
    const check_count = await checkboxes.count()
    console.log(`No of checkboxes are ${check_count}`)
    for(let i=0;i<check_count;i++)
    {
        //check each check box status
        const eachcheckboxstatus:boolean = await checkboxes.nth(i).isChecked()
        //get each checkbox name
        const checkboxname = await checkboxes.nth(i).getAttribute('value')
        console.log(`${eachcheckboxstatus}:${checkboxname}`)
        if(eachcheckboxstatus)
        {
            await checkboxes.nth(i).uncheck()

        }
        else{
             await checkboxes.nth(i).check()
        }
        await page.waitForTimeout(3000)

    }


})
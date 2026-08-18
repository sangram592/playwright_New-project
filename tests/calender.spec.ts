
import test from "@playwright/test";
test('Handling calender',async({page})=>{
    const dob ='25/February/2020'
    const[date,month,year] = dob.split('/')
    await page.goto('https://jqueryui.com/datepicker/')
    await page.waitForTimeout(3000)
    const frame = page.frameLocator('.demo-frame')
    //click date picker to open calender
    await frame.locator('#datepicker').click()
    //store year into one varibale
    const calYear = frame.locator('.ui-datepicker-year')
    //store cal month
    const calMonth = frame.locator('.ui-datepicker-month')
    while((await calYear.textContent()!= year)||( await calMonth.textContent()!=month))
    {
        //click prev button
        await frame.getByTitle('Prev').click()

    }
    //click date in calender
    await frame.locator(`//a[text()=${date}]`).click()
    const selecteddate = await frame.locator('#datepicker').inputValue()
    console.log(selecteddate)


})

import test, { expect } from "@playwright/test";
test('Handling Calender1',async({page})=>{
    const dob ='20-May-2000'
    const[date,month,year] = dob.split('-')
    console.log(date)
    console.log(month)
    console.log(year)
    await page.goto('https://flights.qedgetech.com/register.html')
    await page.waitForTimeout(3000)
    //click on date pickect textbox
    await page.locator('#popupDatepicker').click()
    //select year from year listbox
    await page.locator('.ui-datepicker-year').selectOption({label:year})
    await page.waitForTimeout(3000)
    //select month from calender
    await page.locator('.ui-datepicker-month').selectOption({label:month})
    await page.waitForTimeout(3000)
    await page.locator(`//a[text()=${date}]`).click({force:true})
    const dateselected = await page.locator('#popupDatepicker').inputValue()
    console.log(dateselected)
    await expect(page.locator('#popupDatepicker')).toHaveValue('20-05-2000')
    await page.waitForTimeout(3000)



})
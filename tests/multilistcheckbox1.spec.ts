import { test, expect } from '@playwright/test';
test('Handling Multioption listbox',async({page})=>{
    await page.goto('file:///C:/playwright/MultiListboxHtmlpage_lyst1785395463763.html')
    await page.waitForTimeout(3000)
    //select options using values
    await page.locator("[name='multiSelection']").selectOption(['Yellow','purple'])
    await page.waitForTimeout(3000)
    //select options using value
    await page.locator("[name='multiSelection']").selectOption([{value:'black'},{value:'blue'}])
    await page.waitForTimeout(3000)
    //select options using label
    await page.locator("[name='multiSelection']").selectOption([{label:'silver'},{label:'brown'}])
    await page.waitForTimeout(3000)
    //select options using index
    await page.locator("[name='multiSelection']").selectOption([{index:2},{index:0},{index:5}])
    await page.waitForTimeout(3000)
})
import test from "@playwright/test";
test('Handling single listbox',async({page})=>{
    await page.goto('file:///C:/playwright/MultiListboxHtmlpage_lyst1785395463763.html')
 await page.getByRole('listbox').selectOption(['Yellow','purple']);
 await page.waitForTimeout(3000)
 await page.getByRole('listbox').selectOption([{value:'black'},{value:'blue'}]);
 await page.waitForTimeout(3000)
 await page.getByRole('listbox').selectOption([{label:'silver'},{label:'brown'}]);
 await page.waitForTimeout(3000)
 await page.getByRole('listbox').selectOption([{index:2},{index:0},{index:5}]);
 await page.waitForTimeout(3000)
 await page.getByRole('listbox').selectOption('black');
 await page.waitForTimeout(3000)
 await page.getByRole('listbox').selectOption('silver');
 await page.waitForTimeout(3000)
 await page.getByRole('listbox').selectOption('purple'); 
 await page.waitForTimeout(3000)  


})
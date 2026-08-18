import test from "@playwright/test";
test('validate get methods',async({page})=>{
 //launch url
 await page.goto ('https://tatacliq.com') 
 //suspend tool for 4 second
 await page.waitForTimeout (4000)
 //get title and length of title
 const page_title:string = await page.title()
 console.log(page_title ) 
  console.log(page_title.length ) 
  //get title and length of url
  const str_uRL:string = page.url()
 console.log(str_uRL) 
  console.log(str_uRL.length ) 

})

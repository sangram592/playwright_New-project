// import test, { expect } from "@playwright/test";
// import path from "path";

// test('Upload single file', async ({ page }) => {

//     // Store the file path
//     const filePath = path.join('C:/Users/Randhir/Desktop/Capture.PNG.docx')

//     // Open the application
//     await page.goto('https://qa-practice.netlify.app/file-upload');

//     // Wait for the page to load
//     await page.waitForTimeout(3000);

//     // Upload the file
//     await page.locator('#file_upload').setInputFiles(filePath)
//      await page.waitForTimeout(3000)
//     // Click Submit
//     await page.getByText('Submit', { exact: true }).click();

//     // Capture success message
//     const message = await page.locator('#file_upload_response').textContent();

//     console.log(message);

//     // Validate success message
//     await expect(page.locator('#file_upload_response')).toHaveText(/You have successfully uploaded/);

// })


import test, { expect } from "@playwright/test";
import path from "path";
test('Multiple Files Upload',async({page})=>{
    const filepath1 = ('C:/Users/Randhir/Desktop/Capture.PNG.docx')
    const filepath2 = ('C:/Users/Randhir/Desktop/Prompt.txt.docx')
    const filepath3 = ('C:/Users/Randhir/Desktop/batch.xlsx.docx')
    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php')
    await page.waitForTimeout(3000)
    await page.locator('#filesToUpload').setInputFiles([filepath1,filepath2,filepath3])
    await page.waitForTimeout(3000)
        const allfile = await page.locator('ul#fileList>li').allInnerTexts()
        await page.waitForTimeout(3000)
     console.log(allfile)
     
})





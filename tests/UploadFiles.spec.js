const {test, expect}= require ('@playwright/test')

test('Single File',async ({page})=> {

    await page.goto('https://the-internet.herokuapp.com/upload') // foundit website has no upload in landing page so i found this
    await page.waitForSelector('#file-submit');
    await page.locator('#file-submit').click();


// server error so didnt complete this code

})





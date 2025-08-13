const {test, expect}= require ('@playwright/test')
test('handle radiobutton', async ({page})=> {
await page.goto('https://testautomationpractice.blogspot.com/')
//Radio Button
await page.locator("//input[@value='option2']").check(); //male
await expect(await page.locator("//input[@value='option2']").isChecked()).toBeTruthy();
await expect(await page.locator("//input[@value='option1']").isChecked()).toBeFalsy(); //female radio button

await page.waitForTimeout(5000); //pausing code

})
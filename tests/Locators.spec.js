import {test,expect} from '@playwright/test'

test('Locators', async ({page})=> {
await page.goto('https://demoblaze.com/index.html')
// click on login through property
//await page.locator('id=login2').click()
//another approach
await page.click('id=login2')
//provide username CSS
await page.fill('#loginusername', 'pavanol')

//provide password CSS
await page.fill("input[id='loginpassword']",'test@123')
// click on login button
await page.click("//button[normalize-space()='Log in']")
//verify logout link presence
const logoutlink= await page.locator("//a[normalize-space()='Log out']")

await expect(logoutlink).toBeVisible();
await page.close()
}
)
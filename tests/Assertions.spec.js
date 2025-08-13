const {test, expect}= require ('@playwright/test')

test('AssertionsTest', async ({page})=>{
await page.goto('https://demo.nocommerce.com/register')
await expect(page).toHaveURL('https://demo.nocommerce.com/register')
await expect(page).toHaveURL('https://demo.nocommerce.com/register')
}
)


//check box
const newsletterCheckbox=await page.locator('#Newsletter')
await expect(newsletterCheckbox).toBeChecked()

// 7) expect(locator).to
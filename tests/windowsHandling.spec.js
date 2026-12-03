import {test} from '@playwright/test'

test('windows handling', async({page})=>{

    await page.goto('https://www.amazon.in/');
    await page.locator('[placeholder="Search Amazon.in"]').fill('iphone 16');
    await page.locator('#nav-search-submit-button').click()
    await page.waitForTimeout(2000);
    // await page.locator('//span[contains(text(), "iPhone 16 128 GB")]').first().click();
    await page.click('//span[contains(text(), "iPhone 16 128 GB")]');



})
// same context i.e same window means .tobe front using is good. because same context can have multipe tab, switching tabs requires totofront first.
// practice like particular page is opened or not using 
// loops context.page or page.context to make assertion. -> this will return all opend page reference.

// different context i.e different window working means directly page using is good.

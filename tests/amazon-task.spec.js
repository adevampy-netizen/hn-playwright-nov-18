import {expect, test} from '@playwright/test'

test('amazon iphone 18 pro', async({page})=>{
    await page.goto('https://www.amazon.in/');
    await page.locator('[id="twotabsearchtextbox"]').fill('iphone 18 pro');
    await page.locator('[id="nav-search-submit-button"]').click();
    const allRatings = page.locator('//span[contains(text(), "iPhone 18 Pro") and not(contains(text(), "Max"))]/ancestor::div[@data-cy="title-recipe"]/following-sibling::div[@data-cy="reviews-block"]//span[@class="a-size-small a-color-base"]')
    
    // await page.waitForLoadState()  or  ##imp
    await expect(allRatings.first()).toBeVisible();             //locator assertion
    const ratings= await allRatings.allInnerTexts();
    const ratingsNumber =  ratings.map((rating)=>Number(rating));
    console.log(ratingsNumber);                                 //printing  --> array of Numbers(ratings)
    const max_value1 = Math.max(...ratingsNumber);
    console.log(max_value1);                                    // printing --> Max rating

    const product_name_locator = `//span[contains(text(), "iPhone 18 Pro") and not(contains(text(), "Max"))]/ancestor::div[@data-cy="title-recipe"]/following-sibling::div[@data-cy="reviews-block"]//span[text()="${max_value1}"]/ancestor::div[contains(@class, "a-spacing-small")]//h2[contains(@aria-label,"iPhone 18 Pro (256 GB) - Black")]/span[text()]`;
    const addToCart_locator = `${product_name_locator}/ancestor::div[@class="puisg-col-inner"]//input[@aria-label="Add to cart"]`
    
    const product_name= page.locator(product_name_locator);
    console.log(await product_name.first().textContent());      // printing Max rating--> Product Name

    // const cartToCart = page.locator(`${product_name}/ancestor::div[@class="puisg-col-inner"]//span[text()="Add to cart"]`)
    const addToCart = page.locator(addToCart_locator);
    await addToCart.first().click()                             // clicking add to cart


    const product_card_highlight = `${addToCart_locator}/ancestor::div[@role="listitem"]`

    // await page.locator(product_card_highlight)
})


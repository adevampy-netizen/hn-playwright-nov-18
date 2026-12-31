
//variable, function = camelCase

//class = Pascal case



import { test, expect } from '@playwright/test';

// 1. Reusable Locators 
const productBase = '//li[@class="product-base"]';
const productPriceBase = `${productBase}//div[@class="product-price"]`;
let productBrandName

const locators = {
    productBase: productBase,
    allProductPrices: `${productPriceBase}//span[not(@class) and text()] | ${productPriceBase}//span[@class="product-discountedPrice"]`,
    getBrandByPrice: (price) =>
        `${productPriceBase}//span[((not(@class) and text()) or @class="product-discountedPrice") and normalize-space() = 'Rs. ${price}']/ancestor::div[@class="product-productMetaInfo"]/h3[@class="product-brand"]`
};


async function getMinProductPrice(page, priceXpath) {  //parameter
    // Wait for product cards to load before counting
    await page.locator(locators.productBase).first().waitFor({ state: 'visible' });

    const allPricesLocator = page.locator(priceXpath);  // 50 prd (dis + non dis)
    const productCount = await allPricesLocator.count(); // 50
    console.log('Count of products:', productCount);

    const rawPriceTexts = await allPricesLocator.allInnerTexts();  //rs

    
    const numericPrices = rawPriceTexts.map((priceText) =>
        Number(priceText.replace('Rs.', '').replace(/,/g, '').trim())  //  regex / /g global ah we are removing comma 
    );

    console.log('All prices:', numericPrices);

    const minPrice = Math.min(...numericPrices);   // 255
    const productBrandName = await getBrandNameForMinPrice(page, minPrice);
    console.log('Brand name:', productBrandName);
    console.log("Minimum Price: ",minPrice);
}

async function getBrandNameForMinPrice(page, minPrice) {
    const brandLocator = page.locator(locators.getBrandByPrice(minPrice));

    const brandName = await brandLocator.first().textContent();
    return brandName
}

// 4. Test Execution
test('All products with and without discount', async ({ page }) => {
    
    await page.goto('https://www.myntra.com/boy-tshirts');

    // Call Function 1 and get returned min price
    await getMinProductPrice(page, locators.allProductPrices);  //arguments

    // console.log('Min value:', minPrice);

    // Pass returned min price into Function 2 to get brand name
    // const productBrandName = await getBrandNameForMinPrice(page, minPrice);
    // console.log('Brand name:', productBrandName);


});

























// // 3. Function 2: Find brand name for that min price product
// /**
//  * @param {import('@playwright/test').Page} page
//  * @param {number} minPrice
//  * @returns {Promise<string>}
//  */
//     // Basic assertions to verify test passes cleanly
//     expect(minPrice).toBeGreaterThan(0);
//     expect(productBrandName).not.toBe('');
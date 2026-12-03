
import { test, expect } from '@playwright/test';

// 1. Reusable Locators (kept separate to avoid code duplication)
const productBase = '//li[@class="product-base"]';
const productPriceBase = `${productBase}//div[@class="product-price"]`;

const locators = {
    productBase: productBase,
    allProductPrices: `${productPriceBase}//span[not(@class) and text()] | ${productPriceBase}//span[@class="product-discountedPrice"]`,
    getBrandByPrice: (price) =>
        `${productPriceBase}//span[((not(@class) and text()) or @class="product-discountedPrice") and normalize-space() = 'Rs. ${price}']/ancestor::div[@class="product-productMetaInfo"]/h3[@class="product-brand"]`
};


async function getMinProductPrice(page, priceXpath) {
    // Wait for product cards to load before counting
    await page.locator(locators.productBase).first().waitFor({ state: 'visible' });

    const allPricesLocator = page.locator(priceXpath);
    const productCount = await allPricesLocator.count();
    console.log('Count of products:', productCount);

    const rawPriceTexts = await allPricesLocator.allInnerTexts();

    // Clean 'Rs. ' and commas (e.g. 'Rs. 1,299' -> 1299) so Number() never returns NaN
    const numericPrices = rawPriceTexts.map((priceText) =>
        Number(priceText.replace('Rs.', '').replace(/,/g, '').trim())
    );

    console.log('All prices:', numericPrices);

    const minPrice = Math.min(...numericPrices);
    return minPrice;
}

// 3. Function 2: Find brand name for that min price product
/**
 * @param {import('@playwright/test').Page} page
 * @param {number} minPrice
 * @returns {Promise<string>}
 */
async function getBrandNameForMinPrice(page, minPrice) {
    const brandLocator = page.locator(locators.getBrandByPrice(minPrice));

    // Use .first() so Playwright doesn't throw a strict mode error if 2+ items tie for lowest price
    const brandName = await brandLocator.first().textContent();
    return brandName ? brandName.trim() : '';
}

// 4. Test Execution
test('All products with and without discount', async ({ page }) => {
    await page.goto('https://www.myntra.com/boy-tshirts', { waitUntil: 'domcontentloaded' });

    // Call Function 1 and get returned min price
    const minPrice = await getMinProductPrice(page, locators.allProductPrices);
    console.log('Min value:', minPrice);

    // Pass returned min price into Function 2 to get brand name
    const productBrandName = await getBrandNameForMinPrice(page, minPrice);
    console.log('Brand name:', productBrandName);

    // Basic assertions to verify test passes cleanly
    expect(minPrice).toBeGreaterThan(0);
    expect(productBrandName).not.toBe('');
});

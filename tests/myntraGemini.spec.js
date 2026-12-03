import { test, expect } from '@playwright/test';

test('find lowest price and brand - beginner friendly', async ({ page }) => {
  // 1. Open the page
  await page.goto('https://www.myntra.com/boy-tshirts');

  // 2. Locate all product cards on the page
  const productCards = page.locator('li.product-base');
  await expect(productCards.first()).toBeVisible();

  const totalCards = await productCards.count();
  console.log('Total products found:', totalCards);

  // 3. Variables to track the cheapest item we find
  let lowestPrice = Infinity;
  let lowestBrand = '';

  // 4. Loop through each product card one by one
  for (let i = 0; i < totalCards; i++) {
    const card = productCards.nth(i);

    // Get brand name inside this specific card
    const brand = await card.locator('h3.product-brand').innerText();

    // Get discounted price if available, otherwise regular price inside this card
    const rawPrice = await card
      .locator('span.product-discountedPrice, span.product-price')
      .first()
      .innerText();

    // Clean the text: "Rs. 299" -> 299
    const numericPrice = Number(rawPrice.replace(/[^0-9.]/g, ''));

    // Check if this product is cheaper than our current lowest
    if (numericPrice > 0 && numericPrice < lowestPrice) {
      lowestPrice = numericPrice;
      lowestBrand = brand.trim();
    }
  }

  // 5. Print and verify the final result
  console.log('Lowest Price:', lowestPrice);
  console.log('Brand:', lowestBrand);

  expect(lowestPrice).toBeGreaterThan(0);
  expect(lowestBrand).not.toBe('');
});
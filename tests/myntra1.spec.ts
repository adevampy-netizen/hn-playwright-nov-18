import {test} from "@playwright/test"

test('min value myntra products', async({page})=>{
    await page.goto('https://www.myntra.com/boy-tshirts');

    // let price_count 
    // const productsPrice = page.locator('//span[@class="product-discountedPrice"]')
    // // console.log(await productsPrice.count())
    // price_count =await productsPrice.count()
    // console.log(price_count)

    // let stringPrice =await productsPrice.allInnerTexts();

    // const result = stringPrice.map((stringPrice) => Number(stringPrice.replace('Rs. ', '')));
    // console.log(result)
    // const min_value = Math.min(...result)
    // console.log('min value :', min_value)

    

    // // const min_value = 414;
    // // // console.log('min value :', min_value)


   
    // // const productName = page.locator('//span[@class="product-discountedPrice"]/ancestor::div/h3[@class="product-brand"]')

    // //const productName = page.locator('//span[@class="product-discountedPrice" and contains(.,'+ min_value +') ]/ancestor::div[@class = "product-productMetaInfo"]/h3[@class="product-brand"]')
    // // const productName = page.locator('//span[@class="product-discountedPrice" and normalize-space() = ' +  min_value +  ']/ancestor::div[@class = "product-productMetaInfo"]/h3[@class="product-brand"]')
    // const productName = page.locator(`//li[@class="product-base"]//span[@class="product-discountedPrice" and normalize-space() = 'Rs. ${min_value}']/ancestor::div[@class = "product-productMetaInfo"]/h3[@class="product-brand"]`)
    // const productName1= await productName.textContent();
    // console.log('min value--> product name ',productName1)

    // const nonDiscount = page.locator('//div[@class="product-price"]/span[not(@class) and text()]')
    // console.log(await nonDiscount.allTextContents())

    let productsPrice
    let result 
    const allproducts = page.locator('//div[@class="product-price"]/span[not(@class) and text()] | //div[@class="product-price"]//span[@class="product-discountedPrice"]')
    console.log('count of products', await allproducts.count())
    let stringPrice1 =await allproducts.allInnerTexts();

    const result1 = stringPrice1.map((stringPrice) => Number(stringPrice.replace('Rs. ', '')));
    console.log(result1)
    const min_value1 = Math.min(...result1)
    console.log('min value :', min_value1)

    
    const brandname = await page.locator(`//li[@class="product-base"]//div[@class="product-price"]//span[((not(@class) and text()) or @class="product-discountedPrice") and normalize-space() = 'Rs. ${min_value1}']/ancestor::div[@class="product-productMetaInfo"]/h3[@class="product-brand"]`).textContent()
    console.log(brandname)




    // console.log(await page.locator('//li[contains(@class, "product-base") and .//*[contains(@class, "product-price") and not(.//*[contains(@class, "product-discountedPrice")])]]//*[@class="product-price"]').allTextContents())


    /*

    Common Pitfalls to Watch Out For

    • Strings with currency symbols: If result contains strings like ["Rs. 1200", "Rs. 650"] (common when scraping prices), Math.min(...result) will return NaN (Not a Number). You must strip out non-numeric characters first.
    • Empty arrays: If result is empty ([]), Math.min(...[]) returns Infinity

    */
    


    // (await stringPrice).map((stringPrice))=>Number(stringPrice.)
    // let price
    // let price_numbers
    // let price_array = []

    // for (let i =0; i< price_count ; i++){
    //     price = await productsPrice.nth(i).textContent();
    //     price_numbers = price!.replace('Rs. ', '');
    //     console.log(price_numbers)
    //     price_array.push(parseInt(price_numbers))
    //     // price_array.push(price_numbers)       

    // }
    // console.log(price_array)
    // console.log('minimum price: ', Math.min(...price_array))

    // let price1
    // await productsPrice.allTextContents()



    


    
})




    // await page.locator('div[class="desktop-navLink"]').getByRole('link', {name: 'Kids'}).hover(); //
    // await page.waitForTimeout(2000);
    // await page.locator('//a[@href="/boy-tshirts"]').click();
    
    // const products = page.locator('//li[@class="product-base"]')
    
    // await products.first().waitFor({state: 'visible'}) 
    // let ProductsCount =await products.count()


test('with productName', async ({page})=>{

    
    
    await page.goto('https://www.myntra.com/boy-tshirts');
    const productsPrice = page.locator('//span[@class="product-discountedPrice"]')
    const productName = page.locator('//span[@class="product-discountedPrice"]/ancestor::div/h3[@class="product-brand"]')



    // const object1 ={

    // }
    // const productPrice1 = await productsPrice.allInnerTexts();
    // console.log(productPrice1)
    // console.log(productPrice1.length)    

    // const productName1 = await productName.allInnerTexts();
    // console.log(productName1.length)

    // for (let i = 0; i<= productName1.length; i++){
    //     object1[productName1[i]] = productPrice1[i]
    // }

    // console.log(object1)
})


test ('product with discount', async({page})=>{

    const productDiscount = page.locator('//span[@class="product-discountedPrice"]');


})

test ('product without discount', async({page})=>{
    const productNonDis = page.locator('//div[@class="product-price"]/span[not(@class) and text()]');
    

})

test ('All products with and without discount', async({page})=>{
    
    let productBase = '//li[@class="product-base"]'
    await page.goto('https://www.myntra.com/boy-tshirts');
    const allproducts = page.locator('//li[@class="product-base"]//div[@class="product-price"]//span[not(@class) and text()] | //div[@class="product-price"]//span[@class="product-discountedPrice"]');
    console.log('count of products', await allproducts.count());
    let stringPrice1 =await allproducts.allInnerTexts();

    const result1 = stringPrice1.map((stringPrice) => Number(stringPrice.replace('Rs. ', '')));
    console.log(result1);
    const min_value1 = Math.min(...result1);
    console.log('min value :', min_value1);
    const brandname = page.locator(`//li[@class="product-base"]//div[@class="product-price"]//span[((not(@class) and text()) or @class="product-discountedPrice") and normalize-space() = 'Rs. ${min_value1}']/ancestor::div[@class="product-productMetaInfo"]/h3[@class="product-brand"]`);
    const product_brandName = await brandname.textContent();
    console.log('xxx', product_brandName);
})

// test ('All products with and without discount1', async({page})=>{
    
//     let productBase = '//li[@class="product-base"]'
//     let productPrice = '//div[@class="product-price"]'
//     let discountedPrice = '//span[@class="product-discountedPrice"]'
//     let productBrand = '/h3[@class="product-brand"]'
    
//     function productMinPrice(){
//     await page.goto('https://www.myntra.com/boy-tshirts');
//     const allproducts = page.locator(`${productBase}${productPrice}//span[not(@class) and text()] | ${productPrice}${discountedPrice}`);
//     console.log('count of products', await allproducts.count());
//     let stringPrice1 =await allproducts.allInnerTexts();

//     const result1 = stringPrice1.map((stringPrice) => Number(stringPrice.replace('Rs. ', '')));
//     console.log(result1);
//     const min_value1 = Math.min(...result1);
//     console.log('min value :', min_value1);
//     }

    
    
//     const brandname = page.locator(`${productBase}${productPrice}//span[((not(@class) and text()) or @class="product-discountedPrice") and normalize-space() = 'Rs. ${min_value1}']/ancestor::div[@class="product-productMetaInfo"]${productBrand}`);
//     const product_brandName = await brandname.textContent();
//     console.log(product_brandName);
// })


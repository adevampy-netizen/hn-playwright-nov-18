import {test} from "@playwright/test"

test('myntra products', async({page})=>{
    await page.goto('https://www.myntra.com/boy-tshirts');
    // await page.locator('div[class="desktop-navLink"]').getByRole('link', {name: 'Kids'}).hover(); //
    // await page.waitForTimeout(2000);
    // await page.locator('//a[@href="/boy-tshirts"]').click();
    
    const products = page.locator('//li[@class="product-base"]')
    
    await products.first().waitFor({state: 'visible'}) 
    let ProductsCount =await products.count()
    


    
    // await page.locator('//div[text()=" KEEP IN TOUCH "]').hover()
    // await page.getByText('KEEP IN TOUCH').hover();


        
    // let count = 0
    // for (let p of await products.all()){
    //     count = count + 1

    // }
    // console.log('products count ', count())

    const productsPrice = page.locator('//span[@class="product-discountedPrice"]')
    let price
    let price_numbers
    let price_array = []

    for (let i =0; i<ProductsCount ; i++){
        price = await productsPrice.nth(i).textContent();
        price_numbers =price.replace('Rs. ', '');
        console.log(price_numbers)
        price_array.push(price_numbers)
        

    }
    console.log(price_array)





    // console.log(await products1.allInnerTexts())



    
    // console.log(await products1.textContent())  // trying to 
    /*
       Error: locator.textContent: Error: strict mode violation: locator('//span[@class="product-discountedPrice"]') resolved to 45 elements:
    */


    
    // for (let p of await products1.all()){
    //     console.log(await p.allTextContents()) 
    //     p[]=
    // }
        
    // for (let i =0; i<await products1.count(); i++){
    //     // console.log(await products1.nth(i).textContent())
    //     let price = await products1.nth(i).textContent()
    //     price.replace('', '')
      
    // }
        
}
) 


// specific 
// textcontent VS  innertext,


// group of elements
// alltextcontent allinnertext
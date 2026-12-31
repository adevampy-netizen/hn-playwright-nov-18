import {test} from '@playwright/test'
import { count } from 'node:console';


test('web tables', async({page})=>{
    await page.goto('https://demoqa.com/webtables');


    let rows = page.locator('//table//tbody/tr'); 
    
    // console.log(await rows.allInnerTexts())
    // console.log(await rows.allTextContents())
    const count = await rows.count();

    /* # allinner  remove whitespace and exculde hidden element
    [
  'Cierra\tVega\t39\tcierra@example.com\t10000\tInsurance\t',
  'Alden\tCantrell\t45\talden@example.com\t12000\tCompliance\t',
  'Kierra\tGentry\t29\tkierra@example.com\t2000\tLegal\t'
    ]

    [ # alltext raw test from dom
  'CierraVega39cierra@example.com10000Insurance',
  'AldenCantrell45alden@example.com12000Compliance',
  'KierraGentry29kierra@example.com2000Legal'
    ]   
  
    */

    // for (let r of rows){
        
    // }

    for (let i = 0 ; i< count; i++ ){
        // console.log(await rows.nth(i).textContent())
        const name = await rows.nth(i).locator('//td').nth(0).textContent();
        // console.log(name)
        if (name === 'Kierra' ){
            console.log(await rows.nth(i).textContent())
        }
        
    }

})


test('nested for loop', async({page})=>{
    await page.goto('https://demoqa.com/webtables');


    let rows = page.locator('//table//tbody/tr'); 
    const count = await rows.count();

for (let j = 0; j < count; j ++){
    let data = await rows.nth(j).locator('//td').count() ;   
    for (let i = 0; i < data ; i++){
        console.log(await rows.nth(j).locator('//td').nth(i).textContent())
    }
}

})


// How Playwright injects { page } under the hood using object destructuring
// create your own reusable custom fixtures with test.extend()   ###imp
// promise is object placeholder -> for async browser actions -> return pending, resolved(success) or rejected(fail) 
// page is a resuable fixture in playwright test method

test ('webtables test1 passed', async({page})=>{
    await page.goto('https://demoqa.com/webtables');
    // const rows = page.locator('//table//tbody//tr')
   const rows = await page.locator('//table//tbody//tr').all();

    // for (let r of rows){
    //     console.log(await r.allTextContents())
    // }

    for (let r of rows){
        let fName = await r.locator('//td').nth(0).textContent();
        if (fName === 'Kierra'){
            console.log(await r.allTextContents())

        }

    }

//     for (let i =0 ;i <3; i++ ){
//         console.log(await rows.nth(i).locator('//td').first().textContent())
//     }
//  worked
//  Cierra
// Alden
// Kierra

})







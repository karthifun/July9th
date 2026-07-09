


// // const { test, expect } = require('@playwright/test');

// // test('Find minimum priced product', async ({ page }) => {

// //     await page.goto('https://www.myntra.com/kids-tshirts');
// //     await waitForTimeOut (5000);
// //     await page.selectOption('//div[@class="horizontal-filters-sortContainer"]',{value:'6'});
// //     await waitForTimeOut (5000);
// // });

// const { test, expect } = require('@playwright/test');

// test('Find minimum priced product', async ({ page }) => {

//     await page.goto('https://www.myntra.com/kids-tshirts');

//     // Wait for products to load
//     await page.waitForSelector('.product-base');

//     const products = await page.locator('.product-base').all();

//     let minPrice = Number.MAX_VALUE;
//     let minProductName = '';

//     for (const product of products) {

//         const productName = await product.locator('.product-product').textContent();

//         const priceText = await product
//             .locator('.product-discountedPrice')
//             .textContent();

//         const price = parseInt(priceText.replace(/[^0-9]/g, ''));

//         if (price < minPrice) {
//             minPrice = price;
//             minProductName = productName;
//         }
//     }

//     console.log(`Lowest Price Product: ${minProductName}`);
//     console.log(`Lowest Price: Rs.${minPrice}`);


// });



//Find the maximum product in myntra page
import {test} from '@playwright/test';
test('to find the maximum products',async ({page}) =>{
    await page.goto ('https://www.myntra.com/boy-tshirts')
    const products = await page.locator('//li[@class="product-base"]');
    let total = await products.count();
    console.log("total products:", total);

});

//li[@class='product-base']/descendant::div[@class="product-price"]/descendant::span[@class='product-discountedPrice']
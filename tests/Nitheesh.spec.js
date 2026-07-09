

// function n() {
//     let a = 12;
//     console.log(a);
// }

// function m (a){
//     console.log(a);

// }

// n();

import{test,expect} from '@playwright/test';
// test.skip ('launching the URL',async ({page}) => {
//    await page.goto ('https://www.amazon.in'); 
// });

// test.only ('playwright page methods', async({page}) => {
//     await page.goto ('https://www.amazon.in');
//     await page.waitForTimeout (4000);
//     console.log (await page.title());
//     console.log(await page.url());
//     const pagetitle = await page.title()
//     const pageurl = await page.url()
//     console.log(`the title is ${pagetitle} 
//         the url is : ${pageurl}`);
//     await page.goto ('https://www.flipkart.com');
//     await page.goBack ();
//     await page.goForward ();
//     await page.reload ();
//     await page.screenshot({path:'file.png'});
//     await expect (page).toHaveTitle(/flipkart/);
//     await expect (.softpage).toHaveTitle(/flipkart/);
// });

// import {test} from '@playwright/test';
// test ('playwright common locators & inbuilt locator', async ({page}) => {
//     //await page.goto('https://www.amazon.in');
//     await page.goto('https://www.myntra.com/');
//     //await page.locator ('input#twotabsearchtextbox').fill('laptops');
//     //await page.locator('input.nav-input ').first().fill('laptops');
//     await page.waitForTimeout(5000);
// });

// File download
const [download] =await Promise.all([
    page.waitForEvent('download'),
    page.click('downloadBtn')
])

await download.saveAs('filepath');




//popup handling
test('popup handling', async ({page}) =>{
    //Alert -> we cannot inspect it
    // Simple Alert => 'OK'button   //dialog.accept()
    //confirm Alert => 'OK' and 'CANCEL' // dialog.dismiss()
    //prompt Alert => 'TEXTBOX'

    page.on('dialog', async dialog => {
    // page.once('dialog', async dialog => {
        console.log(dialog.type());
        console.log(dialog.message());
          await dialog.accept();

          if (dialog.type() ==="alert"){
            await dialog.accept();
          }
          if (dialog.type() ==='confirm'){
            await dialog.dismiss();
          }
    })
await page.goto('https://vinothqaacademy.com/alert-and-popup/');
await page.getByText('Alert Box', {exact:true}).click();
await page.waitForTimeout(4000);

test('frame handling', async ({page})) => {
    // iframe -> tagname
    
}
});
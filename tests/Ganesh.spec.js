// // import{test} from '@playwright/test';
// // // // test('open the myntra ',async({page})=>{
// // // //     await page.goto ('https://www.myntra.com/');
// // // //     await page.waitForTimeout(4000);
// // // // });

// const { isMainThread } = require("node:worker_threads")

// // // // test('open the meesho ',async({page})=>{
// // // //     await page.goto ('https://www.meesho.com/');
// // // //     await page.waitForTimeout(4000);

// // // // });

// // // //task

// // // test('open the amazon ',async({page})=>{
// // //     await page.goto ('https://www.amazon.com/');
// // //     await page.waitForTimeout(4000);
// // // });
// // // test('open the flipkart ',async({page})=>{
// // //     await page.goto ('https://www.flipkart.com/');
// // //     await page.waitForTimeout(4000);
    
// // // });
    
// // // test('open the meesho ',async({page})=>{
// // //     await page.goto ('https://www.meesho.com/');
// // //     await page.waitForTimeout(4000);
// // //     await page.goBack();
// // //     await page.waitForTimeout(4000);
   
// // // });

// // // test('open the All 3 website ',async({page})=>{
// // //     await page.goto ('https://www.amazon.com/');
// // //     await page.waitForTimeout(4000);
// // //     await page.goto ('https://www.flipkart.com/');
// // //     await page.waitForTimeout(4000);
// // //     await page.goto ('https://www.meesho.com/');
// // //     await page.waitForTimeout(4000);
// // //     await page.goBack();
// // //     const FlipkartTitle FlipkartTitle

// // // });




// // test('Navigation Example', async ({ page }) => {

// //     // Navigate to Amazon
// //     await page.goto('https://www.amazon.in');
// //     await page.waitForTimeout(5000);
    

// //     // Navigate to Flipkart
// //     await page.goto('https://www.flipkart.com');
// //     await page.waitForTimeout(5000);

// //     // Navigate to Meesho
// //     await page.goto('https://www.meesho.com');
// //     await page.waitForTimeout(5000);
    

// //     // Go back to Flipkart
    
// //     await page.goBack();
// //     await page.waitForTimeout(50000);

// //     // Print Flipkart title
    
// //     const flipkartTitle = await page.title();
// //     console.log("Flipkart Title:", flipkartTitle);

// //     // Go back to Amazon
// //     await page.goBack();

// //     // Print Amazon URL
   
// //     const amazonUrl = page.url();
// //     console.log("Amazon URL:", amazonUrl);
// //      await page.waitForTimeout(5000);
    

// //     // Go forward to Flipkart
// //     await page.goForward();

// //     // Verify current page
// //     await page.waitForTimeout(5000);
    

// // });

// import{test} from '@playwright/test';
// test('open the demoqa.com', async({page})=>{
//     await page.goto('https://demoqa.com/text-box');
//     await page.waitForTimeout(50000);
//     await page.locator('#userName').fill('karthick');
//     await page.waitForTimeout(50000);
//     await page.locator('#userEmail').fill('jkarthick555@gmail.com');
//     await page.waitForTimeout(50000);
//     await page.locator('#currentAddress').fill('madurai');
//     await page.waitForTimeout(50000);
//     await page.locator('#permanentAddress').fill('madurai');
//     await page.waitForTimeout(50000);
//     await page.locator('#submit').click();
//     await page.waitForTimeout(50000);
//     await page.screenshot({path:'./files.png'});
//     await page.waitForTimeout(50000);

// });
// test('open the demoqa.com', async({page})=>{
//     await page.goto('https://demoqa.com/text-box');
//     await page.waitForTimeout(50000);
//     await page.locator('//input[@placeholder="Full Name"]').fill('karthick';
//     await page.locator ('//input[@type="email"]').fill('karthick@gmail.com');
//     await page.locator ('//textarea[@placeholder="Current Address"]').fill('madurai');
//     await page.locator('//textarea[@id="permanentAddress"]').fill('madurai');
//     await page.locator('//button[text()="Submit"]').click();
//     await page.screenshot({path:'./files.png'});
//     });


// 3.Task
// open 2 context 
// 1st context 1st page = flipkart
//             2nd page = amazon
// 2nd context 1st page = meesho 

// import{test,chromium} from '@playwright/test';
// test('opening the browser',async() =>{
//     const browser = await chromium.launch();
//     const context = await browser.newContext();
//     const page1 = await context.newPage();
//     await page1.goto('https://www.amazon.in/');
//     await page1.waitForTimeout(3000);
//     const page2 = await context.newPage();
//     await page2.goto('https://www.flipkart.com/');
//     await page1.waitForTimeout(3000);
//     const context1 = await browser.newContext();
//     const page3 = await context1.newPage();
//     await page1.goto('https://www.postman.com/');
//     await page1.waitForTimeout(3000);
//     await page1.screenshot({path:'file.png'});
// });



// import {test} from '@playwright/test';
// test('screen record',async({browser})=> {
//     const context = await browser.newContext();
//     const context1 = await browser.newContext();
// ({
//     recordvideo:{dir:'./record videos'}
// })

// const page = await context.newPage();
// await page.goto ('https://www.amazon.in/');
// await page.locator('input#twotabsearchtextbox').fill('iphone17');
// await page.locator('//input[@type="submit"]').click();
// const page1= await context1.newPage();
// await page1.goto ('https://www.flipkart.com/');
// await page1.locator('//input[@title="Search for Products, Brands and More"]').first().fill("laptop");
// await page1.locator('//button[@type="submit"]').click();
// await page1.waitForTimeout(3000);
// });

//Dropdown 
// import {test} from '@playwright/test';
// test('Dropdown',async({page}) => {
//     await page.goto ('https://www.amazon.in/');
//     // await page.selectOption('//select[@title="Search in"]',{value:"search-alias=beauty"});
//     //await page.selectOption('//select[@title="Search in"]',"search-alias=electronics");
//     //await page.waitForTimeout(3000);
//     // await page.selectOption('//select[@title="Search in"]',{label:"Electronics"});
//     await page.selectOption('//select[@title="Search in"]', "Gift Cards");
//     await page.waitForTimeout(8000);
    
//     // await page.selectOption('//select[@title="Search in"]',{index:18});
// });

// //Example for dropdown
// import {test} from '@playwright/test';
// test('automationDropdown',async({page}) => {
//     await page.goto ('https://testautomationcentral.com/demo/dropdown.html');
//     await page.getByRole('button', {name:'Multi-select'}).click();
//     await page.selectOption('.form-multiselect',[{index:0},{index:2}]);
//     await page.waitForTimeout(2000);
    
// });

// //Example for dropdown Simple Dropdown and multiselect Dropdown
// import {test} from '@playwright/test';
// test('automationDropdown',async({page}) => {
//     await page.goto ('https://testautomationcentral.com/demo/dropdown.html');
//     // await page.getByRole('button', {name:'Multi-select'}).click();
//     // await page.selectOption('.form-multiselect',[{index:0},{index:2}]);
//     // await page.waitForTimeout(2000);
//     await page.getByRole('button', {name:'Simple Dropdown'}).click();
//     await page.waitForTimeout(5000);
//     await page.selectOption('(//select[@class="form-select block w-full mt-1"])[1]',{index:1});
//     await page.waitForTimeout(6000);
//     });

//popup handling 

// import {test} from '@playwright/test';
// test ('handling alerts',async ({page}) => {
//     await page.goto('https://demoqa.com/alerts');
//     await page.waitForTimeout(9000);
//     page.on('dialog',async(d) =>{
//         console.log(d.message());
//         console.log(d.type());
//          if (d.type() === 'confirm') {
//             await d.accept();      // Click OK
//         } 
//         else {
//             await d.dismiss();     // Click Cancel
//         }
//     })
//     //await page.locator('#alertButton').click();
//     await page.locator('#confirmButton').click();
// })
   

//prompt type  popup handling
// import {test} from '@playwright/test';
// test ('handling alerts',async ({page}) => {
//     await page.goto('https://demoqa.com/alerts');
//     await page.waitForTimeout(9000);
//     page.on('dialog',async(d) =>{
//         console.log(d.message());
//         console.log(d.type());
//          if (d.type() === 'alert') {
//             await d.accept();      
//         } 
//         else if (d.type() === 'confirm'){
//             d.accept();    
//         }
//         else{
//             d.accept('karthick');
//         }
//     });
//     //await page.locator('#alertButton').click();
//     //await page.locator('#confirmButton').click();
//     await page.locator('#promtButton').click();
//     await page.waitForTimeout(5000);
// });


//task for simple alert
// import {test} from '@playwright/test';
// test ('handling the alerts',async ({page}) => {
//     await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
//     await page.waitForTimeout(9000);
//     page.on('dialog',async(d) =>{
//         console.log(d.message());
//         console.log(d.type());
//         await d.accept();
//     });
//     await page.locator('//button[@onclick="jsAlert()"]').click();
//     await page.waitForTimeout(5000);
// });

//task for confirm alert
// import {test} from '@playwright/test';
// test ('handling the confirm alert',async ({page}) => {
//     await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
//     await page.waitForTimeout(9000);
//     page.on('dialog',async(d) =>{
//         console.log(d.message());
//         console.log(d.type());
//         if (d.type()==='confirm'){
//             await d.accept();
//         }
//             else {
//                 await d.dismiss();
//             }
//         });
        
//      await page.locator('//button[@onclick="jsConfirm()"]').click();
//     await page.waitForTimeout(5000);
// });


//task for prompt alert
// import {test} from '@playwright/test';
// test ('handling the prompt alert',async ({page}) => {
//     await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
//     await page.waitForTimeout(7000);
//     page.on('dialog',async(d) =>{
//         console.log(d.message());
//         console.log(d.type());
//         if (d.type()==='alert'){
//        await d.accept(); }
//        else if (d.type()==='confirm'){
//         await d.accept(); }
//         else {
//             await d.accept('karthick kumar');
//         }
//         });
//     await page.locator('//button[@onclick="jsPrompt()"]').click();
//     await page.waitForTimeout(5000);
// });
    

//DOM Page Alert
// import{test} from '@playwright/test';
// test('DOM Alert',async ({page}) =>{
//     await page.goto ('https://www.flipkart.com/');
//     try{
//         await page.waitForselector('.b3wTlE',{timeout:5000})
//         await page.getByRole ('button',{name:'✕'}).click();
//         console.log('popup came');
//     }
//     catch
//     {
//         console.log('popup not come');
//     }
// });


//frame
// import{test} from '@playwright/test';
// test.('frame',async ({page}) =>{
//     await page.goto('https://www.globalsqa.com/demo-site/frames-and-windows/#iFrame');
//     await page.waitForTimeout(4000);
//     const frame1=await page.frameLocator('//iframe[@name="globalSqa"]');
//     await frame1.locator('//img[@alt="JMeter Training"]').click();
//     await page.waitForTimeout(4000);
//     });



//Task : iframe1 ->click selenium
// import {test} from '@playwright/test';
// test('tutorial Iframe1',async ({page}) =>{
// await page.goto('https://www.tutorialspoint.com/selenium/practice/frames.php');
// const frame2=await page.frameLocator('(//iframe[@src="new-tab-sample.php"])[1]');
// await page.waitForTimeout(4000);
// await frame2.locator('(//a[@href="/selenium/index.htm"])').click();
// await page.waitForTimeout(4000);
// });




//Task : iframe2 ->click selenium
// import {test} from '@playwright/test';
// test('tutorial Iframe2',async ({page}) =>{
// await page.goto('https://www.tutorialspoint.com/selenium/practice/frames.php');
// const frame3=await page.frameLocator('(//iframe[@src="new-tab-sample.php"])[2]');
// await page.waitForTimeout(4000);
// await frame3.locator('//a[@href="/selenium/index.htm"]').click();
// await page.waitForTimeout(4000);
// });



//Task : iframe =>click Manual Test Training Then click Mobile Application 
// import {test} from '@playwright/test';
// test('frame manual and mobile',async ({page}) =>{
//     await page.goto ('https://www.globalsqa.com/demo-site/frames-and-windows/#iFrame');
//     const frame4=await page.frameLocator('//iframe[@name="globalSqa"]');
//     await frame4.locator('//img[@alt="Manual Online Testing Training"]').click();
//     await page.waitForTimeout(4000);
//     await frame4.locator ('//img[@alt="Mobile Application Testing Training"]').click();
//     await page.waitForTimeout(4000);
// });

//Ganesh Teached : Frame3->Inside Frame2 and fill the firstname 
// import {test} from '@playwright/test';
// test('nested frames',async ({page}) =>{
//     await page.goto('https://www.hyrtutorials.com/p/frames-practice.html');
//     const frame5 = await page.frameLocator('#frm3');
//     const frame6=await frame5.frameLocator('#frm2');
//     await page.waitForTimeout(3000);
//     await frame6.locator('#firstName').fill('karthick');
//     await page.waitForTimeout(4000);
// });


//task : Frame2 -> Enter all the details
// import {test} from '@playwright/test';
// test('Frame2 Enter all',async ({page}) =>{
//     await page.goto('https://www.hyrtutorials.com/p/frames-practice.html');
//     await page.waitForTimeout(4000);
//     const frame7=await page.frameLocator('[id="frm2"]');
//     await frame7.locator('[placeholder="Enter First Name"]').fill('karthi');
//     await page.waitForTimeout(4000);
//     await frame7.locator('[id="malerb"]').check();
//     await frame7.locator('[id="englishchbx"]').check();
//      await page.waitForTimeout(4000);
//     await frame7.locator('[id="hindichbx"]').check();
//     await page.waitForTimeout(4000);
// });
//Task : Go to Frame3 Then goto Inside frame1 and select single and multi Dropdown
    // import {test} from '@playwright/test';
    // test('Frame2 Enter all',async ({page}) =>{
    //     await page.goto('https://www.hyrtutorials.com/p/frames-practice.html');
    //     const frame9=await page.frameLocator('#frm3');
    //     const frame9_1=await frame9.frameLocator('#frm1');
    //     await frame9_1.locator('//select[@id="course"]',{index:0});
    //     await frame9_1.locator('//select[@id="ide"]',[{index:0},{index:1}]);
    //     await page.waitForTimeout(3000);
    // });


    import {test} from '@playwright/test';
test('Frame2 Enter all',async ({page}) =>{
    await page.goto('https://www.hyrtutorials.com/p/frames-practice.html');
    await page.waitForTimeout(4000);
});

    


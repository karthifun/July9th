# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Ganesh.spec.js >> Frame2 Enter all
- Location: tests\Ganesh.spec.js:386:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://www.hyrtutorials.com/p/frames-practice.html", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e4]:
    - generic [ref=e5]:
      - generic:
        - generic:
          - list:
            - listitem [ref=e6]:
              - link "" [ref=e7] [cursor=pointer]:
                - /url: https://www.facebook.com/HYRTutorials/
            - listitem [ref=e8]:
              - link "" [ref=e9] [cursor=pointer]:
                - /url: https://twitter.com/hyrtutorials
            - listitem [ref=e10]:
              - link "" [ref=e11] [cursor=pointer]:
                - /url: https://github.com/YadaGiriReddy/
            - listitem [ref=e12]:
              - link "" [ref=e13] [cursor=pointer]:
                - /url: https://www.instagram.com/hyrtutorials/
            - listitem [ref=e14]:
              - link "" [ref=e15] [cursor=pointer]:
                - /url: https://www.linkedin.com/company/hyrtutorials/
            - listitem [ref=e16]:
              - link "" [ref=e17] [cursor=pointer]:
                - /url: https://www.youtube.com/hyrtutorials
    - list [ref=e23]:
      - listitem [ref=e24]: Jul 9, 2026
      - listitem [ref=e25]:
        - link "Home" [ref=e26] [cursor=pointer]:
          - /url: https://www.hyrtutorials.com
      - listitem [ref=e27]:
        - link "Contact" [ref=e28] [cursor=pointer]:
          - /url: https://www.hyrtutorials.com/p/contactus.html
  - generic [ref=e30]:
    - link "H Y R Tutorials" [ref=e35] [cursor=pointer]:
      - /url: https://www.hyrtutorials.com/
      - img "H Y R Tutorials" [ref=e36]
    - insertion [ref=e41]:
      - iframe [ref=e43]:
        
  - listitem [ref=e46]:
    - link "Home" [ref=e47] [cursor=pointer]:
      - /url: https://www.hyrtutorials.com/
      - text: Home
  - generic [ref=e49]:
    - generic [ref=e55]:
      - heading "Frames Practice" [level=1] [ref=e58]
      - article [ref=e59]:
        - generic [ref=e60]:
          - generic [ref=e61]: "This page is used for practicing iframes in web automation. We have three types of frames in web applications, those are:"
          - list [ref=e63]:
            - listitem [ref=e64]:
              - text: frame - The
              - generic [ref=e65]: <frame>
              - text: tag was used in HTML 4 to define one particular window (frame) within a
              - generic [ref=e66]: <frameset>
              - text: .
            - listitem [ref=e67]:
              - text: frameset - The
              - generic [ref=e68]: <frameset>
              - text: tag was used in HTML 4 to define a frameset.
            - listitem [ref=e69]:
              - text: iframe - The
              - generic [ref=e70]: <iframe>
              - text: tag specifies an inline frame. An inline frame is used to embed another document within the current HTML document.
          - generic [ref=e71]: Out of these, frame and frameset were no longer being supported in HTML 5. Below we have three frames to practice.
          - generic [ref=e72]:
            - generic [ref=e73]:
              - paragraph [ref=e74]
              - paragraph [ref=e75]: This textbox is used for entering the text after switching back from frames.
              - textbox [ref=e76]
            - generic [ref=e77]:
              - heading "Frame1:" [level=3] [ref=e78]
              - iframe [ref=e79]: <p>Your browser does not support iframes.</p>:
                - generic [ref=f1e2]:
                  - generic [ref=f1e5]:
                    - generic:
                      - generic:
                        - list:
                          - listitem [ref=f1e6]:
                            - link "" [ref=f1e7] [cursor=pointer]:
                              - /url: https://www.facebook.com/HYRTutorials/
                          - listitem [ref=f1e8]:
                            - link "" [ref=f1e9] [cursor=pointer]:
                              - /url: https://twitter.com/hyrtutorials
                          - listitem [ref=f1e10]:
                            - link "" [ref=f1e11] [cursor=pointer]:
                              - /url: https://github.com/YadaGiriReddy/
                          - listitem [ref=f1e12]:
                            - link "" [ref=f1e13] [cursor=pointer]:
                              - /url: https://www.instagram.com/hyrtutorials/
                          - listitem [ref=f1e14]:
                            - link "" [ref=f1e15] [cursor=pointer]:
                              - /url: https://www.linkedin.com/company/hyrtutorials/
                          - listitem [ref=f1e16]:
                            - link "" [ref=f1e17] [cursor=pointer]:
                              - /url: https://www.youtube.com/hyrtutorials
                  - generic [ref=f1e19]:
                    - link "H Y R Tutorials" [ref=f1e24] [cursor=pointer]:
                      - /url: https://www.hyrtutorials.com/
                      - img "H Y R Tutorials" [ref=f1e25]
                    - insertion [ref=f1e30]:
                      - iframe [ref=f1e32]:
                        
                  - listitem [ref=f1e35]:
                    - link "Home" [ref=f1e36] [cursor=pointer]:
                      - /url: https://www.hyrtutorials.com/
                      - text: Home
                  - generic [ref=f1e37]:
                    - generic [ref=f1e43]:
                      - heading "HTML Dropdowns" [level=1] [ref=f1e46]
                      - article [ref=f1e47]:
                        - generic [ref=f1e49]:
                          - separator [ref=f1e50]
                          - generic [ref=f1e51]:
                            - generic [ref=f1e52]:
                              - text: In HTML we have dropdown controls we use very often, There are two types of dropdown available.
                              - list [ref=f1e53]:
                                - listitem [ref=f1e54]: Single-Selection Dropdown
                                - listitem [ref=f1e55]: Muli-Selection Dropdown
                              - text: This page can be used for practicing the above controls using selenium.
                            - separator [ref=f1e56]
                            - generic [ref=f1e57]: "Course Name:"
                            - combobox [ref=f1e58]:
                              - option "Select" [selected]
                              - option "Java"
                              - option "Dot Net"
                              - option "Python"
                              - option "Javascript"
                            - generic [ref=f1e59]: "IDE Name:"
                            - listbox [ref=f1e60]:
                              - option "Eclipse" [ref=f1e61]
                              - option "IntelliJ IDEA" [ref=f1e62]
                              - option "Visual Studio" [ref=f1e63]
                              - option "NetBeans" [ref=f1e64]
                            - text: Here the Course Name dropdown is a single-selection dropdown and IDE Name dropdown is a multi-selection dropdown.
                          - separator [ref=f1e65]
                    - heading "Support My Work" [level=2] [ref=f1e70]
            - generic [ref=e80]:
              - heading "Frame2:" [level=3] [ref=e81]
              - iframe [ref=e82]: <p>Your browser does not support iframes.</p>:
                - generic [ref=f2e2]:
                  - generic [ref=f2e5]:
                    - generic:
                      - generic:
                        - list:
                          - listitem [ref=f2e6]:
                            - link "" [ref=f2e7] [cursor=pointer]:
                              - /url: https://www.facebook.com/HYRTutorials/
                          - listitem [ref=f2e8]:
                            - link "" [ref=f2e9] [cursor=pointer]:
                              - /url: https://twitter.com/hyrtutorials
                          - listitem [ref=f2e10]:
                            - link "" [ref=f2e11] [cursor=pointer]:
                              - /url: https://github.com/YadaGiriReddy/
                          - listitem [ref=f2e12]:
                            - link "" [ref=f2e13] [cursor=pointer]:
                              - /url: https://www.instagram.com/hyrtutorials/
                          - listitem [ref=f2e14]:
                            - link "" [ref=f2e15] [cursor=pointer]:
                              - /url: https://www.linkedin.com/company/hyrtutorials/
                          - listitem [ref=f2e16]:
                            - link "" [ref=f2e17] [cursor=pointer]:
                              - /url: https://www.youtube.com/hyrtutorials
                  - generic [ref=f2e19]:
                    - link "H Y R Tutorials" [ref=f2e24] [cursor=pointer]:
                      - /url: https://www.hyrtutorials.com/
                      - img "H Y R Tutorials" [ref=f2e25]
                    - insertion [ref=f2e30]:
                      - iframe [ref=f2e32]:
                        
                  - listitem [ref=f2e35]:
                    - link "Home" [ref=f2e36] [cursor=pointer]:
                      - /url: https://www.hyrtutorials.com/
                      - text: Home
                  - generic [ref=f2e37]:
                    - generic [ref=f2e43]:
                      - heading "Basic Controls" [level=1] [ref=f2e46]
                      - article [ref=f2e47]:
                        - generic [ref=f2e49]:
                          - separator [ref=f2e50]
                          - generic [ref=f2e51]:
                            - heading "Basic Controls in HTML" [level=1] [ref=f2e52]
                            - generic [ref=f2e53]: "In HTML we have some basic controls we use often, those are:"
                            - list [ref=f2e55]:
                              - listitem [ref=f2e56]: Textbox
                              - listitem [ref=f2e57]: Radiobutton
                              - listitem [ref=f2e58]: Checkbox
                              - listitem [ref=f2e59]: Link
                              - listitem [ref=f2e60]: Button
                              - listitem [ref=f2e61]: Label
                            - text: This page can be used for practicing the above controls using selenium
                            - separator [ref=f2e62]
                            - generic [ref=f2e63]: First Name
                            - textbox "Enter First Name" [ref=f2e64]
                            - generic [ref=f2e65]: Last Name
                            - textbox "Enter Last Name" [ref=f2e66]
                            - generic [ref=f2e67]: Gender
                            - radio [checked] [ref=f2e68]
                            - text: Male
                            - radio [ref=f2e69]
                            - text: Female
                            - generic [ref=f2e70]: Languages known
                            - checkbox [ref=f2e71]
                            - text: English
                            - checkbox [ref=f2e72]
                            - text: Hindi
                            - checkbox [ref=f2e73]
                            - text: Chinese
                            - checkbox [ref=f2e74]
                            - text: Spanish
                            - checkbox [ref=f2e75]
                            - text: Latin
                            - checkbox [ref=f2e76]
                            - text: French
                            - generic [ref=f2e77]: Email
                            - textbox "Enter Email" [ref=f2e78]
                            - generic [ref=f2e79]: Password
                            - textbox "Enter Password" [ref=f2e80]
                            - separator [ref=f2e81]
                            - generic [ref=f2e82]:
                              - button "Register" [ref=f2e83]
                              - button "Clear" [ref=f2e84]
                              - link "Click here to navigate to the home page" [ref=f2e85] [cursor=pointer]:
                                - /url: https://hyrtutorials.blogspot.com/
                    - heading "Support My Work" [level=2] [ref=f2e90]
            - generic [ref=e83]:
              - heading "Frame3:" [level=3] [ref=e84]
              - iframe [ref=e85]: <p>Your browser does not support iframes.</p>:
                - generic [ref=f3e2]:
                  - generic [ref=f3e5]:
                    - generic:
                      - generic:
                        - list:
                          - listitem [ref=f3e6]:
                            - link "" [ref=f3e7] [cursor=pointer]:
                              - /url: https://www.facebook.com/HYRTutorials/
                          - listitem [ref=f3e8]:
                            - link "" [ref=f3e9] [cursor=pointer]:
                              - /url: https://twitter.com/hyrtutorials
                          - listitem [ref=f3e10]:
                            - link "" [ref=f3e11] [cursor=pointer]:
                              - /url: https://github.com/YadaGiriReddy/
                          - listitem [ref=f3e12]:
                            - link "" [ref=f3e13] [cursor=pointer]:
                              - /url: https://www.instagram.com/hyrtutorials/
                          - listitem [ref=f3e14]:
                            - link "" [ref=f3e15] [cursor=pointer]:
                              - /url: https://www.linkedin.com/company/hyrtutorials/
                          - listitem [ref=f3e16]:
                            - link "" [ref=f3e17] [cursor=pointer]:
                              - /url: https://www.youtube.com/hyrtutorials
                  - generic [ref=f3e19]:
                    - link "H Y R Tutorials" [ref=f3e24] [cursor=pointer]:
                      - /url: https://www.hyrtutorials.com/
                      - img "H Y R Tutorials" [ref=f3e25]
                    - insertion [ref=f3e30]
                  - listitem [ref=f3e33]:
                    - link "Home" [ref=f3e34] [cursor=pointer]:
                      - /url: https://www.hyrtutorials.com/
                      - text: Home
                  - generic [ref=f3e35]:
                    - generic [ref=f3e41]:
                      - heading "Frames Practice" [level=1] [ref=f3e44]
                      - article [ref=f3e45]:
                        - generic [ref=f3e46]:
                          - generic [ref=f3e47]: "This page is used for practicing iframes in web automation. We have three types of frames in web applications, those are:"
                          - list [ref=f3e49]:
                            - listitem [ref=f3e50]:
                              - text: frame - The
                              - generic [ref=f3e51]: <frame>
                              - text: tag was used in HTML 4 to define one particular window (frame) within a
                              - generic [ref=f3e52]: <frameset>
                              - text: .
                            - listitem [ref=f3e53]:
                              - text: frameset - The
                              - generic [ref=f3e54]: <frameset>
                              - text: tag was used in HTML 4 to define a frameset.
                            - listitem [ref=f3e55]:
                              - text: iframe - The
                              - generic [ref=f3e56]: <iframe>
                              - text: tag specifies an inline frame. An inline frame is used to embed another document within the current HTML document.
                          - generic [ref=f3e57]: Out of these, frame and frameset were no longer being supported in HTML 5. Below we have three frames to practice.
                          - generic [ref=f3e58]:
                            - generic [ref=f3e59]:
                              - paragraph [ref=f3e60]
                              - paragraph [ref=f3e61]: This textbox is used for entering the text after switching back from frames.
                              - textbox [ref=f3e62]
                            - generic [ref=f3e63]:
                              - heading "Frame1:" [level=3] [ref=f3e64]
                              - iframe [ref=f3e65]: <p>Your browser does not support iframes.</p>:
                                - generic [ref=f11e2]:
                                  - list [ref=f11e8]:
                                    - listitem [ref=f11e9]:
                                      - link "" [ref=f11e10] [cursor=pointer]:
                                        - /url: https://www.facebook.com/HYRTutorials/
                                    - listitem [ref=f11e11]:
                                      - link "" [ref=f11e12] [cursor=pointer]:
                                        - /url: https://twitter.com/hyrtutorials
                                    - listitem [ref=f11e13]:
                                      - link "" [ref=f11e14] [cursor=pointer]:
                                        - /url: https://github.com/YadaGiriReddy/
                                    - listitem [ref=f11e15]:
                                      - link "" [ref=f11e16] [cursor=pointer]:
                                        - /url: https://www.instagram.com/hyrtutorials/
                                    - listitem [ref=f11e17]:
                                      - link "" [ref=f11e18] [cursor=pointer]:
                                        - /url: https://www.linkedin.com/company/hyrtutorials/
                                    - listitem [ref=f11e19]:
                                      - link "" [ref=f11e20] [cursor=pointer]:
                                        - /url: https://www.youtube.com/hyrtutorials
                                  - generic [ref=f11e22]:
                                    - link "H Y R Tutorials" [ref=f11e27] [cursor=pointer]:
                                      - /url: https://www.hyrtutorials.com/
                                      - img "H Y R Tutorials" [ref=f11e28]
                                    - insertion [ref=f11e33]
                                  - listitem [ref=f11e37]:
                                    - link "Home" [ref=f11e38] [cursor=pointer]:
                                      - /url: https://www.hyrtutorials.com/
                                      - text: Home
                                  - generic [ref=f11e39]:
                                    - generic [ref=f11e45]:
                                      - heading "HTML Dropdowns" [level=1] [ref=f11e48]
                                      - article [ref=f11e49]:
                                        - generic [ref=f11e51]:
                                          - separator [ref=f11e52]
                                          - generic [ref=f11e53]:
                                            - generic [ref=f11e54]:
                                              - text: In HTML we have dropdown controls we use very often, There are two types of dropdown available.
                                              - list [ref=f11e55]:
                                                - listitem [ref=f11e56]: Single-Selection Dropdown
                                                - listitem [ref=f11e57]: Muli-Selection Dropdown
                                              - text: This page can be used for practicing the above controls using selenium.
                                            - separator [ref=f11e58]
                                            - generic [ref=f11e59]: "Course Name:"
                                            - combobox [ref=f11e60]:
                                              - option "Select" [selected]
                                              - option "Java"
                                              - option "Dot Net"
                                              - option "Python"
                                              - option "Javascript"
                                            - generic [ref=f11e61]: "IDE Name:"
                                            - listbox [ref=f11e62]:
                                              - option "Eclipse" [ref=f11e63]
                                              - option "IntelliJ IDEA" [ref=f11e64]
                                              - option "Visual Studio" [ref=f11e65]
                                              - option "NetBeans" [ref=f11e66]
                                            - text: Here the Course Name dropdown is a single-selection dropdown and IDE Name dropdown is a multi-selection dropdown.
                                          - separator [ref=f11e67]
                                    - heading "Support My Work" [level=2] [ref=f11e72]
                            - generic [ref=f3e66]:
                              - heading "Frame2:" [level=3] [ref=f3e67]
                              - iframe [ref=f3e68]: <p>Your browser does not support iframes.</p>:
                                - generic [ref=f12e2]:
                                  - list [ref=f12e8]:
                                    - listitem [ref=f12e9]:
                                      - link "" [ref=f12e10] [cursor=pointer]:
                                        - /url: https://www.facebook.com/HYRTutorials/
                                    - listitem [ref=f12e11]:
                                      - link "" [ref=f12e12] [cursor=pointer]:
                                        - /url: https://twitter.com/hyrtutorials
                                    - listitem [ref=f12e13]:
                                      - link "" [ref=f12e14] [cursor=pointer]:
                                        - /url: https://github.com/YadaGiriReddy/
                                    - listitem [ref=f12e15]:
                                      - link "" [ref=f12e16] [cursor=pointer]:
                                        - /url: https://www.instagram.com/hyrtutorials/
                                    - listitem [ref=f12e17]:
                                      - link "" [ref=f12e18] [cursor=pointer]:
                                        - /url: https://www.linkedin.com/company/hyrtutorials/
                                    - listitem [ref=f12e19]:
                                      - link "" [ref=f12e20] [cursor=pointer]:
                                        - /url: https://www.youtube.com/hyrtutorials
                                  - generic [ref=f12e22]:
                                    - link "H Y R Tutorials" [ref=f12e27] [cursor=pointer]:
                                      - /url: https://www.hyrtutorials.com/
                                      - img "H Y R Tutorials" [ref=f12e28]
                                    - insertion [ref=f12e33]
                                  - listitem [ref=f12e37]:
                                    - link "Home" [ref=f12e38] [cursor=pointer]:
                                      - /url: https://www.hyrtutorials.com/
                                      - text: Home
                                  - generic [ref=f12e39]:
                                    - generic [ref=f12e45]:
                                      - heading "Basic Controls" [level=1] [ref=f12e48]
                                      - article [ref=f12e49]:
                                        - generic [ref=f12e51]:
                                          - separator [ref=f12e52]
                                          - generic [ref=f12e53]:
                                            - heading "Basic Controls in HTML" [level=1] [ref=f12e54]
                                            - generic [ref=f12e55]: "In HTML we have some basic controls we use often, those are:"
                                            - list [ref=f12e57]:
                                              - listitem [ref=f12e58]: Textbox
                                              - listitem [ref=f12e59]: Radiobutton
                                              - listitem [ref=f12e60]: Checkbox
                                              - listitem [ref=f12e61]: Link
                                              - listitem [ref=f12e62]: Button
                                              - listitem [ref=f12e63]: Label
                                            - text: This page can be used for practicing the above controls using selenium
                                            - separator [ref=f12e64]
                                            - generic [ref=f12e65]: First Name
                                            - textbox "Enter First Name" [ref=f12e66]
                                            - generic [ref=f12e67]: Last Name
                                            - textbox "Enter Last Name" [ref=f12e68]
                                            - generic [ref=f12e69]: Gender
                                            - radio [checked] [ref=f12e70]
                                            - text: Male
                                            - radio [ref=f12e71]
                                            - text: Female
                                            - generic [ref=f12e72]: Languages known
                                            - checkbox [ref=f12e73]
                                            - text: English
                                            - checkbox [ref=f12e74]
                                            - text: Hindi
                                            - checkbox [ref=f12e75]
                                            - text: Chinese
                                            - checkbox [ref=f12e76]
                                            - text: Spanish
                                            - checkbox [ref=f12e77]
                                            - text: Latin
                                            - checkbox [ref=f12e78]
                                            - text: French
                                            - generic [ref=f12e79]: Email
                                            - textbox "Enter Email" [ref=f12e80]
                                            - generic [ref=f12e81]: Password
                                            - textbox "Enter Password" [ref=f12e82]
                                            - separator [ref=f12e83]
                                            - generic [ref=f12e84]:
                                              - button "Register" [ref=f12e85]
                                              - button "Clear" [ref=f12e86]
                                              - link "Click here to navigate to the home page" [ref=f12e87] [cursor=pointer]:
                                                - /url: https://hyrtutorials.blogspot.com/
                                    - heading "Support My Work" [level=2] [ref=f12e92]
                            - generic [ref=f3e69]:
                              - heading "Frame3:" [level=3] [ref=f3e70]
                              - iframe [ref=f3e71]: <p>Your browser does not support iframes.</p>:
                                
                    - heading "Support My Work" [level=2] [ref=f3e76]
    - heading "Support My Work" [level=2] [ref=e90]
```

# Test source

```ts
  287 | //task for prompt alert
  288 | // import {test} from '@playwright/test';
  289 | // test ('handling the prompt alert',async ({page}) => {
  290 | //     await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
  291 | //     await page.waitForTimeout(7000);
  292 | //     page.on('dialog',async(d) =>{
  293 | //         console.log(d.message());
  294 | //         console.log(d.type());
  295 | //         if (d.type()==='alert'){
  296 | //        await d.accept(); }
  297 | //        else if (d.type()==='confirm'){
  298 | //         await d.accept(); }
  299 | //         else {
  300 | //             await d.accept('karthick kumar');
  301 | //         }
  302 | //         });
  303 | //     await page.locator('//button[@onclick="jsPrompt()"]').click();
  304 | //     await page.waitForTimeout(5000);
  305 | // });
  306 |     
  307 | 
  308 | //DOM Page Alert
  309 | // import{test} from '@playwright/test';
  310 | // test('DOM Alert',async ({page}) =>{
  311 | //     await page.goto ('https://www.flipkart.com/');
  312 | //     try{
  313 | //         await page.waitForselector('.b3wTlE',{timeout:5000})
  314 | //         await page.getByRole ('button',{name:'✕'}).click();
  315 | //         console.log('popup came');
  316 | //     }
  317 | //     catch
  318 | //     {
  319 | //         console.log('popup not come');
  320 | //     }
  321 | // });
  322 | 
  323 | 
  324 | //frame
  325 | // import{test} from '@playwright/test';
  326 | // test.('frame',async ({page}) =>{
  327 | //     await page.goto('https://www.globalsqa.com/demo-site/frames-and-windows/#iFrame');
  328 | //     await page.waitForTimeout(4000);
  329 | //     const frame1=await page.frameLocator('//iframe[@name="globalSqa"]');
  330 | //     await frame1.locator('//img[@alt="JMeter Training"]').click();
  331 | //     await page.waitForTimeout(4000);
  332 | //     });
  333 | 
  334 | 
  335 | 
  336 | //Task : iframe1 ->click selenium
  337 | // import {test} from '@playwright/test';
  338 | // test('tutorial Iframe1',async ({page}) =>{
  339 | // await page.goto('https://www.tutorialspoint.com/selenium/practice/frames.php');
  340 | // const frame2=await page.frameLocator('(//iframe[@src="new-tab-sample.php"])[1]');
  341 | // await page.waitForTimeout(4000);
  342 | // await frame2.locator('(//a[@href="/selenium/index.htm"])').click();
  343 | // await page.waitForTimeout(4000);
  344 | // });
  345 | 
  346 | 
  347 | 
  348 | 
  349 | //Task : iframe2 ->click selenium
  350 | // import {test} from '@playwright/test';
  351 | // test('tutorial Iframe2',async ({page}) =>{
  352 | // await page.goto('https://www.tutorialspoint.com/selenium/practice/frames.php');
  353 | // const frame3=await page.frameLocator('(//iframe[@src="new-tab-sample.php"])[2]');
  354 | // await page.waitForTimeout(4000);
  355 | // await frame3.locator('//a[@href="/selenium/index.htm"]').click();
  356 | // await page.waitForTimeout(4000);
  357 | // });
  358 | 
  359 | 
  360 | 
  361 | //Task : iframe =>click Manual Test Training Then click Mobile Application 
  362 | // import {test} from '@playwright/test';
  363 | // test('frame manual and mobile',async ({page}) =>{
  364 | //     await page.goto ('https://www.globalsqa.com/demo-site/frames-and-windows/#iFrame');
  365 | //     const frame4=await page.frameLocator('//iframe[@name="globalSqa"]');
  366 | //     await frame4.locator('//img[@alt="Manual Online Testing Training"]').click();
  367 | //     await page.waitForTimeout(4000);
  368 | //     await frame4.locator ('//img[@alt="Mobile Application Testing Training"]').click();
  369 | //     await page.waitForTimeout(4000);
  370 | // });
  371 | 
  372 | //Ganesh Teached : Frame3->Inside Frame2 and fill the firstname 
  373 | // import {test} from '@playwright/test';
  374 | // test('nested frames',async ({page}) =>{
  375 | //     await page.goto('https://www.hyrtutorials.com/p/frames-practice.html');
  376 | //     const frame5 = await page.frameLocator('#frm3');
  377 | //     const frame6=await frame5.frameLocator('#frm2');
  378 | //     await page.waitForTimeout(3000);
  379 | //     await frame6.locator('#firstName').fill('karthick');
  380 | //     await page.waitForTimeout(4000);
  381 | // });
  382 | 
  383 | 
  384 | //task : Frame2 -> Enter all the details
  385 | import {test} from '@playwright/test';
  386 | test('Frame2 Enter all',async ({page}) =>{
> 387 |     await page.goto('https://www.hyrtutorials.com/p/frames-practice.html');
      |                ^ Error: page.goto: Test timeout of 30000ms exceeded.
  388 |     await page.waitForTimeout(4000);
  389 |     const frame7=await page.frameLocator('[id="frm2"]');
  390 |     await frame7.locator('[placeholder="Enter First Name"]').fill('karthi');
  391 |     await page.waitForTimeout(4000);
  392 |     await frame7.locator('[id="malerb"]').check();
  393 |     await frame7.locator('[id="englishchbx"]').check();
  394 |      await page.waitForTimeout(4000);
  395 |     await frame7.locator('[id="hindichbx"]').check();
  396 |     await page.waitForTimeout(4000);
  397 | });
  398 | //Task : Go to Frame3 Then goto Inside frame1 and select single and multi Dropdown
  399 |     // import {test} from '@playwright/test';
  400 |     // test('Frame2 Enter all',async ({page}) =>{
  401 |     //     await page.goto('https://www.hyrtutorials.com/p/frames-practice.html');
  402 |     //     const frame9=await page.frameLocator('#frm3');
  403 |     //     const frame9_1=await frame9.frameLocator('#frm1');
  404 |     //     await frame9_1.locator('//select[@id="course"]',{index:0});
  405 |     //     await frame9_1.locator('//select[@id="ide"]',[{index:0},{index:1}]);
  406 |     //     await page.waitForTimeout(3000);
  407 |     // });
  408 | 
  409 |     
  410 | 
  411 | 
```
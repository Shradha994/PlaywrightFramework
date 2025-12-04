import {test, expect} from '@playwright/test';


test('handle frames with name', async({page}) =>{

   await page.goto("https://www.w3schools.com/html/tryit.asp?filename=tryhtml5_input_form");
   
 const frame1 = page.frame("iframeResult");
 await frame1.locator("#fname").fill("shradha");



});
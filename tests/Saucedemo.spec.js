import {test, expect} from '@playwright/test';


test('login test in Saucedemo and add to cart with screenshot ', async({page}) =>{

await page.goto('https://www.saucedemo.com/');
await page.getByPlaceholder("Username").fill("standard_user");
await page.getByPlaceholder("Password").fill("secret_sauce");
await page.locator("#login-button").click();
await page.locator ("//a[@id='item_4_title_link']").click();
await page.locator("data-test=add-to-cart").screenshot({ path: 'screenshot.png' });
await page.locator("data-test=add-to-cart").click();
await page.screenshot({ path: 'screenshot.png' });
});



test.only('search in google press press sequentially ', async({page}) =>{



});

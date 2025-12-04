import { test, expect } from '@playwright/test';

test('handle dropdown', async({page}) =>{

await page.goto("https://artoftesting.com/samplesiteforselenium");
await page.locator("#testingDropdown").selectOption({index:2});
await page.pause(20000);



});


test.only('handle multiselect dropdown', async({page}) =>{

await page.goto("https://demoqa.com/select-menu");
await page.locator("#cars").selectOption(['volvo','saab']);
await page.pause(10000);

});
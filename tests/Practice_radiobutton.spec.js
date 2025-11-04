import { test, expect } from '@playwright/test';


test('handle radio button ', async({page}) =>{

await page.goto("https://artoftesting.com/samplesiteforselenium");
const maleradio = page.locator("#male");
await maleradio.check();
await expect(maleradio).toBeChecked();

const femaleradio = page.locator("#female");
await femaleradio.check();
await expect(maleradio).not.toBeChecked();
await expect(femaleradio).toBeChecked();


});
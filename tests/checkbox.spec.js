import {test, expect} from '@playwright/test';

test('handle checkbox', async({page}) =>{

await page.goto("https://artoftesting.com/samplesiteforselenium");

await page.locator(".Automation").check();
await expect(page.locator(".Automation")).toBeChecked();
await page.locator(".Automation").uncheck();
await expect(page.locator(".Automation")).not.toBeChecked();
});
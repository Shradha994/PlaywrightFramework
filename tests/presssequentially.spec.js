import { test, expect } from '@playwright/test';

test('search in google press press sequentially ', async({page}) =>{
await page.goto('https://www.google.com');
await page.locator("#APjFqb").pressSequentially("playwright");
await page.locator("#APjFq").press("Enter");
//await page.locator("#APjFqb").press("ArrowDown");

});
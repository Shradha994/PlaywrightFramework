import { test, expect } from '@playwright/test';
import { title } from 'process';
import { LoginPage } from '../pageobjects/LoginPage';
import fs from 'fs';

const rawData = fs.readFileSync('./tests/data/testdata.json');
const {users} = JSON.parse(rawData);

test('Navigate to lambdatest login url and register', async({page})=>
{
//await expect(page.getByText('Login')).toBeVisible();
await page.goto("https://ecommerce-playground.lambdatest.io/index.php?route=account/login");
await page.locator('//a[contains(text(),"Register")]').click();
await expect(page.locator('//h1[@class="page-title h3"]')).toContainText("Register Account");
await page.getByPlaceholder('First Name').fill("Shradha");
await page.getByPlaceholder('Last Name').fill("D");
await page.getByPlaceholder('E-Mail').fill("shradha.test88@gmail.com");
await page.getByPlaceholder('Telephone').fill("977676767");
await page.getByRole('textbox', { name: 'Password*' }).fill("test");
await page.getByRole('textbox', { name: 'Password Confirm*' }).fill("test");
await page.locator('//label[@for ="input-newsletter-yes"]').isVisible();
await page.locator('//label[@for ="input-newsletter-yes"]').click();
expect(await page.locator('//label[@for ="input-newsletter-yes"]').isChecked()).toBeTruthy();
await page.locator('//label[@for ="input-newsletter-no"]').click();
expect(await page.locator('//label[@for ="input-newsletter-yes"]').isChecked()).toBeFalsy();
await page.locator('//label[@for="input-agree"]').click();
await page.locator('//input[@value="Continue"]').click();


});

test.describe.parallel('Login Tests', () =>{
    
for (const user of users) {
test.only(`Login to the portal with ${user.username}`,async({page})=>{

const loginpg = new LoginPage(page);    
await loginpg.Launchurl();
await loginpg.validLogin(user.username,user.password);


})}
});




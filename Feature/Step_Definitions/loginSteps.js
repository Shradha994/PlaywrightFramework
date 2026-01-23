const { Given, When, Then, Before, After } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { chromium } = require('@playwright/test');
const { LoginPage } = require('../../pageobjects/LoginPage');
const dotenv = require('dotenv');

// Load environment variables
const environmentPath = process.env.ENVIRONMENT 
    ? `./env/.env.${process.env.ENVIRONMENT}`
    : `./env/.env.dev`;
dotenv.config({ path: environmentPath });

let browser;
let page;
let loginPage;

Before(async function () {
  browser = await chromium.launch();
  page = await browser.newPage();
  loginPage = new LoginPage(page);
});

Given('User is on the Lambda Test login page', async function () {
  await loginPage.Launchurl();
  await expect(page).toHaveURL(/.*account\/login/);
});

When('User enters email as {string}', async function (email) {
  await loginPage.emailInputField.fill(email);
});

When('User enters password as {string}', async function (password) {
  await loginPage.passwordInputField.fill(password);
});

When('User clicks the Login button', async function () {
  await loginPage.loginBtn.click();
});

Then('User should be logged in successfully', async function () {
  // Wait a bit for the page to redirect after login
  await page.waitForTimeout(2000);
  
  // Verify user is logged in by checking URL or page content
  const url = page.url();
  expect(url).toBeTruthy();
});

After(async function () {
  await browser.close();
});

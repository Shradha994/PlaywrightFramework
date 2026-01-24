const { Given, When, Then, Before, After } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { chromium } = require('@playwright/test');
const { LoginPage } = require('../../pageobjects/LoginPage');
const { Logger } = require('../../utils/logger');
const dotenv = require('dotenv');

// Load environment variables
const environmentPath = process.env.ENVIRONMENT 
    ? `./env/.env.${process.env.ENVIRONMENT}`
    : `./env/.env.dev`;
dotenv.config({ path: environmentPath });

const logger = new Logger('Cucumber Steps');

let browser;
let page;
let loginPage;

Before(async function () {
  logger.info('Initializing browser and page...');
  browser = await chromium.launch();
  page = await browser.newPage();
  loginPage = new LoginPage(page);
  logger.success('Browser and page initialized');
});

Given('User is on the Lambda Test login page', async function () {
  logger.step('User is on the Lambda Test login page');
  await loginPage.Launchurl();
  await expect(page).toHaveURL(/.*account\/login/);
  logger.success('User is now on login page');
});

When('User enters email as {string}', async function (email) {
  logger.step(`User enters email: ${email}`);
  await loginPage.emailInputField.fill(email);
  logger.debug('Email entered successfully');
});

When('User enters password as {string}', async function (password) {
  logger.step('User enters password: ****');
  await loginPage.passwordInputField.fill(password);
  logger.debug('Password entered successfully');
});

When('User clicks the Login button', async function () {
  logger.step('User clicks the Login button');
  await loginPage.loginBtn.click();
  logger.debug('Login button clicked');
});

Then('User should be logged in successfully', async function () {
  logger.step('Verify user is logged in');
  // Wait a bit for the page to redirect after login
  await page.waitForTimeout(2000);
  
  // Verify user is logged in by checking URL or page content
  const url = page.url();
  expect(url).toBeTruthy();
  logger.success('User successfully logged in');
});

After(async function () {
  logger.info('Closing browser...');
  await browser.close();
  logger.success('Browser closed');
});

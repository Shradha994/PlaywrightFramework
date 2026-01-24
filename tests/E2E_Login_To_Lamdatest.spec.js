import { test, expect } from '@playwright/test';
import { title } from 'process';
import { LoginPage } from '../pageobjects/LoginPage';
import { RegisterPage } from '../pageobjects/RegisterPage';
import fs from 'fs';
import dotenv from 'dotenv';
import { Logger } from '../utils/logger';

// Load environment variables
const environmentPath = process.env.ENVIRONMENT 
    ? `./env/.env.${process.env.ENVIRONMENT}`
    : `./env/.env.dev`;
dotenv.config({ path: environmentPath });

const logger = new Logger('E2E Tests');
const rawData = fs.readFileSync('./tests/data/testdata.json');
const {users} = JSON.parse(rawData);

logger.info(`Environment loaded: ${process.env.ENVIRONMENT || 'dev'}`);
logger.info(`Test URL: ${process.env.URL}`);

test('Navigate to lambdatest login url and register', async({page})=>
{
  const testLogger = new Logger('Registration Test');
  testLogger.startTest('User Registration');
  
  const registerPage = new RegisterPage(page);
  
  try {
    // Navigate to login/register page
    testLogger.step('Navigate to login page');
    await registerPage.launchURL();
    
    // Click register link
    testLogger.step('Click register link');
    await registerPage.clickRegisterLink();
    
    // Verify register page title
    testLogger.step('Verify register page');
    await registerPage.verifyRegisterPageTitle("Register Account");
    
    // Register with details
    testLogger.step('Fill registration form');
    await registerPage.registerWithDetails(
      "Shradha", 
      "D", 
      "shradha.test88@gmail.com", 
      "977676767", 
      "test", 
      "no"
    );
    
    testLogger.endTest('User Registration', 'PASSED');
  } catch (error) {
    testLogger.error('Test failed:', error.message);
    testLogger.endTest('User Registration', 'FAILED');
    throw error;
  }
});

// Basic usage
const url = process.env.URL;
const baseUrl = process.env.URL;
const username = process.env.USER_NAME;

test.describe.parallel('Login Tests', () =>{
    
for (const user of users) {
test(`Login to the portal with ${user.username}`,async({page})=>{
  const loginLogger = new Logger('Login Test');
  loginLogger.startTest(`Login with ${user.username}`);
  
  try {
    const loginpg = new LoginPage(page);
    loginLogger.step('Navigate to login URL');
    await loginpg.Launchurl();
    
    loginLogger.step('Perform login');
    await loginpg.validLogin(user.username, user.password);
    
    loginLogger.success('Login successful');
    loginLogger.endTest(`Login with ${user.username}`, 'PASSED');
  } catch (error) {
    loginLogger.error('Login failed:', error.message);
    loginLogger.endTest(`Login with ${user.username}`, 'FAILED');
    throw error;
  }
})}
});




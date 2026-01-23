import { test, expect } from '@playwright/test';
import { title } from 'process';
import { LoginPage } from '../pageobjects/LoginPage';
import { RegisterPage } from '../pageobjects/RegisterPage';
import fs from 'fs';

const rawData = fs.readFileSync('./tests/data/testdata.json');
const {users} = JSON.parse(rawData);

test('Navigate to lambdatest login url and register', async({page})=>
{
  const registerPage = new RegisterPage(page);
  
  // Navigate to login/register page
  await registerPage.launchURL();
  
  // Click register link
  await registerPage.clickRegisterLink();
  
  // Verify register page title
  await registerPage.verifyRegisterPageTitle("Register Account");
  
  // Register with details
  await registerPage.registerWithDetails(
    "Shradha", 
    "D", 
    "shradha.test88@gmail.com", 
    "977676767", 
    "test", 
    "no"
  );
});

// Basic usage
const url = process.env.URL;
const baseUrl = process.env.URL;
const username = process.env.USER_NAME;


test.describe.parallel('Login Tests', () =>{
    
for (const user of users) {
test(`Login to the portal with ${user.username}`,async({page})=>{

const loginpg = new LoginPage(page);    
await loginpg.Launchurl();
await loginpg.validLogin(user.username,user.password);


})}
});




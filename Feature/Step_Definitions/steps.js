const { request } = require("http");
import { test, expect,playwright } from '@playwright/test';
const{ When, Then ,Given}= require('@cucumber/cucumber');
import { LoginPage } from '../pageobjects/LoginPage';

Given ('user has valid {string} and {string}',async function(username ,password){


    const browser = await playwright.chromium.launch();
    const context = await browser.newContext();
    const page = await context.newpage();
    
const loginpg = new LoginPage(page);    
await loginpg.Launchurl();
await loginpg.validLogin(user.username,user.password);

});
When ('user has valid {string} and {string}',async function(username ,password){

});

Then ('user has valid {string} and {string}',async function(username ,password){

});
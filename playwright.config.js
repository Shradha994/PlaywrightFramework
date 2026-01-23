// @ts-check

const { devices } = require('@playwright/test');
const { on } = require('events');
import dotenv from 'dotenv';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 * 
 */
// Determine which environment file to load
const environmentPath = process.env.ENVIRONMENT 
    ? `./env/.env.${process.env.ENVIRONMENT}`
    : `./env/.env.dev`; // Default to dev environment

// Load the environment variables
dotenv.config({
    path: environmentPath,
});

// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  timeout: 40000,
  expect: {
    timeout: 40000

  },
use:{
  screenshot:'on',
  
  },
  reporter: [["html"],["allure-playwright"]],
 
  projects: [
    {
      name: 'Chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    //  {
    //     name: 'Mobile Chrome',
    // use: { ...devices['Galaxy A55']},
    //    },
     ]});
   

module.exports = config;


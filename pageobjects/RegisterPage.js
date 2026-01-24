const { Logger } = require('../utils/logger');

exports.RegisterPage = class RegisterPage {

    constructor(page) {
        this.page = page;
        this.logger = new Logger('RegisterPage');
        this.registerLink = page.locator('//a[contains(text(),"Register")]');
        this.pageTitle = page.locator('//h1[@class="page-title h3"]');
        this.firstNameInput = page.getByPlaceholder('First Name');
        this.lastNameInput = page.getByPlaceholder('Last Name');
        this.emailInput = page.getByPlaceholder('E-Mail');
        this.telephoneInput = page.getByPlaceholder('Telephone');
        this.passwordInput = page.getByRole('textbox', { name: 'Password*' });
        this.passwordConfirmInput = page.getByRole('textbox', { name: 'Password Confirm*' });
        this.newsletterYesCheckbox = page.locator('//label[@for ="input-newsletter-yes"]');
        this.newsletterNoCheckbox = page.locator('//label[@for ="input-newsletter-no"]');
        this.agreeCheckbox = page.locator('//label[@for="input-agree"]');
        this.continueButton = page.locator('//input[@value="Continue"]');
        this.logger.info('RegisterPage initialized');
    }

    async launchURL() {
        this.logger.info('Navigating to registration page');
        try {
            await this.page.goto("https://ecommerce-playground.lambdatest.io/index.php?route=account/login");
            this.logger.success('Successfully navigated to login page');
        } catch (error) {
            this.logger.error('Failed to navigate:', error.message);
            throw error;
        }
    }

    async clickRegisterLink() {
        this.logger.step('Clicking register link');
        try {
            await this.registerLink.click();
            this.logger.success('Register link clicked');
        } catch (error) {
            this.logger.error('Failed to click register link:', error.message);
            throw error;
        }
    }

    async verifyRegisterPageTitle(expectedTitle = "Register Account") {
        const { expect } = require('@playwright/test');
        this.logger.step(`Verifying page title contains: ${expectedTitle}`);
        try {
            await expect(this.pageTitle).toContainText(expectedTitle);
            this.logger.success('Page title verified');
        } catch (error) {
            this.logger.error('Title verification failed:', error.message);
            throw error;
        }
    }

    async fillFirstName(firstName) {
        this.logger.debug('Filling first name:', firstName);
        await this.firstNameInput.fill(firstName);
    }

    async fillLastName(lastName) {
        this.logger.debug('Filling last name:', lastName);
        await this.lastNameInput.fill(lastName);
    }

    async fillEmail(email) {
        this.logger.debug('Filling email:', email);
        await this.emailInput.fill(email);
    }

    async fillTelephone(telephone) {
        this.logger.debug('Filling telephone:', telephone);
        await this.telephoneInput.fill(telephone);
    }

    async fillPassword(password) {
        this.logger.debug('Filling password: ****');
        await this.passwordInput.fill(password);
    }

    async fillPasswordConfirm(passwordConfirm) {
        this.logger.debug('Filling password confirmation: ****');
        await this.passwordConfirmInput.fill(passwordConfirm);
    }

    async selectNewsletterYes() {
        this.logger.step('Selecting newsletter yes');
        await this.newsletterYesCheckbox.click();
        this.logger.debug('Newsletter yes selected');
    }

    async selectNewsletterNo() {
        this.logger.step('Selecting newsletter no');
        await this.newsletterNoCheckbox.click();
        this.logger.debug('Newsletter no selected');
    }

    async verifyNewsletterYesIsChecked() {
        const { expect } = require('@playwright/test');
        this.logger.debug('Verifying newsletter yes is checked');
        expect(await this.newsletterYesCheckbox.isChecked()).toBeTruthy();
        this.logger.success('Newsletter yes is checked');
    }

    async verifyNewsletterYesIsNotChecked() {
        const { expect } = require('@playwright/test');
        this.logger.debug('Verifying newsletter yes is NOT checked');
        expect(await this.newsletterYesCheckbox.isChecked()).toBeFalsy();
        this.logger.success('Newsletter yes is not checked');
    }

    async agreeToTerms() {
        this.logger.step('Clicking agree to terms checkbox');
        await this.agreeCheckbox.click();
        this.logger.debug('Terms agreement clicked');
    }

    async clickContinue() {
        this.logger.step('Clicking continue button');
        try {
            await this.continueButton.click();
            this.logger.success('Continue button clicked');
        } catch (error) {
            this.logger.error('Failed to click continue button:', error.message);
            throw error;
        }
    }

    // Complete registration flow
    async registerWithDetails(firstName, lastName, email, telephone, password, newsletter = 'no') {
        this.logger.info(`Starting registration flow for: ${firstName} ${lastName}`);
        
        await this.fillFirstName(firstName);
        await this.fillLastName(lastName);
        await this.fillEmail(email);
        await this.fillTelephone(telephone);
        await this.fillPassword(password);
        await this.fillPasswordConfirm(password);
        
        if (newsletter.toLowerCase() === 'yes') {
            await this.selectNewsletterYes();
        } else {
            await this.selectNewsletterNo();
        }
        
        await this.agreeToTerms();
        await this.clickContinue();
        
        this.logger.success(`Registration flow completed for: ${firstName} ${lastName}`);
    }
};
exports.RegisterPage = class RegisterPage {

    constructor(page) {
        this.page = page;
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
    }

    async launchURL() {
        await this.page.goto("https://ecommerce-playground.lambdatest.io/index.php?route=account/login");
    }

    async clickRegisterLink() {
        await this.registerLink.click();
    }

    async verifyRegisterPageTitle(expectedTitle = "Register Account") {
        const { expect } = require('@playwright/test');
        await expect(this.pageTitle).toContainText(expectedTitle);
    }

    async fillFirstName(firstName) {
        await this.firstNameInput.fill(firstName);
    }

    async fillLastName(lastName) {
        await this.lastNameInput.fill(lastName);
    }

    async fillEmail(email) {
        await this.emailInput.fill(email);
    }

    async fillTelephone(telephone) {
        await this.telephoneInput.fill(telephone);
    }

    async fillPassword(password) {
        await this.passwordInput.fill(password);
    }

    async fillPasswordConfirm(passwordConfirm) {
        await this.passwordConfirmInput.fill(passwordConfirm);
    }

    async selectNewsletterYes() {
        await this.newsletterYesCheckbox.click();
    }

    async selectNewsletterNo() {
        await this.newsletterNoCheckbox.click();
    }

    async verifyNewsletterYesIsChecked() {
        const { expect } = require('@playwright/test');
        expect(await this.newsletterYesCheckbox.isChecked()).toBeTruthy();
    }

    async verifyNewsletterYesIsNotChecked() {
        const { expect } = require('@playwright/test');
        expect(await this.newsletterYesCheckbox.isChecked()).toBeFalsy();
    }

    async agreeToTerms() {
        await this.agreeCheckbox.click();
    }

    async clickContinue() {
        await this.continueButton.click();
    }

    // Complete registration flow
    async registerWithDetails(firstName, lastName, email, telephone, password, newsletter = 'no') {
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
    }
};
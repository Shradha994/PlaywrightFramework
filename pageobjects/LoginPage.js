

const { Logger } = require('../utils/logger');

exports.LoginPage = class LoginPage {

    constructor(page) {
        this.page = page;
        this.logger = new Logger('LoginPage');
        this.loginBtn = page.getByRole('button', { name: 'Login' });
        this.emailInputField = page.getByRole('textbox', { name: 'E-Mail Address' });
        this.passwordInputField = page.getByRole('textbox', { name: 'Password' });
        this.logger.info('LoginPage initialized');
    }

    async Launchurl() {
        this.logger.info('Navigating to login URL:', process.env.URL);
        try {
            await this.page.goto(process.env.URL || "https://ecommerce-playground.lambdatest.io/index.php?route=account/login");
            this.logger.success('Successfully navigated to login page');
        } catch (error) {
            this.logger.error('Failed to navigate to login page:', error.message);
            throw error;
        }
    }

    async validLogin(username, password) {
        this.logger.step('Entering email address');
        await this.emailInputField.fill(username);
        this.logger.debug('Email filled:', username);

        this.logger.step('Entering password');
        await this.passwordInputField.fill(password);
        this.logger.debug('Password filled: ****');

        this.logger.step('Clicking login button');
        try {
            await this.loginBtn.click();
            this.logger.success('Login button clicked successfully');
        } catch (error) {
            this.logger.error('Failed to click login button:', error.message);
            throw error;
        }
    }
};


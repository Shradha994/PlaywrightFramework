

exports.LoginPage = class LoginPage {


    constructor(page) {
        this.page = page;
        this.loginBtn = page.getByRole('button', { name: 'Login' });
        this.emailInputField = page.getByRole('textbox', { name: 'E-Mail Address' });
        this.passwordInputField = page.getByRole('textbox', { name: 'Password' });

    }
    async Launchurl() {
        await this.page.goto(process.env.URL || "https://ecommerce-playground.lambdatest.io/index.php?route=account/login");
    }

    async validLogin(username, password) {

        await this.emailInputField.fill(username);
        await this.passwordInputField.fill(password);
        await this.loginBtn.click();}
    
};


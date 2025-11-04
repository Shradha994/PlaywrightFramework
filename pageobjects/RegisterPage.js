exports.Registerpage = class Registerpage {

    constructor(page) {
        this.page = page;
        this.RegLink = page.locator('//a[contains(text(),"Register")]');
        this.FirstNametxtbox = page.getByPlaceholder('First Name');
        this.Lastnametxtbox = page.page.getByPlaceholder('Last Name');
        

    }};
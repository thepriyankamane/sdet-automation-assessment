import { Page, Locator } from '@playwright/test';

//POM inplementation for the Login page
//this class encapsulates all locators and actions related to login functionality
export class LoginPage {
    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page){
        this.page = page;

        //page Locators:
        this.username = page.locator('#user-name');
        this.password = page.locator('#password');
        this.loginButton = page.locator('#login-button');
        this.errorMessage = page.locator('[data-test="error"]');
    }

        //Navigate to app base URL
        async navigate(){
            await this.page.goto(process.env.BASE_URL!);
        }

        //login operation
        async login(user:string, pass: string){
            await this.username.fill(user);
            await this.password.fill(pass);
            await this.loginButton.click();
        }

}

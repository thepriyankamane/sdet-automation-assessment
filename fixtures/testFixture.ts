//Import playwright base test runner
import{ test as base} from '@playwright/test';

//import page object classes
import { LoginPage } from '../pages/loginPage';
import { ProductPage } from '../pages/productPage';


type MyFixture = {
    loginPage: LoginPage //loginPage instance
    productPage: ProductPage //productpage instance
};

export const test =base.extend<MyFixture>({

    //initialization of loginpage
    loginPage: async({page},use) =>{
        await use(new LoginPage(page));
    },

    //initialization of productPage
    productPage: async({page},use) =>{
        await use(new ProductPage(page));
    }
});

export {expect} from '@playwright/test';
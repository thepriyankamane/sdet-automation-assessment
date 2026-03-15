//import test from fixtures
import {test, expect} from '../fixtures/testFixture'
import { LoginPage } from '../pages/loginPage';
import { ProductPage } from '../pages/productPage';

//import testdata
import {users} from '../utils/testData'

test.describe('Cart Tests:', () => {

    //Verify cart icon after login
    test('Verify cart icon after login', async({loginPage, productPage})=>{
        await loginPage.navigate();
        await loginPage.login(users.validUser.username, users.validUser.password);

        await expect(productPage.cartIcon).toBeVisible();

    });

    //Add product to cart
    test('Add product to cart', async({loginPage, productPage})=>{
        await loginPage.navigate();
        await loginPage.login(users.validUser.username, users.validUser.password);

        await productPage.addProductToCart();
        await expect(productPage.cartBadge).toHaveText('1')

    });

     //Remove product from cart
    test('Remove product from cart', async({loginPage, productPage})=>{
        await loginPage.navigate();
        await loginPage.login(users.validUser.username, users.validUser.password);

        await productPage.addProductToCart();
        await expect(productPage.cartBadge).toHaveText('1');

        await productPage.removeProductFromCart();
        await expect(productPage.cartBadge).toHaveCount(0);

    });


    //Verify cart badge updates correctly when multiple items added
     test('Verify cart badge updates correctly when multiple items added', async({loginPage, productPage})=>{
        await loginPage.navigate();
        await loginPage.login(users.validUser.username, users.validUser.password);

        await productPage.addBackPackToCart();
        await productPage.addBikeLightToCart();

        await expect(productPage.cartBadge).toHaveText('2');
    });





});
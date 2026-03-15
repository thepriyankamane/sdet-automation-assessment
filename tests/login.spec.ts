//import test from fixtures
import {test, expect} from '../fixtures/testFixture'

//import testdata
import {users} from '../utils/testData'

test.describe('Login Tests:', () => {
    //valid login test:
    test('valid login', async({ loginPage })=>{
        await loginPage.navigate();
        await loginPage.login(users.validUser.username, users.validUser.password);

        await expect(loginPage.page).toHaveURL(/inventory/);
    });

    //invalid username test:
     test('Login with invalid username', async({ loginPage })=>{
        await loginPage.navigate();
        await loginPage.login(users.invalidUser.username, users.validUser.password);

        await expect(loginPage.errorMessage).toContainText(users.invalidCredsError)
    });

    //invalid password test:
    test('Login with invalid password', async({ loginPage })=>{
        await loginPage.navigate();
        await loginPage.login(users.validUser.username, 'wrong_pass');

        await expect(loginPage.errorMessage).toContainText(users.invalidCredsError)
    });

    //empty creds scenario:
    test('Login with empty creds', async({ loginPage })=>{
        await loginPage.navigate();
        await loginPage.login('', '');

        await expect(loginPage.errorMessage).toContainText(users.usernameRequiredError)
    });

    //empty password scenario:
    test('Login with empty password', async({ loginPage })=>{
        await loginPage.navigate();
        await loginPage.login(users.validUser.username, '');

        await expect(loginPage.errorMessage).toContainText(users.passwordRequiredError)
    });

    //lockedout user test:
    test('Login with lockedout user', async({ loginPage })=>{
        await loginPage.navigate();
        await loginPage.login(users.lockoutUser.username, users.lockoutUser.password);

        await expect(loginPage.errorMessage).toContainText(users.lockedOutUserError)
    });

});
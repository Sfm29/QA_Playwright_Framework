import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Invalid Login', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login(
        'standard_user',
        'wrong_password'
    );

    await loginPage.verifyLoginError();

});
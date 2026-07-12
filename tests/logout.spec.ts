import { test } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { Users } from '../data/users';

test('Logout', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.open();

    await loginPage.login(
        Users.standard.username,
        Users.standard.password
    );

    await loginPage.verifyLoginSuccess();

    await inventoryPage.logout();

    await page.waitForURL('https://www.saucedemo.com/');

});
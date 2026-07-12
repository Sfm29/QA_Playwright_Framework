import { test } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CheckoutData } from '../data/checkoutData';

import { Users } from '../data/users';

test('Checkout de um produto', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.open();

    await loginPage.login(
        Users.standard.username,
        Users.standard.password
    );

    await loginPage.verifyLoginSuccess();

    await inventoryPage.addBackpackToCart();

    await inventoryPage.openCart();

    await cartPage.verifyProductInCart(
        'Sauce Labs Backpack'
    );

    await cartPage.checkout();

    await checkoutPage.fillInformation(
    CheckoutData.standardCustomer.firstName,
    CheckoutData.standardCustomer.lastName,
    CheckoutData.standardCustomer.postalCode
);

    await checkoutPage.finishOrder();

    await checkoutPage.verifyOrderCompleted();

});

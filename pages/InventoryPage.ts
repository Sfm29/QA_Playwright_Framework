import { Page } from '@playwright/test';

export class InventoryPage {

    constructor(private page: Page) {}

    async addBackpackToCart() {
        await this.page
            .locator('[data-test="add-to-cart-sauce-labs-backpack"]')
            .click();
    }

    async removeBackpack() {
        await this.page
            .locator('[data-test="remove-sauce-labs-backpack"]')
            .click();
    }

    async openCart() {
        await this.page
            .locator('[data-test="shopping-cart-link"]')
            .click();
    }
    
    async logout() {

    await this.page.locator('#react-burger-menu-btn').click();

    await this.page.locator('#logout_sidebar_link').click();

}

   

}
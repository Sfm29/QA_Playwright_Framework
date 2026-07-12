import { Page, expect } from '@playwright/test';

export class CartPage {

    constructor(private page: Page) {}

    async checkout() {
        await this.page.locator('[data-test="checkout"]').click();
    }

    async verifyProductInCart(productName: string) {
        await expect(
            this.page.getByText(productName)
        ).toBeVisible();
    }

}
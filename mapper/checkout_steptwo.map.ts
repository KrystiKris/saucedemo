import { type Locator, type Page } from '@playwright/test';

export class Checkout_Steptwo_PageMap {

    constructor(public page: Page){}

Checkout_Box(): Locator{
        return this.page.locator("//div[@data-test='payment-info-value']");
    }
}
import { expect, type Page } from '@playwright/test';

import { BasePage } from  "../base.page";
import { Checkout_Steptwo_PageMap } from "../mapper/checkout_steptwo.map";

export class Checkout_Steptwo_Page extends BasePage<Checkout_Steptwo_PageMap>{

    constructor(page: Page){
                    super(page, Checkout_Steptwo_PageMap);
                    }
                    
    async verify_Checkout() {
        const shipment = await this.map.Checkout_Box().innerText();
        console.log(`"${shipment}" is in checkouted`);

        }
    
}
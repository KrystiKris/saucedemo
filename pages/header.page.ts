import { type expect, type Page} from '@playwright/test';

import { BasePage } from  "../base.page";
import { HeaderPageMap } from  "../mapper/header.map";

export class HeaderPage extends BasePage<HeaderPageMap>{

    constructor(page: Page){
                super(page, HeaderPageMap);
                }
     async click_GoToCart_Button() {
            await this.map.GoToCart_Button().click();
        }

}

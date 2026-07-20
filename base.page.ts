import { type Browser, type BrowserType, type Page, type test } from "@playwright/test";

export abstract class BasePage<TMap>{

    protected readonly page: Page;
    public readonly map: TMap;

    constructor (page: Page, MapClass: new (page: Page) => TMap){
        this.page = page;
        this.map = new MapClass(page);
    }
}
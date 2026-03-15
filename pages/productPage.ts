import { Page, Locator } from '@playwright/test';

//POM inplementation for the product page
//this class encapsulates all locators and actions related to product functionality
export class ProductPage {
    readonly page: Page;

    //page locators
    readonly addBackPack: Locator;
    readonly cartBadge: Locator;
    readonly cartIcon: Locator
    readonly removeBackPack : Locator;

    constructor(page: Page){
        this.page= page;

        //product related locators
        this.addBackPack = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.removeBackPack = page.locator('[data-test="remove-sauce-labs-backpack"]');

        //cart related locators
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.cartIcon = page.locator('[data-test="shopping-cart-link"]');
    }

    //action methods:
    //method to add product to cart
    async addProductToCart(){
        await this.addBackPack.click();
    }

    //method to remove product from cart
    async removeProductFromCart(){
        await this.removeBackPack.click();
    }

    //add specific product to cart
    async addBackPackToCart(){
        await this.page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    }

    //add specific product
    async addBikeLightToCart(){
        await this.page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');
    }




}
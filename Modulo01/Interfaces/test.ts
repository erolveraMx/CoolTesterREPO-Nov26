import type { WebActions } from './web-actions';
import {PlaywrightHelper} from './playwright-helper';

const ui = new PlaywrightHelper();

function addToCartFlow(ui: WebActions): void {

    ui.clickElement('#add-to-cart-button');
1   
    const title = ui.getElementText('#product-title'); 
    console.log(`    --? Product title is: ${title}`);
    console.log(`    --? Product title is: ${ui.getElementText('#product-title')}`);

    const isVisible = ui.isElementVisible('#product-title');
    //console.log(`    --? Product title is visible: ${isVisible}`);
    console.log(`    --? Checkout button is visible: ${ui.isElementVisible('#checkout-button')}`);
}

addToCartFlow(new PlaywrightHelper);
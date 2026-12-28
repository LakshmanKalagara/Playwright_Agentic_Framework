import { test, expect } from '@playwright/test';

test.describe('Product discovery', () => {
  test('Browse products, sort by price, and view product details', async ({ page }) => {
    const username = page.locator('[data-test="username"]');
    const password = page.locator('[data-test="password"]');
    const loginButton = page.locator('[data-test="login-button"]');
    const productSort = page.locator('[data-test="product-sort-container"]');
    const productNames = page.locator('[data-test="inventory-item-name"]');
    const productPrices = page.locator('[data-test="inventory-item-price"]');

    // Start in a fresh browser session, then sign in with standard_user / secret_sauce.
    await page.goto('https://www.saucedemo.com');
    await username.fill('standard_user');
    await password.fill('secret_sauce');
    await loginButton.click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    await expect(productSort).toBeVisible();
    await expect(productNames).toHaveCount(6);

    // Select Price (low to high) from Sort products.
    await productSort.selectOption('lohi');
    await expect(productNames.first()).toHaveText('Sauce Labs Onesie');
    await expect(productPrices.first()).toHaveText('$7.99');
    await expect(productNames.last()).toHaveText('Sauce Labs Fleece Jacket');
    await expect(productPrices.last()).toHaveText('$49.99');

    // Select Price (high to low).
    await productSort.selectOption('hilo');
    await expect(productNames.first()).toHaveText('Sauce Labs Fleece Jacket');
    await expect(productPrices.first()).toHaveText('$49.99');
    await expect(productNames.last()).toHaveText('Sauce Labs Onesie');
    await expect(productPrices.last()).toHaveText('$7.99');

    // Select Name (A to Z), then open the Sauce Labs Backpack product details.
    await productSort.selectOption('az');
    await expect(productNames).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Onesie',
      'Test.allTheThings() T-Shirt (Red)',
    ]);
    await page.locator('[data-test="item-4-img-link"]').click();
    await expect(page).toHaveURL(/\/inventory-item\.html\?id=4$/);
    await expect(page.locator('[data-test="inventory-item-name"].large_size')).toHaveText('Sauce Labs Backpack');
    await expect(page.locator('[data-test="inventory-item-desc"]')).toHaveText(
      'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.',
    );
    await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$29.99');
    await expect(page.locator('[data-test="add-to-cart"]')).toBeVisible();
    await expect(page.locator('[data-test="back-to-products"]')).toBeVisible();

    // Click Back to products.
    await page.locator('[data-test="back-to-products"]').click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  });
});

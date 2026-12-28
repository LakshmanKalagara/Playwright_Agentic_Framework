import { test, expect } from '@playwright/test';

test.describe('Shopping cart management', () => {
  test('Add, review, remove, and continue shopping with cart items', async ({ page }) => {
    const username = page.locator('[data-test="username"]');
    const password = page.locator('[data-test="password"]');
    const loginButton = page.locator('[data-test="login-button"]');
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    const cartItemNames = page.locator('[data-test="cart-list"] [data-test="inventory-item-name"]');
    const cartItemQuantities = page.locator('[data-test="cart-list"] [data-test="item-quantity"]');

    // Start in a fresh browser session, then sign in with standard_user / secret_sauce.
    await page.goto('https://www.saucedemo.com');
    await username.fill('standard_user');
    await password.fill('secret_sauce');
    await loginButton.click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    await expect(cartLink).toHaveAccessibleName('Cart, empty');

    // Add Sauce Labs Backpack and Sauce Labs Bike Light to the cart from their product cards.
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
    await expect(page.locator('[data-test="remove-sauce-labs-bike-light"]')).toBeVisible();
    await expect(cartBadge).toHaveText('2');

    // Open the cart.
    await cartLink.click();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Your Cart');
    await expect(cartItemNames).toHaveText(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
    await expect(cartItemQuantities).toHaveText(['1', '1']);
    await expect(page.locator('[data-test="continue-shopping"]')).toBeVisible();
    await expect(page.locator('[data-test="checkout"]')).toBeVisible();

    // Remove Sauce Labs Backpack from the cart.
    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
    await expect(cartItemNames).toHaveText(['Sauce Labs Bike Light']);
    await expect(cartItemQuantities).toHaveText(['1']);
    await expect(cartBadge).toHaveText('1');

    // Click Continue Shopping.
    await page.locator('[data-test="continue-shopping"]').click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    await expect(cartBadge).toHaveText('1');
  });
});

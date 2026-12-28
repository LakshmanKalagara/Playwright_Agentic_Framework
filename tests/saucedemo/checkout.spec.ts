import { test, expect } from '@playwright/test';

test.describe('Checkout and order completion', () => {
  test('Validate checkout information and place an order', async ({ page }) => {
    const username = page.locator('[data-test="username"]');
    const password = page.locator('[data-test="password"]');
    const loginButton = page.locator('[data-test="login-button"]');
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    const firstName = page.locator('[data-test="firstName"]');
    const lastName = page.locator('[data-test="lastName"]');
    const postalCode = page.locator('[data-test="postalCode"]');
    const continueButton = page.locator('[data-test="continue"]');

    // Start in a fresh browser session, sign in with standard_user / secret_sauce, and add Sauce Labs Backpack ($29.99) to the cart.
    await page.goto('https://www.saucedemo.com');
    await username.fill('standard_user');
    await password.fill('secret_sauce');
    await loginButton.click();
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

    // Open the cart and click Checkout.
    await cartLink.click();
    await page.locator('[data-test="checkout"]').click();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Your Information');
    await expect(firstName).toBeVisible();
    await expect(lastName).toBeVisible();
    await expect(postalCode).toBeVisible();
    await expect(page.locator('[data-test="cancel"]')).toBeVisible();
    await expect(continueButton).toBeVisible();

    // Click Continue with all checkout fields empty.
    await continueButton.click();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(page.locator('[data-test="error"]')).toHaveText('Error: First Name is required');

    // Enter Taylor as First Name, Tester as Last Name, and 12345 as Zip/Postal Code, then click Continue.
    await firstName.fill('Taylor');
    await lastName.fill('Tester');
    await postalCode.fill('12345');
    await continueButton.click();
    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Overview');
    await expect(page.locator('[data-test="item-4-title-link"]')).toHaveText('Sauce Labs Backpack');
    await expect(page.locator('[data-test="payment-info-label"]')).toHaveText('Payment Information:');
    await expect(page.locator('[data-test="shipping-info-label"]')).toHaveText('Shipping Information:');
    await expect(page.locator('[data-test="subtotal-label"]')).toHaveText('Item total: $29.99');
    await expect(page.locator('[data-test="tax-label"]')).toHaveText('Tax: $2.40');
    await expect(page.locator('[data-test="total-label"]')).toHaveText('Total: $32.39');

    // Click Finish.
    await page.locator('[data-test="finish"]').click();
    await expect(page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Complete!');
    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
    await expect(page.locator('[data-test="complete-text"]')).toHaveText(
      'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
    );
    await expect(cartLink).toHaveAccessibleName('Cart, empty');
  });
});

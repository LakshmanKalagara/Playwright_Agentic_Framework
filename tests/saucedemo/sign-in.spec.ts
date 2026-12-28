import { test, expect } from '@playwright/test';

test.describe('Account sign-in', () => {
  test('Validate required credentials and sign in as a standard shopper', async ({ page }) => {
    const username = page.locator('[data-test="username"]');
    const password = page.locator('[data-test="password"]');
    const loginButton = page.locator('[data-test="login-button"]');

    // Start at the login page in a fresh browser session with no authenticated user.
    await page.goto('https://www.saucedemo.com');
    await expect(username).toBeVisible();
    await expect(password).toBeVisible();
    await expect(loginButton).toBeVisible();

    // Click Login without entering either field.
    await loginButton.click();
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username is required');

    // Enter standard_user in Username and secret_sauce in Password, then click Login.
    await username.fill('standard_user');
    await password.fill('secret_sauce');
    await loginButton.click();

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    await expect(page.locator('[data-test="item-4-img-link"]')).toBeVisible();
    await expect(page.locator('[data-test="item-0-img-link"]')).toBeVisible();
    await expect(page.locator('[data-test="item-1-img-link"]')).toBeVisible();
    await expect(page.locator('[data-test="item-5-img-link"]')).toBeVisible();
    await expect(page.locator('[data-test="item-2-img-link"]')).toBeVisible();
    await expect(page.locator('[data-test="item-3-img-link"]')).toBeVisible();
    await expect(page.locator('[data-test="shopping-cart-link"]')).toHaveAccessibleName('Cart, empty');
  });
});

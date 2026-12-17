import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
    await page.locator('[data-test="username"]').click();
    await page.locator('[data-test="username"]').fill('atandard_user');
    await page.locator('[data-test="password"]').click();
    await page.locator('[data-test="password"]').fill('tta)secret');
    await page.locator('[data-test="login-button"]').click();
    await page.locator('[data-test="error"]').click();
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await page.locator('[data-test="error"]').click();
});
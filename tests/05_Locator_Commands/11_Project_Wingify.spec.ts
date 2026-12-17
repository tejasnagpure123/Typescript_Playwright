import { test, expect, Locator } from '@playwright/test';

test('Verify  the error message in the wingify', async ({ page }) => {
    await page.goto("https://app.wingify.com/#/login");

    let username: Locator = page.locator("#login-username");
    await username.fill('dth');

    let password: Locator = page.locator("#login-password")
    await password.fill('123');

    await page.waitForTimeout(3000);

    let submitButton: Locator = page.locator("#js-login-btn")
    await submitButton.click();
    await page.waitForTimeout(3000);

    let notification = page.locator("#js-notification-box-msg")
    let errorMessageText = await notification.innerText();
    console.log(errorMessageText)

    // Assertion - Verify
    expect(errorMessageText).toContain("Your email, password, IP address or location did not match")
})
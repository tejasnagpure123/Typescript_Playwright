import { test, expect } from '@playwright/test'
test('TTA card false login', async ({ page }) => {

    await page.goto("https://app.thetestingacademy.com/playwright/ttacart/"), {
        waitUntil: 'Load'
    }

    let userName = page.getByPlaceholder('Username');
    await userName.fill("locked_out_user")

    let passWord = page.getByPlaceholder("Password");
    await passWord.fill("tta_secret")

    const loginBtn = page.getByRole('button', { name: "Login" });
    await loginBtn.click(), {
        waitUntil: 'load'
    };

    const error = page.getByRole('alert');
    await expect(error).toHaveText(
        'Epic sadface: Sorry, this user has been locked out.'
    );

    await page.waitForTimeout(3000)
})

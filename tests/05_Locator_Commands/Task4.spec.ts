import { test, expect } from '@playwright/test'
test('Verify the https://app.thetestingacademy.com/playwright/multiple_element_filter login', async ({ page }) => {

    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter"), {
        waitUntil: 'Load'
    }


    let email = page.locator("input[id='email']");
    await email.fill("tejasnagpure123@gmail.com")

    let password = page.locator("input[id='password']")
    await password.fill("admin@123")

    let submitButton = page.locator("button[type='submit']")
    await submitButton.click(), {
        waitUntil: 'Load'
    }
})
import { test, expect } from '@playwright/test'
test('Verify the error message  in the wingify login', async ({ page }) => {

    await page.goto("https://app.wingify.com/#/login"), {
        waitUntil: 'Load'
    }

    let userName = page.getByRole('textbox', { name: 'Email address' });
    await userName.fill("tejasnagpure123@gmail.com")
    let passWord = page.getByRole('textbox', { name: 'Password' })
    await passWord.fill("Admin@123")

    let submitButton = page.getByRole('button', { name: 'Sign in', exact: true })
    await submitButton.click()
    await page.pause()


})
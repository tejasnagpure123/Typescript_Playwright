import { test, expect, Locator } from '@playwright/test';

test('Test for Wingify', async ({ page }) => {
    await page.goto("https://wingify.com/free-trial/"), {
        waitUntil: 'load'
    }
    // await page.waitForTimeout(3000)
    let email = page.locator("//input[@id='free-trial-step1-email']");
    await email.fill("agafd")

    let checkbox = page.locator("//input[@id='free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox']");
    await checkbox.click(), {
        waitUntil: 'load'
    };
    await page.waitForTimeout(3000)
    let submitButton = page.locator('button[data-qa="page-su-submit"]:not(.WButton--disabled)')
    await submitButton.click(), {
        waitUntil: 'load'
    };;
    await page.waitForTimeout(3000)

    let errorMessage = page.locator("//div[text()='The email address you entered is incorrect.']");

    let error_Message = errorMessage.textContent()
    expect(error_Message).toContain("The email address you entered is incorrect.")

})
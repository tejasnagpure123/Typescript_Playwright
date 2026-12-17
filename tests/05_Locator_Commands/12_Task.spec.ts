import { test, expect, Locator } from '@playwright/test'

test('Test for: https://wingify.com/free-trial/', async ({ page }) => {
    await page.goto("https://wingify.com/free-trial/")
    await page.waitForTimeout(3000)

    let email = page.locator("#free-trial-step1-email")
    await email.fill("abc@gmail.com")

    let checkboxIAgreePolicy = page.locator("#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox")
    await checkboxIAgreePolicy.click();
    await page.waitForTimeout(3000)

    let submitButton = page.locator('button[data-qa="page-su-submit"]:not(.WButton--disabled)')
    await submitButton.click();
    await page.waitForTimeout(3000)

    let notification = page.locator(".invalid-input-group > .invalid-reason")
    let not_text = await notification.innerText()
    await expect(not_text).toContain("gmail.com doesn't look like a business domain. Please use your business email.")
})
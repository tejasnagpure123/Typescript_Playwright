import { test, expect } from '@playwright/test'

test('Verify the testing academy works', async ({ page }) => {
    await page.goto("https://amazon.com")
})
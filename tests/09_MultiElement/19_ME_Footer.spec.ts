import { test, expect, Locator } from '@playwright/test'

test('', async ({ page }) => {
    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");

    const footerLinks: Locator[] = await page.locator('footer a').all();
    console.log(footerLinks.length);

    for (const len of footerLinks) {
        console.log(len.getAttribute("href"))
    }




});
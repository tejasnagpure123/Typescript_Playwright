import { test, expect, Locator } from '@playwright/test'

test('', async ({ page }) => {
    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");

    const links = await page.locator('a.list-group-item');
    const fg = links.filter({ hasText: "Forgotten Password" });
    fg.click();

    console.log(fg.getAttribute("href"));
    await page.pause();


    const orderHistory = links.filter({ hasText: "Order History" })
});
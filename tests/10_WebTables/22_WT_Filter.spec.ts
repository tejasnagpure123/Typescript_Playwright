import { test, expect, Locator } from '@playwright/test';

test('Verify the Webtable Example 1', async ({ page }) => {
    await page.goto("https://awesomeqa.com/webtable.html");
    const helenRow = page.locator('#customers ts').filter({ hasText: "Helen Bennet" })

    const country = await helenRow.locator('td').nth(2).innerText();
    console.log(`Helen is in ${country}`)
    await expect(helenRow.locator('td').nth(2)).toHaveText('UK');

});
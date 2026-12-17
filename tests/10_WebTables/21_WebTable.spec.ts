import { test, expect, Locator } from '@playwright/test';

test('Verify the Webtable Example 1', async ({ page }) => {
    await page.goto("https://awesomeqa.com/webtable.html");
    const firstPart = "//table[@id='customers']/tbody/tr[";
    const secondPart = "]/td[";
    const thirdPart = "]";

    const rows = await page.locator("//table[@id='customers']/tbody/tr").count();
    const cols = await page.locator("//table[@id='customers']/tbody/tr[2]/td").count();

    for (let i = 2; i <= rows; i++) {
        for (let j = 1; j <= cols; j++) {
            const dynammicPath = `${firstPart}${i}${secondPart}${j}${thirdPart}`;
            const data = await page.locator(dynammicPath).innerText();

            if (data.includes('Helen Bennett')) { }
            const countryPath = `${dynammicPath}/following-sibling::td`;
            const countryText = await page.locator(countryPath).innerText()
        }
    }

});
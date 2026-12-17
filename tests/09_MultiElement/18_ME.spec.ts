import { test, expect } from '@playwright/test'

test('', async ({ page }) => {
    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter?email=tejasnagpure123%40gmail.com&password=Divaishalipak1%40#login-success");

    const rightPageLinks: string[] = await page.locator('a.list-group-item').allInnerTexts();
    console.log(rightPageLinks.length)

    for (const link of rightPageLinks) {
        console.log(link)
    }

    for (const linkText of rightPageLinks) {
        if (linkText === "Forgotten Password") {
            await page.getByText(linkText).first().click();
        }
    }


    const rightPanelLinks_All = await page.locator("a.list-group-item").all();
    for (const link of rightPanelLinks_All) {
        console.log(await link.getAttribute('href'))
    }
})
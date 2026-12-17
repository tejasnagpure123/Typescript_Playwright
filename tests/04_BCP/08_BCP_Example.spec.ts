import { chromium, Browser, BrowserContext, Page } from "@playwright/test"
async function run() {
    let browser: Browser = await chromium.launch({ headless: false })
    console.log("Browser Lanunched", browser)

    let context1: BrowserContext = await browser.newContext()
    console.log("Context launched", context1)

    let page: Page = await context1.newPage();
    console.log("Page Opened")

    await page.close()
    await context1.close()
}
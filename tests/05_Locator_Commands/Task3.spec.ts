import { test, expect, Locator } from '@playwright/test'
test('Appointment', async ({ page }) => {

    await page.goto("https://katalon-demo-cura.herokuapp.com/"), {
        waitUntil: 'Load'
    }

    let makeAppointment = page.locator("a[id='btn-make-appointment']")
    await makeAppointment.click(), {
        waitUntil: 'Load'
    }

    let userName = page.locator("input[id='txt-username']")
    await userName.fill("tejasnagpure@gmail.com")

    let password = page.locator("input[id='txt-password']")
    await password.fill("admin@13")

    let btn = page.locator("button[id='btn-login']")
    await btn.click(), {
        waitUntil: 'Load'
    };
})
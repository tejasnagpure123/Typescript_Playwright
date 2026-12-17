import { test, expect } from '@playwright/test';

test.skip('checkout with PayPal', async ({ page }) => {

})

test.only('Login as Pramod', async ({ page }) => {

})

test.fail('Wrong data is here', async ({ page }) => {

})

test.fixme('Upload a 2GB fle', async ({ page }) => {

})

test('', async ({ page }) => {
    test.slow()
    console.log(test.info().timeout)
})

test('mobile Layout', async ({ page, browserName }) => {
    test.fixme(browserName === 'webkit', 'Safari renders menu')
})
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://katalon-demo-cura.herokuapp.com/');
    await page.getByRole('link', { name: 'Make Appointment' }).click();
  
    await page.getByLabel('Username').fill('ok');
   
    await page.getByLabel('Password').fill('sdmin@a23');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Login failed! Please ensure')).toBeVisible();
});
import { test, expect } from '@playwright/test';

test('Client Work Visibility Test', async ({ page }) => {
    await page.goto('https://www.epam.com/');
    await page.click('text=Services');
    await page.click('text=Explore Our Client Work');
    const clientWorkText = await page.locator('text=Client Work');
    await expect(clientWorkText).toBeVisible();
});
import { test, expect } from '@playwright/test';

test('EPAM Client Work Navigation Test', async ({ page }) => {
    // Navigate to EPAM website
    await page.goto('https://www.epam.com/');

    // Click on "Services" from the header menu
    await page.click('text=Services');

    // Click on "Explore Our Client Work" link
    await page.click('text=Explore Our Client Work');

    // Verify that the "Client Work" text is visible on the page
    const isClientWorkVisible = await page.evaluate(() => document.body.innerText.includes('Client Work'));
    expect(isClientWorkVisible).toBe(true);
});

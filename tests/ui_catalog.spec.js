import { test, expect } from '@playwright/test';

test('Sorting of products by price (Low to High)', async ({ page }) => {
    await page.goto('https://academybugs.com/find-bugs/');

    await page.locator('#sortfield').selectOption('1');

    await expect(page).toHaveURL(/filternum=1/);
    await expect(page.locator('#sortfield')).toHaveValue('1');

    await expect(page.locator('[id^="ec_product_image_effect_"]')).not.toHaveCount(0);
});

///////////////////////////////////////////////////////////////////////

test('Product share via Pinterest', async ({ page }) => {
    await page.goto('https://academybugs.com/find-bugs/');

    await page
        .locator('[id^="ec_product_image_effect_"]')
        .first()
        .getByRole('link')
        .first()
        .click();

    await expect(page).toHaveURL(/\/store\//);

    const popupPromise = page.waitForEvent('popup');
    await page.getByRole('link', { name: 'Pinterest' }).click();
    const popup = await popupPromise;

    await popup.waitForLoadState('domcontentloaded');
    await expect(popup).toHaveURL(/pinterest\.com/);
});
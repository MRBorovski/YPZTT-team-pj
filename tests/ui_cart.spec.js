import { test, expect } from '@playwright/test';

test('Open DNK Yellow Shoes product page', async ({ page }) => {

  await page.goto('https://academybugs.com/find-bugs/');

  await page
    .locator('#ec_product_image_effect_4481370')
    .getByRole('link')
    .filter({ hasText: /^$/ })
    .click();

await expect(
  page.getByRole('heading', { name: 'DNK Yellow Shoes' })
).toBeVisible();
});

///////////////////////////////////////////////////////////////////////

test('Add Blue Tshirt to cart', async ({ page }) => {

  await page.goto('https://academybugs.com/find-bugs/');

  await page
    .locator('#ec_product_image_effect_3481370')
    .getByRole('link')
    .filter({ hasText: /^$/ })
    .click();

 await expect(
  page.getByRole('heading', { name: 'Blue Tshirt' })
).toBeVisible();

  await page.getByRole('button', { name: 'ADD TO CART' }).click();

});
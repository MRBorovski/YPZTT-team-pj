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
  // Открываем каталог
  await page.goto('https://academybugs.com/find-bugs/');

  // Открываем карточку Blue Tshirt
  await page
    .locator('#ec_product_image_effect_3481370')
    .getByRole('link')
    .filter({ hasText: /^$/ })
    .click();

  // Проверяем название товара
  await expect(
    page.getByRole('heading', { name: 'Blue Tshirt' })
  ).toBeVisible();

  // Добавляем товар в корзину
  await page.getByRole('button', { name: 'ADD TO CART' }).click();

  // Переходим в корзину
  await page.getByRole('link', { name: 'Shopping Cart (1)' }).click();

  // Проверяем наличие товара в корзине
  await expect(
    page.getByText('Blue Tshirt', { exact: true }).first()
  ).toBeVisible();
});
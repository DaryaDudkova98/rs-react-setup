import { test, expect, type Page } from '@playwright/test';

const mockProducts = [
  {
    id: 1,
    title: 'Regency Silk Shawl',
    price: 45.0,
    description: 'Fine silk shawl',
    category: "women's clothing",
    image: 'https://fakestoreapi.com',
  },
];

async function mockCatalogApi(page: Page) {
  await page.route('**/products', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockProducts),
    });
  });
}

test.describe('Mini-shop E2E flows', () => {
  test.beforeEach(async ({ page }) => {
    await mockCatalogApi(page);
    await page.goto('/');
  });

  test('adds product, updates quantity, and persists cart across navigation and reload', async ({
    page,
  }) => {
    await page.getByRole('button', { name: /Add to Cart/iu }).click();
    await expect(page.getByRole('button', { name: /Open cart/iu })).toContainText('1');

    await page.getByRole('button', { name: /Open cart/iu }).click();
    const flyout = page.getByRole('complementary');
    await flyout.getByRole('button', { name: /Increase quantity/iu }).click();
    await expect(flyout.getByText('90.00 $')).toHaveCount(2);

    await flyout.getByRole('link', { name: /View full cart/iu }).click();
    await expect(page).toHaveURL(/\/cart/u);
    await expect(page.getByRole('heading', { name: /Your Cart/iu })).toBeVisible();
    await expect(page.getByText('$90.00')).toHaveCount(2);

    await page.reload();
    await expect(page.getByText('$90.00')).toHaveCount(2);
    await expect(page.getByRole('button', { name: /Open cart/iu })).toContainText('2');
  });

  test('toggles theme and persists preference across reload', async ({ page }) => {
    const themeBtn = page.getByRole('button', { name: /Toggle theme/iu });
    await expect(themeBtn).toHaveText(/Dark theme/iu);

    await themeBtn.click();
    await expect(themeBtn).toHaveText(/Light theme/iu);
    await expect(page.locator('html')).toHaveClass(/dark/u);

    await page.reload();
    await expect(page.locator('html')).toHaveClass(/dark/u);
    await expect(themeBtn).toHaveText(/Light theme/iu);
  });
});

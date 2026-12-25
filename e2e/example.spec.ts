import { test, expect } from '@playwright/test';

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

test('app loads and shows the product catalog', async ({ page }) => {
  await page.route('**/products', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockProducts),
    });
  });

  await page.goto('/');

  await expect(page.getByRole('heading', { name: /this season's collection/iu })).toBeVisible();
  await expect(page.getByText('Regency Silk Shawl')).toBeVisible();
});

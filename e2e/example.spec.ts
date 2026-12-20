import { test, expect } from '@playwright/test';

const createMockResponse = (page: number, name = '') => ({
  info: { count: 40, pages: 2, next: null, prev: null },
  results: [
    {
      id: page * 100 + 1,
      name: name ? `${name} Sanchez` : `Character Page ${page}`,
      status: 'Alive',
      species: 'Human',
      image: 'https://rickandmortyapi.com',
      episode: ['https://rickandmortyapi.com'],
    },
  ],
});

test('app loads catalog, searches, and paginates via URL', async ({ page }) => {
  await page.route('**/api/character**', async (route) => {
    const url = new URL(route.request().url());
    const currentPage = Number(url.searchParams.get('page') ?? '1');
    const searchName = url.searchParams.get('name') ?? '';

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(createMockResponse(currentPage, searchName)),
    });
  });

  await page.goto('/');
  await expect(page).toHaveURL(/\/catalog/u);
  await expect(page.getByRole('link', { name: /character page 1/iu })).toBeVisible();

  await page.getByRole('button', { name: '2' }).click();
  await expect(page).toHaveURL(/page=2/u);
  await expect(page.getByRole('link', { name: /character page 2/iu })).toBeVisible();

  const searchInput = page.getByPlaceholder(/search characters/iu);
  await searchInput.fill('Rick');
  await page.getByRole('button', { name: /scan/iu }).click();

  await expect(page).toHaveURL(/search=Rick/u);
  await expect(page).toHaveURL(/page=1/u);
  await expect(page.getByRole('link', { name: /rick sanchez/iu })).toBeVisible();
});

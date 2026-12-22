import { test, expect, type Page } from '@playwright/test';

const createMockCharacter = (id: number, name: string) => ({
  id,
  name,
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  origin: { name: 'Earth (C-137)', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  image: 'https://rickandmortyapi.com',
  episode: ['https://rickandmortyapi.com'],
});

const createMockResponse = (page: number, name = '') => ({
  info: { count: 40, pages: 2, next: null, prev: null },
  results: [
    createMockCharacter(page * 100 + 1, name ? `${name} Sanchez` : `Character Page ${page}`),
  ],
});

async function mockCharacterApi(page: Page) {
  await page.route('**/api/character**', async (route) => {
    const url = new URL(route.request().url());
    const detailMatch = url.pathname.match(/\/api\/character\/(\d+)$/u);

    if (detailMatch) {
      const id = Number(detailMatch[1]);
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(createMockCharacter(id, `Specimen #${id}`)),
      });
      return;
    }

    const currentPage = Number(url.searchParams.get('page') ?? '1');
    const searchName = url.searchParams.get('name') ?? '';

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(createMockResponse(currentPage, searchName)),
    });
  });
}

test('app loads catalog, searches, paginates, opens detail, and navigates to about', async ({
  page,
}) => {
  await mockCharacterApi(page);

  await page.goto('/');
  await expect(page).toHaveURL(/\/catalog/u);
  await expect(page.getByRole('link', { name: /character page 1/iu })).toBeVisible();

  await page.getByRole('button', { name: '2' }).click();
  await expect(page).toHaveURL(/page=2/u);
  await expect(page.getByRole('link', { name: /character page 2/iu })).toBeVisible();

  await page.getByRole('link', { name: /character page 2/iu }).click();
  await expect(page).toHaveURL(/\/catalog\/201\?page=2/u);
  await expect(page.getByRole('heading', { name: /specimen #201/iu })).toBeVisible();

  await page.getByRole('button', { name: /close dossier/iu }).click();
  await expect(page).toHaveURL(/\/catalog\?page=2$/u);
  await expect(page.getByRole('complementary', { name: /character dossier/iu })).toBeHidden();

  const searchInput = page.getByPlaceholder(/search characters/iu);
  await searchInput.fill('Rick');
  await page.getByRole('button', { name: /scan/iu }).click();

  await expect(page).toHaveURL(/search=Rick/u);
  await expect(page).toHaveURL(/page=1/u);
  await expect(page.getByRole('link', { name: /rick sanchez/iu })).toBeVisible();

  await page.getByRole('link', { name: /^about$/iu }).click();
  await expect(page).toHaveURL(/\/about$/u);
  await expect(page.getByRole('heading', { name: /darya dudkova/iu })).toBeVisible();

  const courseLink = page.getByRole('link', { name: /rs school react course/iu });
  await expect(courseLink).toBeVisible();
  await expect(courseLink).toHaveAttribute('target', '_blank');
});

test('unknown route renders 404 page and links back to catalog', async ({ page }) => {
  await mockCharacterApi(page);

  await page.goto('/non-existent-portal');
  await expect(page.getByRole('heading', { name: /character not found/iu })).toBeVisible();

  await page.getByRole('link', { name: /back to catalog/iu }).click();
  await expect(page).toHaveURL(/\/catalog\?page=1$/u);
  await expect(page.getByRole('link', { name: /character page 1/iu })).toBeVisible();
});

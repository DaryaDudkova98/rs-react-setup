import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { vi } from 'vitest';
import type { Character, CharacterListResponse } from '../api/types';
import { About } from '../pages/About/About';
import { CatalogLayout } from '../pages/Catalog/CatalogLayout';
import { List } from '../pages/Catalog/List';

const createCharacter = (id: number, name: string, status: Character['status']): Character => ({
  id,
  name,
  status,
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth (C-137)', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  image: `https://rickandmortyapi.com{id}.jpeg`,
  episode: ['https://rickandmortyapi.com'],
  url: '',
  created: '',
});

const mockListResponse: CharacterListResponse = {
  info: { count: 40, pages: 2, next: null, prev: null },
  results: [
    createCharacter(1, 'Rick Sanchez', 'Alive'),
    createCharacter(2, 'Adjudicator Rick', 'Dead'),
    createCharacter(3, 'Alien Rick', 'unknown'),
  ],
};

const mockJsonResponse = (data: unknown): Response =>
  ({ ok: true, json: () => Promise.resolve(data) }) as Response;

function renderCatalog(initialEntry = '/catalog') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/catalog" element={<CatalogLayout />}>
          <Route index element={<List />} />
          <Route path=":id" element={<List />} />
        </Route>
        <Route path="/about" element={<About />} />
      </Routes>
    </MemoryRouter>,
  );
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Catalog List and Pagination', () => {
  it('renders characters and handles pagination', async () => {
    const user = userEvent.setup();
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(mockJsonResponse(mockListResponse));

    renderCatalog('/catalog/1?page=1');

    expect((await screen.findAllByText('Adjudicator Rick')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('Alien Rick').length).toBeGreaterThan(0);

    const selectedLinks = screen.getAllByRole('link', { name: /rick sanchez/iu });
    expect(selectedLinks[0]).toHaveClass('catalog__card--selected');

    await user.click(screen.getAllByRole('button', { name: '2' })[0]);
    expect(fetchSpy).toHaveBeenLastCalledWith(expect.stringContaining('page=2'));
  }, 15000);
});

describe('Catalog Search, Error, and About', () => {
  it('handles search and clears search query', async () => {
    const user = userEvent.setup();
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(mockJsonResponse(mockListResponse));

    renderCatalog('/catalog?page=1');

    const input = (await screen.findAllByPlaceholderText(/search characters/iu))[0];
    await user.type(input, 'Morty');
    await user.click(screen.getAllByRole('button', { name: /scan/iu })[0]);
    expect(fetchSpy).toHaveBeenLastCalledWith(expect.stringContaining('name=Morty'));

    const freshInput = (await screen.findAllByPlaceholderText(/search characters/iu))[0];
    await user.clear(freshInput);
    await user.click(screen.getAllByRole('button', { name: /scan/iu })[0]);
    expect(fetchSpy).toHaveBeenLastCalledWith(expect.not.stringContaining('name='));
  }, 15000);

  it('renders Nothing found under search when API fails and resets search', async () => {
    const user = userEvent.setup();
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue({ ok: false, status: 404 } as Response);

    const { unmount } = renderCatalog('/catalog?search=zzzz');
    const emptyMessages = await screen.findAllByText(/nothing found/iu);
    expect(emptyMessages.length).toBeGreaterThan(0);
    expect(screen.getAllByPlaceholderText(/search characters/iu).length).toBeGreaterThan(0);

    await user.click(screen.getAllByRole('button', { name: /reset search/iu })[0]);
    expect(fetchSpy).toHaveBeenLastCalledWith(expect.not.stringContaining('name='));
    unmount();

    renderCatalog('/about');
    expect(screen.getByRole('heading', { name: /darya dudkova/iu })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /rs school react course/iu })).toHaveAttribute(
      'href',
      'https://rs.school/courses/reactjs',
    );
  });
});

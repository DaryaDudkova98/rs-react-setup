import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { vi } from 'vitest';
import type { Character } from '../api/types';
import { Detail } from '../pages/Catalog/Detail';

const createCharacter = (status: Character['status']): Character => ({
  id: 1,
  name: 'Rick Sanchez',
  status,
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth (C-137)', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  image: 'https://rickandmortyapi.com',
  episode: ['https://rickandmortyapi.com'],
  url: '',
  created: '',
});

const mockJsonResponse = (data: unknown): Response =>
  ({ ok: true, json: () => Promise.resolve(data) }) as Response;

function LocationDisplay() {
  const { pathname, search } = useLocation();
  return <div data-testid="location">{`${pathname}${search}`}</div>;
}

function renderDetail(initialEntry = '/catalog/1?page=2&search=rick') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <LocationDisplay />
      <Routes>
        <Route
          path="/catalog"
          element={
            <div>
              Catalog List
              <Outlet />
            </div>
          }
        >
          <Route path=":id" element={<Detail />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Detail loading and data rendering', () => {
  it('shows loading spinner while fetching and renders character data after resolve', async () => {
    let resolveFetch!: (value: Response) => void;
    const pendingFetch = new Promise<Response>((resolve) => {
      resolveFetch = resolve;
    });

    vi.spyOn(globalThis, 'fetch').mockReturnValue(pendingFetch);
    renderDetail('/catalog/1?page=2&search=rick');

    expect(screen.getByRole('status')).toHaveTextContent(/scanning specimen/iu);

    resolveFetch(mockJsonResponse(createCharacter('Alive')));

    expect(await screen.findByRole('heading', { name: /rick sanchez/iu })).toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    expect(screen.getByText('Earth (C-137)')).toBeInTheDocument();
  });
});

describe('Detail statuses, closing, and errors', () => {
  it('renders Dead and unknown statuses and closes dossier keeping query params', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(mockJsonResponse(createCharacter('Dead')))
      .mockResolvedValueOnce(mockJsonResponse(createCharacter('unknown')));

    const { unmount } = renderDetail('/catalog/1?page=3');
    expect(await screen.findByText('Dead')).toBeInTheDocument();
    unmount();

    renderDetail('/catalog/1?page=4&search=morty');
    expect(await screen.findByText('unknown')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /close dossier/iu }));
    expect(screen.getByTestId('location')).toHaveTextContent('/catalog?page=4&search=morty');
  });

  it('renders NotFound inside dossier when character request fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: false, status: 404 } as Response);
    renderDetail('/catalog/999');

    expect(
      await screen.findByRole('heading', { name: /character not found/iu }),
    ).toBeInTheDocument();
  });
});

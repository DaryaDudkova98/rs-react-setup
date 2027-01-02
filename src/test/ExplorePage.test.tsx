import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ExplorePage } from '../pages/ExplorePage';
import { useSearchStore } from '../store/searchStore';

function renderPage() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <ExplorePage />
    </QueryClientProvider>,
  );
}

const successResponse = (overrides?: Partial<{ total_count: number; items: unknown[] }>) => ({
  ok: true,
  json: () =>
    Promise.resolve({
      total_count: 1,
      incomplete_results: false,
      items: [{ id: 1, login: 'octocat', avatar_url: 'a', html_url: 'u' }],
      ...overrides,
    }),
});

afterEach(() => {
  vi.unstubAllGlobals();
  useSearchStore.setState({
    type: 'users',
    query: '',
    page: 1,
    perPage: 10,
    selectedItem: null,
    isDetailOpen: false,
  });
});

describe('ExplorePage states', () => {
  it('shows spinner while loading', () => {
    useSearchStore.setState({ query: 'react' });
    vi.stubGlobal('fetch', vi.fn().mockReturnValue(new Promise(() => {})));
    renderPage();
    expect(screen.getByLabelText('Loading')).toBeInTheDocument();
  });

  it('shows error on failure', async () => {
    useSearchStore.setState({ query: 'react' });
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));
    renderPage();
    expect(
      await screen.findByText('GitHub server is unavailable. Try again later.'),
    ).toBeInTheDocument();
  });

  it('shows results on success', async () => {
    useSearchStore.setState({ query: 'react' });
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(successResponse()));
    renderPage();
    await waitFor(() => expect(screen.getByText('octocat')).toBeInTheDocument());
  });

  it('shows empty state when no results', async () => {
    useSearchStore.setState({ query: 'nothing' });
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(successResponse({ total_count: 0, items: [] })),
    );
    renderPage();
    expect(await screen.findByText('Nothing found. Try a different query.')).toBeInTheDocument();
  });
});

describe('ExplorePage interactions', () => {
  it('retries request on Retry click', async () => {
    useSearchStore.setState({ query: 'react' });
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, status: 500 })
      .mockResolvedValueOnce(successResponse());
    vi.stubGlobal('fetch', fetchMock);

    renderPage();
    const retry = await screen.findByText('Retry');
    fireEvent.click(retry);
    await waitFor(() => expect(screen.getByText('octocat')).toBeInTheDocument());
  });

  it('navigates pages via Next/Prev', async () => {
    useSearchStore.setState({ query: 'react', page: 1, perPage: 10 });
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        successResponse({
          total_count: 25,
          items: Array.from({ length: 10 }, (_, i) => ({
            id: i + 1,
            login: `user${i + 1}`,
            avatar_url: 'a',
            html_url: 'u',
          })),
        }),
      ),
    );

    renderPage();
    await waitFor(() => expect(screen.getByText('user1')).toBeInTheDocument());

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    await waitFor(() => expect(useSearchStore.getState().page).toBe(2));

    fireEvent.click(screen.getByRole('button', { name: 'Prev' }));
    await waitFor(() => expect(useSearchStore.getState().page).toBe(1));
  });
});

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { DetailModal } from '../components/DetailModal/DetailModal';
import { useSearchStore } from '../store/searchStore';

function renderModal() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <DetailModal />
    </QueryClientProvider>,
  );
}

const userResponse = {
  ok: true,
  status: 200,
  json: () =>
    Promise.resolve({
      id: 1,
      login: 'octocat',
      avatar_url: 'a',
      html_url: 'u',
      name: 'Octo',
      bio: null,
      company: null,
      location: null,
      followers: 1,
      following: 2,
      public_repos: 3,
    }),
};

beforeEach(() => {
  HTMLDialogElement.prototype.showModal = vi.fn(function (this: HTMLDialogElement) {
    this.open = true;
  });
  HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
    this.open = false;
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
  useSearchStore.setState({ selectedItem: null, isDetailOpen: false });
});

describe('DetailModal states', () => {
  it('renders dialog closed when no item', () => {
    const { container } = renderModal();
    const dialog = container.querySelector('dialog');
    expect(dialog?.open).toBe(false);
  });

  it('shows spinner while loading user', () => {
    useSearchStore.setState({
      selectedItem: { type: 'user', username: 'octocat' },
      isDetailOpen: true,
    });
    vi.stubGlobal('fetch', vi.fn().mockReturnValue(new Promise(() => {})));
    renderModal();
    expect(screen.getByLabelText('Loading')).toBeInTheDocument();
  });

  it('shows user details on success', async () => {
    useSearchStore.setState({
      selectedItem: { type: 'user', username: 'octocat' },
      isDetailOpen: true,
    });
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(userResponse));
    renderModal();
    expect(await screen.findByText('Octo')).toBeInTheDocument();
  });

  it('shows Not found on 404', async () => {
    useSearchStore.setState({
      selectedItem: { type: 'user', username: 'ghost' },
      isDetailOpen: true,
    });
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }));
    renderModal();
    expect(await screen.findByText('Not found.')).toBeInTheDocument();
  });

  it('shows server error on 500', async () => {
    useSearchStore.setState({
      selectedItem: { type: 'repo', owner: 'octo', name: 'repo' },
      isDetailOpen: true,
    });
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));
    renderModal();
    expect(
      await screen.findByText('GitHub server is unavailable. Try again later.'),
    ).toBeInTheDocument();
  });
});

describe('DetailModal loading', () => {
  it('does not render detail content when loading', () => {
    useSearchStore.setState({
      selectedItem: { type: 'user', username: 'octocat' },
      isDetailOpen: true,
    });
    vi.stubGlobal('fetch', vi.fn().mockReturnValue(new Promise(() => {})));
    renderModal();
    expect(screen.getByLabelText('Loading')).toBeInTheDocument();
    expect(screen.queryByText('Followers')).not.toBeInTheDocument();
  });
});

describe('DetailModal interactions', () => {
  it('closes on close button click', async () => {
    useSearchStore.setState({
      selectedItem: { type: 'user', username: 'octocat' },
      isDetailOpen: true,
    });
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(userResponse));
    renderModal();
    const close = await screen.findByRole('button', { name: 'Close' });
    fireEvent.click(close);
    expect(useSearchStore.getState().isDetailOpen).toBe(false);
    expect(useSearchStore.getState().selectedItem).toBeNull();
  });

  it('closes on Escape (dialog cancel)', async () => {
    useSearchStore.setState({
      selectedItem: { type: 'user', username: 'octocat' },
      isDetailOpen: true,
    });
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(userResponse));
    renderModal();
    const dialog = await screen.findByRole('dialog');
    fireEvent(dialog, new Event('cancel'));
    expect(useSearchStore.getState().isDetailOpen).toBe(false);
  });

  it('closes dialog when isDetailOpen becomes false', async () => {
    useSearchStore.setState({
      selectedItem: { type: 'user', username: 'octocat' },
      isDetailOpen: true,
    });
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(userResponse));
    renderModal();
    await screen.findByRole('dialog');
    useSearchStore.setState({ isDetailOpen: false });
    await waitFor(() => expect(HTMLDialogElement.prototype.close).toHaveBeenCalled());
  });
});

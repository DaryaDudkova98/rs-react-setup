import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useProducts } from '../hooks/useProducts';

beforeEach(() => {
  vi.restoreAllMocks();
});

describe('useProducts success and HTTP errors', () => {
  it('loads products successfully', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve([
          { id: 1, title: 'Pearl Necklace', price: 90, category: 'jewelry', image: '/p.png' },
        ]),
    } as Response);

    const { result } = renderHook(() => useProducts());
    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.products).toHaveLength(1);
    expect(result.current.error).toBeNull();
  });

  it('handles HTTP error response', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({ ok: false, status: 500 } as Response);

    const { result } = renderHook(() => useProducts());
    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toBeTruthy();
    expect(result.current.products).toHaveLength(0);
  });
});

describe('useProducts edge cases', () => {
  it('handles non-Error rejection gracefully', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce('Server unavailable');

    const { result } = renderHook(() => useProducts());
    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toBe('Unknown error');
  });

  it('ignores AbortError when unmounted before fetch resolves', async () => {
    let rejectFetch!: (reason?: unknown) => void;
    vi.spyOn(globalThis, 'fetch').mockImplementationOnce(
      () =>
        new Promise<Response>((_, reject) => {
          rejectFetch = reject;
        }),
    );

    const { unmount } = renderHook(() => useProducts());
    unmount();
    rejectFetch(new DOMException('The operation was aborted', 'AbortError'));
    await Promise.resolve();
  });
});

import { describe, it, expect, vi, afterEach } from 'vitest';
import { searchGithub } from '../api/github';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('searchGithub', () => {
  it('returns data on ok response', async () => {
    const mock = { total_count: 1, incomplete_results: false, items: [{ id: 1 }] };
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve(mock) }),
    );

    const res = await searchGithub('users', 'react', 1, 10);
    expect(res).toEqual(mock);
    expect(fetch).toHaveBeenCalledWith(
      'https://api.github.com/search/users?q=react&page=1&per_page=10',
      expect.any(Object),
    );
  });

  it('throws on non-ok response', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 403 }));
    await expect(searchGithub('repos', 'x', 1, 10)).rejects.toThrow('GitHub API error: 403');
  });
});

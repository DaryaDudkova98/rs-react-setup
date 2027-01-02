import { describe, it, expect, vi, afterEach } from 'vitest';
import { searchGithub, getUser, getRepo, getUserRepos } from '../api/github';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('searchGithub', () => {
  it('returns data on ok response (users)', async () => {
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

  it('returns data on ok response (repos → repositories path)', async () => {
    const mock = { total_count: 1, incomplete_results: false, items: [{ id: 2 }] };
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve(mock) }),
    );

    const res = await searchGithub('repos', 'react', 2, 20);
    expect(res).toEqual(mock);
    expect(fetch).toHaveBeenCalledWith(
      'https://api.github.com/search/repositories?q=react&page=2&per_page=20',
      expect.any(Object),
    );
  });

  it('throws on non-ok response', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 403 }));
    await expect(searchGithub('repos', 'x', 1, 10)).rejects.toThrow('GitHub API error: 403');
  });
});

describe('user API', () => {
  it('getUser returns user detail', async () => {
    const mock = { id: 1, login: 'octocat' };
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, status: 200, json: () => Promise.resolve(mock) }),
    );
    const user = await getUser('octocat');
    expect(user).toEqual(mock);
    expect(fetch).toHaveBeenCalledWith('https://api.github.com/users/octocat', expect.any(Object));
  });

  it('getUser throws Not found on 404', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }));
    await expect(getUser('ghost')).rejects.toThrow('Not found');
  });

  it('getUser throws API error on non-ok (500)', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));
    await expect(getUser('octocat')).rejects.toThrow('GitHub API error: 500');
  });

  it('getUserRepos returns list', async () => {
    const mock = [{ id: 1, name: 'repo', stargazers_count: 5 }];
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, status: 200, json: () => Promise.resolve(mock) }),
    );
    const repos = await getUserRepos('octocat');
    expect(repos).toEqual(mock);
    expect(fetch).toHaveBeenCalledWith(
      'https://api.github.com/users/octocat/repos?per_page=100',
      expect.any(Object),
    );
  });
});

describe('repo API', () => {
  it('getRepo returns repo detail', async () => {
    const mock = { id: 2, full_name: 'octo/repo' };
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, status: 200, json: () => Promise.resolve(mock) }),
    );
    const repo = await getRepo('octo', 'repo');
    expect(repo).toEqual(mock);
    expect(fetch).toHaveBeenCalledWith(
      'https://api.github.com/repos/octo/repo',
      expect.any(Object),
    );
  });

  it('getRepo throws Not found on 404', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }));
    await expect(getRepo('octo', 'nope')).rejects.toThrow('Not found');
  });
});

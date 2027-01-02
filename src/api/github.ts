export type SearchType = 'users' | 'repos';

export interface GitHubUser {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
}

export interface GitHubRepo {
  id: number;
  full_name: string;
  description: string | null;
  stargazers_count: number;
  html_url: string;
  owner: {
    login: string;
  };
  name: string;
}

export interface SearchResponse<T> {
  total_count: number;
  incomplete_results: boolean;
  items: T[];
}

export interface GitHubUserDetail {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
  name: string | null;
  bio: string | null;
  company: string | null;
  location: string | null;
  followers: number;
  following: number;
  public_repos: number;
}

export interface GitHubRepoDetail {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  owner: {
    login: string;
    avatar_url: string;
  };
}

export interface GitHubUserRepo {
  id: number;
  name: string;
  stargazers_count: number;
}

export type ApiError = Error & { status?: number };

function makeApiError(message: string, status?: number): ApiError {
  return Object.assign(new Error(message), { status });
}

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers: { Accept: 'application/vnd.github+json' },
  });
  if (!res.ok) {
    throw makeApiError(
      res.status === 404 ? 'Not found' : `GitHub API error: ${res.status}`,
      res.status,
    );
  }
  return (await res.json()) as T;
}

const SEARCH_PATH: Record<SearchType, string> = {
  users: 'users',
  repos: 'repositories',
};

export async function searchGithub<T>(
  type: SearchType,
  query: string,
  page: number,
  perPage: number,
): Promise<SearchResponse<T>> {
  const params = new URLSearchParams({
    q: query,
    page: String(page),
    per_page: String(perPage),
  });
  const res = await fetch(
    `https://api.github.com/search/${SEARCH_PATH[type]}?${params.toString()}`,
    {
      headers: { Accept: 'application/vnd.github+json' },
    },
  );
  if (!res.ok) {
    throw makeApiError(`GitHub API error: ${res.status}`, res.status);
  }
  return (await res.json()) as SearchResponse<T>;
}

export function getUser(username: string): Promise<GitHubUserDetail> {
  return fetchJson<GitHubUserDetail>(
    `https://api.github.com/users/${encodeURIComponent(username)}`,
  );
}

export function getRepo(owner: string, name: string): Promise<GitHubRepoDetail> {
  return fetchJson<GitHubRepoDetail>(
    `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(name)}`,
  );
}

export function getUserRepos(username: string): Promise<GitHubUserRepo[]> {
  return fetchJson<GitHubUserRepo[]>(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100`,
  );
}

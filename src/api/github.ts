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
}

export interface SearchResponse<T> {
  total_count: number;
  incomplete_results: boolean;
  items: T[];
}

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
  const res = await fetch(`https://api.github.com/search/${type}?${params.toString()}`, {
    headers: { Accept: 'application/vnd.github+json' },
  });
  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status}`);
  }
  return (await res.json()) as SearchResponse<T>;
}

// src/api/github.ts (заготовка)
import { useQuery } from '@tanstack/react-query';

export function useRepoSearch(query: string) {
  return useQuery({
    queryKey: ['repos', query],
    queryFn: async () => {
      const res = await fetch(
        `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}`,
      );
      if (!res.ok) throw new Error('GitHub API error');
      return res.json();
    },
    enabled: query.length > 0,
  });
}

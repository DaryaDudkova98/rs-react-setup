// src/config/queryClient.ts
import { QueryClient } from '@tanstack/react-query';
import { CACHE_TTL_MS } from './query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: CACHE_TTL_MS,
    },
  },
});

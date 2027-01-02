import { create } from 'zustand';

export type SearchType = 'users' | 'repos';

interface SearchState {
  type: SearchType;
  query: string;
  page: number;
  perPage: number;
  setType: (type: SearchType) => void;
  setQuery: (query: string) => void;
  setPage: (page: number) => void;
  setPerPage: (perPage: number) => void;
  resetPage: () => void;
}

export const useSearchStore = create<SearchState>()((set) => ({
  type: 'users',
  query: '',
  page: 1,
  perPage: 10,
  setType: (type) => set({ type, page: 1 }),
  setQuery: (query) => set({ query, page: 1 }),
  setPage: (page) => set({ page }),
  setPerPage: (perPage) => set({ perPage, page: 1 }),
  resetPage: () => set({ page: 1 }),
}));

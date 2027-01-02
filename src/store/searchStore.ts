import { create } from 'zustand';

export type SearchType = 'users' | 'repos';

export type SelectedItem =
  | { type: 'user'; username: string }
  | { type: 'repo'; owner: string; name: string };

interface SearchState {
  type: SearchType;
  query: string;
  page: number;
  perPage: number;

  selectedItem: SelectedItem | null;
  isDetailOpen: boolean;

  setType: (type: SearchType) => void;
  setQuery: (query: string) => void;
  setPage: (page: number) => void;
  setPerPage: (perPage: number) => void;
  resetPage: () => void;

  openDetail: (item: SelectedItem) => void;
  closeDetail: () => void;
}

export const useSearchStore = create<SearchState>()((set) => ({
  type: 'users',
  query: '',
  page: 1,
  perPage: 10,

  selectedItem: null,
  isDetailOpen: false,

  setType: (type) => set({ type, page: 1 }),
  setQuery: (query) => set({ query, page: 1 }),
  setPage: (page) => set({ page }),
  setPerPage: (perPage) => set({ perPage, page: 1 }),
  resetPage: () => set({ page: 1 }),

  openDetail: (item) => set({ selectedItem: item, isDetailOpen: true }),
  closeDetail: () => set({ selectedItem: null, isDetailOpen: false }),
}));

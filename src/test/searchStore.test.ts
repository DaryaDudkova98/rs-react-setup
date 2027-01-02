import { describe, it, expect, beforeEach } from 'vitest';
import { useSearchStore } from '../store/searchStore';

describe('searchStore', () => {
  beforeEach(() => {
    useSearchStore.setState({ type: 'users', query: '', page: 1, perPage: 10 });
  });

  it('setType changes type and resets page', () => {
    useSearchStore.setState({ page: 3 });
    useSearchStore.getState().setType('repos');
    expect(useSearchStore.getState().type).toBe('repos');
    expect(useSearchStore.getState().page).toBe(1);
  });

  it('setQuery changes query and resets page', () => {
    useSearchStore.setState({ page: 2 });
    useSearchStore.getState().setQuery('react');
    expect(useSearchStore.getState().query).toBe('react');
    expect(useSearchStore.getState().page).toBe(1);
  });

  it('setPerPage changes perPage and resets page', () => {
    useSearchStore.setState({ page: 4 });
    useSearchStore.getState().setPerPage(30);
    expect(useSearchStore.getState().perPage).toBe(30);
    expect(useSearchStore.getState().page).toBe(1);
  });

  it('setPage sets page', () => {
    useSearchStore.getState().setPage(5);
    expect(useSearchStore.getState().page).toBe(5);
  });

  it('resetPage resets page to 1', () => {
    useSearchStore.setState({ page: 7 });
    useSearchStore.getState().resetPage();
    expect(useSearchStore.getState().page).toBe(1);
  });
});

import { describe, it, expect, beforeEach } from 'vitest';
import { useSearchStore } from '../store/searchStore';

beforeEach(() => {
  useSearchStore.setState({
    type: 'users',
    query: '',
    page: 1,
    perPage: 10,
    selectedItem: null,
    isDetailOpen: false,
  });
});

describe('searchStore search', () => {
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

describe('searchStore detail', () => {
  it('openDetail sets selectedItem and isDetailOpen', () => {
    useSearchStore.getState().openDetail({ type: 'user', username: 'octocat' });
    expect(useSearchStore.getState().selectedItem).toEqual({ type: 'user', username: 'octocat' });
    expect(useSearchStore.getState().isDetailOpen).toBe(true);
  });

  it('openDetail supports repo item', () => {
    useSearchStore.getState().openDetail({ type: 'repo', owner: 'octo', name: 'repo' });
    expect(useSearchStore.getState().selectedItem).toEqual({
      type: 'repo',
      owner: 'octo',
      name: 'repo',
    });
  });

  it('closeDetail resets selectedItem and isDetailOpen', () => {
    useSearchStore.getState().openDetail({ type: 'user', username: 'octocat' });
    useSearchStore.getState().closeDetail();
    expect(useSearchStore.getState().selectedItem).toBeNull();
    expect(useSearchStore.getState().isDetailOpen).toBe(false);
  });
});

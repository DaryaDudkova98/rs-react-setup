import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SearchBar } from '../components/SearchBar/SearchBar';
import { useSearchStore } from '../store/searchStore';

beforeEach(() => {
  useSearchStore.setState({ type: 'users', query: '', page: 1, perPage: 10 });
});

describe('SearchBar', () => {
  it('submits query on button click', () => {
    render(<SearchBar />);
    fireEvent.change(screen.getByLabelText('Search query'), { target: { value: ' react ' } });
    fireEvent.click(screen.getByRole('button', { name: 'Submit search' }));
    expect(useSearchStore.getState().query).toBe('react');
  });

  it('changes type and perPage', () => {
    render(<SearchBar />);
    fireEvent.click(screen.getByLabelText('Search type'));
    fireEvent.click(screen.getByText('Repositories'));
    expect(useSearchStore.getState().type).toBe('repos');

    fireEvent.click(screen.getByLabelText('Items per page'));
    fireEvent.click(screen.getByText('20 page'));
    expect(useSearchStore.getState().perPage).toBe(20);
  });
});

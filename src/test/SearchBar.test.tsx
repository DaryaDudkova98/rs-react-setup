import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { SearchBar } from '../features/SearchBar';
import { useSearchContext } from '../shared/context/SearchContext';

vi.mock('../shared/context/SearchContext', () => ({
  useSearchContext: vi.fn(),
}));

describe('SearchBar', () => {
  it('updates city input and calls search on submit', () => {
    const mockSetCity = vi.fn();
    const mockSearch = vi.fn();

    vi.mocked(useSearchContext).mockReturnValue({
      city: '',
      setCity: mockSetCity,
      submittedCity: '',
      units: 'metric',
      setUnits: vi.fn(),
      candidates: [],
      selected: null,
      selectCandidate: vi.fn(),
      search: mockSearch,
      isLoading: false,
      error: null,
      weather: null,
      hourly: [],
      location: null,
    });

    render(<SearchBar />);

    const input = screen.getByPlaceholderText(/enter your name of city/iu);
    fireEvent.change(input, { target: { value: 'Paris' } });
    expect(mockSetCity).toHaveBeenCalledWith('Paris');

    const searchBtn = screen.getByRole('button', { name: /search/iu });
    fireEvent.click(searchBtn);

    expect(mockSearch).toHaveBeenCalled();
  });
});

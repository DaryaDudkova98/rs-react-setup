import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { SavedLocationCard } from '../features/SavedLocations/SavedLocationCard';
import { useSavedLocations } from '../features/SavedLocations/SavedLocationsContext';
import type { SavedLocation } from '../features/SavedLocations/savedLocationsReducer';
import * as api from '../shared/api/weatherApi';

vi.mock('../features/SavedLocations/SavedLocationsContext', () => ({
  useSavedLocations: vi.fn(),
}));

vi.mock('../shared/api/weatherApi', () => ({
  fetchWeather: vi.fn(),
}));

const mockLocation: SavedLocation = {
  id: '1',
  name: 'London',
  latitude: 51.5,
  longitude: -0.1,
  units: 'metric',
  status: 'idle',
  weather: {
    temperature: { value: 20, unit: 'C' },
    code: 0,
    fetchedAt: Date.now(),
  },
};

describe('SavedLocationCard - actions', () => {
  it('renders location info and calls dispatch on remove', () => {
    const mockDispatch = vi.fn();
    vi.mocked(useSavedLocations).mockReturnValue({
      locations: [],
      dispatch: mockDispatch,
    });

    render(<SavedLocationCard location={mockLocation} />);

    expect(screen.getByText('London')).toBeInTheDocument();
    expect(screen.getByText('20°C')).toBeInTheDocument();

    const removeBtn = screen.getByRole('button', { name: /remove location/iu });
    fireEvent.click(removeBtn);

    expect(mockDispatch).toHaveBeenCalledWith({
      type: 'REMOVE_LOCATION',
      payload: '1',
    });
  });

  it('calls dispatch on refetch', () => {
    const mockDispatch = vi.fn();
    vi.mocked(useSavedLocations).mockReturnValue({
      locations: [],
      dispatch: mockDispatch,
    });

    render(<SavedLocationCard location={mockLocation} />);

    const refetchBtn = screen.getByText('↻');
    fireEvent.click(refetchBtn);

    expect(mockDispatch).toHaveBeenCalledWith({
      type: 'START_REFETCH',
      payload: '1',
    });
  });
});

describe('SavedLocationCard - API integration', () => {
  it('fetches weather when status is loading', async () => {
    const mockDispatch = vi.fn();
    vi.mocked(useSavedLocations).mockReturnValue({
      locations: [],
      dispatch: mockDispatch,
    });

    vi.mocked(api.fetchWeather).mockResolvedValue({
      temperature: 15,
      weathercode: 1,
      windspeed: 10,
      time: '2026-12-13T12:00',
    });

    const loadingLocation = { ...mockLocation, status: 'loading' as const };
    render(<SavedLocationCard location={loadingLocation} />);

    await waitFor(() => {
      expect(api.fetchWeather).toHaveBeenCalledWith(51.5, -0.1, 'metric', expect.any(AbortSignal));
      expect(mockDispatch).toHaveBeenCalledWith({
        type: 'FINISH_REFETCH',
        payload: expect.objectContaining({
          id: '1',
          status: 'success',
          weather: expect.objectContaining({
            temperature: { value: 15, unit: 'C' },
          }),
        }),
      });
    });
  });
});

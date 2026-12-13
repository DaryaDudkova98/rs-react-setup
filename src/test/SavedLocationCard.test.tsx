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
  weather: { tempC: 20, code: 0, fetchedAt: Date.now() }
};

describe('SavedLocationCard', () => {
  it('renders location info and calls dispatch on remove', () => {
    const mockDispatch = vi.fn();
    (useSavedLocations as any).mockReturnValue({ locations: [], dispatch: mockDispatch });

    render(<SavedLocationCard location={mockLocation} />);

    expect(screen.getByText('London')).toBeInTheDocument();
    expect(screen.getByText('20°')).toBeInTheDocument();

    const removeBtn = screen.getByRole('button', { name: /remove location/i });
    fireEvent.click(removeBtn);

    expect(mockDispatch).toHaveBeenCalledWith({
      type: 'REMOVE_LOCATION',
      payload: '1',
    });
  });

  it('calls dispatch on refetch', () => {
    const mockDispatch = vi.fn();
    (useSavedLocations as any).mockReturnValue({ locations: [], dispatch: mockDispatch });
    
    render(<SavedLocationCard location={mockLocation} />);
    
    const refetchBtn = screen.getByText('↻');
    fireEvent.click(refetchBtn);
    
    expect(mockDispatch).toHaveBeenCalledWith({
      type: 'START_REFETCH',
      payload: '1',
    });
  });

  it('fetches weather when status is loading', async () => {
    const mockDispatch = vi.fn();
    (useSavedLocations as any).mockReturnValue({ locations: [], dispatch: mockDispatch });
    
    (api.fetchWeather as any).mockResolvedValue({ temperature: 15, weathercode: 1, windspeed: 10 });

    const loadingLocation = { ...mockLocation, status: 'loading' as const };
    render(<SavedLocationCard location={loadingLocation} />);

    await waitFor(() => {
      expect(api.fetchWeather).toHaveBeenCalledWith(51.5, -0.1, 'metric', expect.any(AbortSignal));
      expect(mockDispatch).toHaveBeenCalledWith({
        type: 'FINISH_REFETCH',
        payload: expect.objectContaining({
          id: '1',
          status: 'success',
        }),
      });
    });
  });
});
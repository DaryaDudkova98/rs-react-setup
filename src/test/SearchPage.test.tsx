import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { SearchPage } from '../pages/SearchPage';
import { SavedLocationsProvider } from '../features/SavedLocations/SavedLocationsContext';
import * as api from '../shared/api/weatherApi';

vi.mock('../shared/api/weatherApi', () => ({
  geocodeCity: vi.fn(),
  fetchWeather: vi.fn(),
}));

describe('SearchPage', () => {
  it('renders and calls API on search', async () => {
    vi.mocked(api.geocodeCity).mockResolvedValue({
      latitude: 10,
      longitude: 20,
      name: 'Test',
      country: 'TestCountry',
      id: 1,
    });

    vi.mocked(api.fetchWeather).mockResolvedValue({
      temperature: 25,
      weathercode: 0,
      windspeed: 5,
      time: '2026-12-13T12:00',
    });

    render(
      <SavedLocationsProvider>
        <SearchPage />
      </SavedLocationsProvider>,
    );

    const input = screen.getByPlaceholderText(/enter your name of city/iu);
    fireEvent.change(input, { target: { value: 'London' } });

    const searchBtn = screen.getByRole('button', { name: /search/iu });
    fireEvent.click(searchBtn);

    await waitFor(
      () => {
        expect(api.geocodeCity).toHaveBeenCalledWith('London');
        expect(api.fetchWeather).toHaveBeenCalledWith(10, 20, 'metric');
      },
      { timeout: 2000 },
    );
  });
});

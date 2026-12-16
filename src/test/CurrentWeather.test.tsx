import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { CurrentWeather } from '../features/CurrentWeather';
import { useSearchContext } from '../shared/context/SearchContext';
import { useSavedLocations } from '../features/SavedLocations/SavedLocationsContext';

vi.mock('../shared/context/SearchContext', () => ({
  useSearchContext: vi.fn(),
}));

vi.mock('../features/SavedLocations/SavedLocationsContext', () => ({
  useSavedLocations: vi.fn(),
}));

const baseContext = {
  city: '',
  setCity: vi.fn(),
  submittedCity: '',
  units: 'metric' as const,
  setUnits: vi.fn(),
  candidates: [],
  selected: null,
  selectCandidate: vi.fn(),
  search: vi.fn(),
  isLoading: false,
  error: null,
  weather: null,
  hourly: [],
  location: null,
};

describe('CurrentWeather', () => {
  beforeEach(() => {
    vi.mocked(useSavedLocations).mockReturnValue({
      locations: [],
      dispatch: vi.fn(),
    });
  });

  it('shows placeholder if no weather data', () => {
    vi.mocked(useSearchContext).mockReturnValue({ ...baseContext });

    render(<CurrentWeather />);

    expect(screen.getByText(/enter a city and click search/i)).toBeInTheDocument();
  });

  it('renders weather data when available', () => {
    vi.mocked(useSearchContext).mockReturnValue({
      ...baseContext,
      city: 'Paris',
      submittedCity: 'Paris',
      selected: {
        id: 1,
        name: 'Paris',
        latitude: 48.85,
        longitude: 2.35,
        country: 'France',
      },
      weather: {
        temperature: 25,
        weathercode: 0,
        windspeed: 5,
      },
      location: { lat: 48.85, lon: 2.35 },
    });

    render(<CurrentWeather />);

    expect(screen.getByText('Paris')).toBeInTheDocument();
    expect(document.querySelector('.current-weather__temp')?.textContent).toContain('25');
    expect(document.querySelector('.current-weather__temp')?.textContent).toContain('°C');
    expect(document.querySelector('.current-weather__details')?.textContent).toMatch(/5\s*km\/h/i);
  });
});

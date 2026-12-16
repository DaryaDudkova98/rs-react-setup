import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { SearchPage } from '../pages/SearchPage';
import { SavedLocationsProvider } from '../features/SavedLocations/SavedLocationsContext';
import * as api from '../shared/api/weatherApi';

vi.mock('../shared/api/weatherApi', () => ({
  geocodeCity: vi.fn(),
  fetchWeather: vi.fn(),
  fetchHourlyForecast: vi.fn(),
}));

describe('SearchPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    vi.mocked(api.geocodeCity).mockResolvedValue([
      {
        id: 1,
        name: 'London',
        latitude: 10,
        longitude: 20,
        country: 'United Kingdom',
      },
    ]);

    vi.mocked(api.fetchWeather).mockResolvedValue({
      temperature: 25,
      weathercode: 0,
      windspeed: 5,
      time: '2026-12-13T12:00',
    });

    vi.mocked(api.fetchHourlyForecast).mockResolvedValue([
      { time: '2026-12-13T12:00', temperature: 25 },
      { time: '2026-12-13T13:00', temperature: 26 },
    ]);
  });

  it('renders and calls API on search, and shows the successful result', async () => {
    render(
      <SavedLocationsProvider>
        <SearchPage />
      </SavedLocationsProvider>,
    );

    fireEvent.change(screen.getByPlaceholderText(/enter your name of city/iu), {
      target: { value: 'London' },
    });
    fireEvent.click(screen.getByRole('button', { name: /search/iu }));

    await waitFor(
      () => {
        expect(api.geocodeCity).toHaveBeenCalledWith('London', expect.any(AbortSignal));
        expect(api.fetchWeather).toHaveBeenCalledWith(10, 20, 'metric', expect.any(AbortSignal));
        expect(api.fetchHourlyForecast).toHaveBeenCalledWith(
          10,
          20,
          'metric',
          expect.any(AbortSignal),
        );
      },
      { timeout: 2000 },
    );

    expect(await screen.findByText('London')).toBeInTheDocument();
    expect(document.querySelector('.current-weather__temp')?.textContent).toContain('25');

    expect(await screen.findByText('Now')).toBeInTheDocument();

    const timeLabels = Array.from(document.querySelectorAll('.hourly-forecast__time')).map((el) =>
      el.textContent?.trim(),
    );
    expect(timeLabels.length).toBeGreaterThanOrEqual(2);
    expect(timeLabels[0]).toBe('Now');
    expect(timeLabels[1]).toMatch(/\d{1,2}:\d{2}/u);

    const hourlyTemps = Array.from(document.querySelectorAll('.hourly-forecast__temp')).map((el) =>
      el.textContent?.replaceAll(/\s/gu, ''),
    );
    expect(hourlyTemps).toEqual(expect.arrayContaining(['25°', '26°']));

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('lets the user pick a candidate when geocode returns multiple results', async () => {
    vi.mocked(api.geocodeCity).mockResolvedValue([
      {
        id: 1,
        name: 'London',
        latitude: 51.5,
        longitude: -0.13,
        country: 'United Kingdom',
      },
      {
        id: 2,
        name: 'London',
        latitude: 42.98,
        longitude: -81.25,
        country: 'Canada',
      },
    ]);

    render(
      <SavedLocationsProvider>
        <SearchPage />
      </SavedLocationsProvider>,
    );

    fireEvent.change(screen.getByPlaceholderText(/enter your name of city/iu), {
      target: { value: 'London' },
    });
    fireEvent.click(screen.getByRole('button', { name: /search/iu }));

    expect(await screen.findByText(/Choose a city for London/iu)).toBeInTheDocument();

    fireEvent.click(screen.getByText('Canada'));

    await waitFor(() => {
      expect(api.fetchWeather).toHaveBeenCalledWith(
        42.98,
        -81.25,
        'metric',
        expect.any(AbortSignal),
      );
    });

    expect(await screen.findByText('London')).toBeInTheDocument();
  });

  it('shows a friendly error for HTTP 5xx', async () => {
    vi.mocked(api.fetchWeather).mockRejectedValue(
      new Error('Weather service is temporarily unavailable. Please try again later.'),
    );

    render(
      <SavedLocationsProvider>
        <SearchPage />
      </SavedLocationsProvider>,
    );

    fireEvent.change(screen.getByPlaceholderText(/enter your name of city/iu), {
      target: { value: 'London' },
    });
    fireEvent.click(screen.getByRole('button', { name: /search/iu }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Weather service is temporarily unavailable. Please try again later.',
    );
  });

  it('shows the error when geocoding fails', async () => {
    vi.mocked(api.geocodeCity).mockRejectedValue(
      new Error('City not found. Please check the name.'),
    );

    render(
      <SavedLocationsProvider>
        <SearchPage />
      </SavedLocationsProvider>,
    );

    fireEvent.change(screen.getByPlaceholderText(/enter your name of city/iu), {
      target: { value: 'Unknown' },
    });
    fireEvent.click(screen.getByRole('button', { name: /search/iu }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'City not found. Please check the name.',
    );
  });
});

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { geocodeCity, fetchWeather, fetchHourlyForecast } from '../shared/api/weatherApi';

describe('weatherApi - geocodeCity', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  it('returns location data on success', async () => {
    const mockResponse = {
      results: [
        {
          id: 1,
          name: 'London',
          latitude: 51.5,
          longitude: -0.1,
          country: 'UK',
        },
      ],
    };

    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    } as Response);

    const results = await geocodeCity('London');
    expect(results).toHaveLength(1);
    expect(results[0].name).toBe('London');
    expect(results[0].latitude).toBe(51.5);
  });

  it('throws if city not found', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ results: [] }),
    } as Response);

    await expect(geocodeCity('Unknown')).rejects.toThrow('City not found. Please check the name.');
  });
});

describe('weatherApi - fetchWeather', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns weather data on success', async () => {
    const mockWeather = {
      temperature: 20,
      weathercode: 0,
      windspeed: 10,
      time: '2026-12-13T12:00',
    };

    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ current_weather: mockWeather }),
    } as Response);

    const result = await fetchWeather(51.5, -0.1, 'metric');
    expect(result.temperature).toBe(20);
    expect(result.weathercode).toBe(0);
  });

  it('throws when current_weather is missing in response', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({}),
    } as Response);

    await expect(fetchWeather(51.5, -0.1, 'metric')).rejects.toThrow(
      'Could not load current weather. Please try again.',
    );
  });

  it('throws on 500 network error', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error',
    } as Response);

    await expect(fetchWeather(51.5, -0.1, 'metric')).rejects.toThrow(
      'Weather service is temporarily unavailable. Please try again later.',
    );
  });

  it('throws friendly message on 404', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 404,
      statusText: 'Not Found',
    } as Response);

    await expect(fetchWeather(51.5, -0.1, 'metric')).rejects.toThrow(
      'City not found. Please check the name.',
    );
  });

  it('throws friendly message on 4xx', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 400,
      statusText: 'Bad Request',
    } as Response);

    await expect(fetchWeather(51.5, -0.1, 'metric')).rejects.toThrow(
      'Request failed. Please check your input.',
    );
  });

  it('throws generic message on unknown status', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 0,
      statusText: '',
    } as Response);

    await expect(fetchWeather(51.5, -0.1, 'metric')).rejects.toThrow(
      'Something went wrong. Please try again.',
    );
  });
});

describe('weatherApi - fetchHourlyForecast', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('maps hourly time and temperature arrays', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          current_weather: {
            temperature: 20,
            weathercode: 0,
            windspeed: 10,
            time: '2026-12-13T12:00',
          },
          hourly: {
            time: ['2026-12-13T12:00', '2026-12-13T13:00'],
            temperature_2m: [10, 11],
          },
        }),
    } as Response);

    const result = await fetchHourlyForecast(51.5, -0.1, 'metric');
    expect(result).toEqual([
      { time: '2026-12-13T12:00', temperature: 10 },
      { time: '2026-12-13T13:00', temperature: 11 },
    ]);
  });

  it('throws when hourly data is missing', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          current_weather: {
            temperature: 20,
            weathercode: 0,
            windspeed: 10,
            time: '2026-12-13T12:00',
          },
        }),
    } as Response);

    await expect(fetchHourlyForecast(51.5, -0.1, 'metric')).rejects.toThrow(
      'Could not load hourly forecast. Please try again.',
    );
  });

  it('throws friendly error on 500 when fetching hourly forecast', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error',
    } as Response);

    await expect(fetchHourlyForecast(51.5, -0.1, 'metric')).rejects.toThrow(
      'Weather service is temporarily unavailable. Please try again later.',
    );
  });
});

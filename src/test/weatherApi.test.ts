import { describe, it, expect, vi, beforeEach } from 'vitest';
import { geocodeCity, fetchWeather } from '../shared/api/weatherApi';

describe('weatherApi', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  it('geocodeCity returns location data on success', async () => {
    const mockResponse = {
      results: [{ id: 1, name: 'London', latitude: 51.5, longitude: -0.1, country: 'UK' }],
    };

    (fetch as any).mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    });

    const result = await geocodeCity('London');
    expect(result.name).toBe('London');
    expect(result.latitude).toBe(51.5);
  });

  it('geocodeCity throws if city not found', async () => {
    (fetch as any).mockResolvedValue({
      ok: true,
      json: async () => ({ results: [] }),
    });

    await expect(geocodeCity('Unknown')).rejects.toThrow('City "Unknown" not found');
  });

  it('fetchWeather returns weather data on success', async () => {
    const mockWeather = { temperature: 20, weathercode: 0, windspeed: 10 };
    
    (fetch as any).mockResolvedValue({
      ok: true,
      json: async () => ({ current_weather: mockWeather }),
    });

    const result = await fetchWeather(51.5, -0.1, 'metric');
    expect(result.temperature).toBe(20);
    expect(result.weathercode).toBe(0);
  });

  it('fetchWeather throws on network error', async () => {
    (fetch as any).mockResolvedValue({
      ok: false,
      status: 500,
    });

    await expect(fetchWeather(51.5, -0.1, 'metric')).rejects.toThrow('Weather fetch failed: 500');
  });
});
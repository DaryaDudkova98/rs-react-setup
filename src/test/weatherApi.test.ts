import { describe, it, expect, vi, beforeEach } from "vitest";
import { geocodeCity, fetchWeather } from "../shared/api/weatherApi";

describe("weatherApi - geocodeCity", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  it("returns location data on success", async () => {
    const mockResponse = {
      results: [
        {
          id: 1,
          name: "London",
          latitude: 51.5,
          longitude: -0.1,
          country: "UK",
        },
      ],
    };

    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    } as Response);

    const result = await geocodeCity("London");
    expect(result.name).toBe("London");
    expect(result.latitude).toBe(51.5);
  });

  it("throws if city not found", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ results: [] }),
    } as Response);

    await expect(geocodeCity("Unknown")).rejects.toThrow(
      'City "Unknown" not found',
    );
  });
});

describe("weatherApi - fetchWeather", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  it("returns weather data on success", async () => {
    const mockWeather = { temperature: 20, weathercode: 0, windspeed: 10 };

    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ current_weather: mockWeather }),
    } as Response);

    const result = await fetchWeather(51.5, -0.1, "metric");
    expect(result.temperature).toBe(20);
    expect(result.weathercode).toBe(0);
  });

  it("throws on network error", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 500,
    } as Response);

    await expect(fetchWeather(51.5, -0.1, "metric")).rejects.toThrow(
      "Weather fetch failed: 500",
    );
  });
});

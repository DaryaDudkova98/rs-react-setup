interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string;
}

interface GeocodingResponse {
  results?: GeocodingResult[];
}

interface CurrentWeather {
  temperature: number;
  weathercode: number;
  windspeed: number;
  time: string;
}

interface WeatherResponse {
  current_weather: CurrentWeather;
  hourly?: {
    time: string[];
    temperature_2m: number[];
  };
}

export interface HourlyWeather {
  time: string;
  temperature: number;
}

export async function geocodeCity(city: string, signal?: AbortSignal): Promise<GeocodingResult> {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Geocoding failed: ${response.status}`);
  }

  const data: GeocodingResponse = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error(`City "${city}" not found`);
  }

  return data.results[0];
}

export async function fetchWeather(
  lat: number,
  lon: number,
  units: 'metric' | 'imperial',
  signal?: AbortSignal,
): Promise<CurrentWeather> {
  const tempUnit = units === 'metric' ? 'celsius' : 'fahrenheit';

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&temperature_unit=${tempUnit}&format=json`;

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Weather fetch failed: ${response.status}`);
  }

  const data: WeatherResponse = await response.json();

  if (!data.current_weather) {
    throw new Error('Weather data is missing in the response');
  }

  return data.current_weather;
}

export async function fetchHourlyForecast(
  lat: number,
  lon: number,
  units: 'metric' | 'imperial',
  signal?: AbortSignal,
): Promise<HourlyWeather[]> {
  const tempUnit = units === 'metric' ? 'celsius' : 'fahrenheit';

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m&temperature_unit=${tempUnit}&forecast_days=2&timezone=auto&format=json`;

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Hourly forecast fetch failed: ${response.status}`);
  }

  const data: WeatherResponse = await response.json();

  if (!data.hourly || !data.hourly.time || !data.hourly.temperature_2m) {
    throw new Error('Hourly forecast data is missing in the response');
  }

  return data.hourly.time.map((time, i) => ({
    time,
    temperature: data.hourly!.temperature_2m[i],
  }));
}

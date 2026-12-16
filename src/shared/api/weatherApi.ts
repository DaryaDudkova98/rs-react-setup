export interface GeocodingResult {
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

function httpErrorMessage(status: number): string {
  if (status >= 500) {
    return 'Weather service is temporarily unavailable. Please try again later.';
  }
  if (status === 404) {
    return 'City not found. Please check the name.';
  }
  if (status >= 400) {
    return 'Request failed. Please check your input.';
  }
  return 'Something went wrong. Please try again.';
}

async function assertOk(response: Response): Promise<void> {
  if (response.ok) return;
  console.error(`Weather API error: ${response.status} ${response.statusText}`);
  throw new Error(httpErrorMessage(response.status));
}

export async function geocodeCity(city: string, signal?: AbortSignal): Promise<GeocodingResult[]> {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=5&language=en&format=json`;

  const response = await fetch(url, { signal });
  await assertOk(response);

  const data: GeocodingResponse = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error('City not found. Please check the name.');
  }

  return data.results;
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
  await assertOk(response);

  const data: WeatherResponse = await response.json();

  if (!data.current_weather) {
    throw new Error('Could not load current weather. Please try again.');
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
  await assertOk(response);

  const data: WeatherResponse = await response.json();

  if (!data.hourly || !data.hourly.time || !data.hourly.temperature_2m) {
    throw new Error('Could not load hourly forecast. Please try again.');
  }

  return data.hourly.time.map((time, i) => ({
    time,
    temperature: data.hourly!.temperature_2m[i],
  }));
}

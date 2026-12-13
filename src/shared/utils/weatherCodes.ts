export function getWeatherIconUrl(code: number): string {

  const baseUrl = 'https://raw.githubusercontent.com/basmilius/weather-icons/dev/production/fill/svg/';
  
  if (code === 0) return `${baseUrl}clear-day.svg`;
  if (code === 1 || code === 2) return `${baseUrl}partly-cloudy-day.svg`;
  if (code === 3) return `${baseUrl}overcast.svg`;
  if (code === 45 || code === 48) return `${baseUrl}fog.svg`;
  if (code >= 51 && code <= 67) return `${baseUrl}rain.svg`;
  if (code >= 71 && code <= 77) return `${baseUrl}snow.svg`;
  if (code >= 95) return `${baseUrl}thunderstorms.svg`;
  
  return `${baseUrl}cloudy.svg`;
}
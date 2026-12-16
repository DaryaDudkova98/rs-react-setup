import { createContext, useContext } from 'react';
import type { HourlyWeather, GeocodingResult } from '../api/weatherApi';

type Units = 'metric' | 'imperial';

export interface WeatherData {
  temperature: number;
  weathercode: number;
  windspeed: number;
}

interface SearchContextType {
  city: string;
  setCity: (value: string) => void;
  submittedCity: string;
  units: Units;
  setUnits: (value: Units) => void;

  candidates: GeocodingResult[];
  selected: GeocodingResult | null;
  selectCandidate: (candidate: GeocodingResult) => void;

  weather: WeatherData | null;
  hourly: HourlyWeather[];
  isLoading: boolean;
  error: string | null;
  search: () => void;

  location: { lat: number; lon: number } | null;
}

export const SearchContext = createContext<SearchContextType | null>(null);

export const useSearchContext = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearchContext must be used within SearchProvider');
  }
  return context;
};

import { useEffect, useState } from 'react';
import { SearchContext } from '../shared/context/SearchContext';
import type { WeatherData } from '../shared/context/SearchContext';
import { geocodeCity, fetchWeather, fetchHourlyForecast } from '../shared/api/weatherApi';
import type { HourlyWeather, GeocodingResult } from '../shared/api/weatherApi';
import './SearchPage.css';
import { SearchBar } from '../features/SearchBar';
import { WeatherResults } from '../features/WeatherResults';
import { SavedLocations } from '../features/SavedLocations';

export function SearchPage() {
  const [city, setCity] = useState('');
  const [submittedCity, setSubmittedCity] = useState('');
  const [units, setUnits] = useState<'metric' | 'imperial'>('metric');

  const [candidates, setCandidates] = useState<GeocodingResult[]>([]);
  const [selected, setSelected] = useState<GeocodingResult | null>(null);

  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [hourly, setHourly] = useState<HourlyWeather[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [location, setLocation] = useState<{ lat: number; lon: number } | null>(null);

  const search = () => {
    const normalized = city.trim();
    if (!normalized) return;
    setError(null);
    setIsLoading(true);
    setSubmittedCity(normalized);
    setSelected(null);
    setCandidates([]);
  };

  const selectCandidate = (candidate: GeocodingResult) => {
    setError(null);
    setIsLoading(true);
    setSelected(candidate);
    setCandidates([]);
  };

  useEffect(() => {
    if (!submittedCity) return;

    const controller = new AbortController();
    const { signal } = controller;

    (async () => {
      try {
        const results = await geocodeCity(submittedCity, signal);
        if (signal.aborted) return;

        if (results.length === 1) {
          setSelected(results[0]);
          setCandidates([]);
        } else {
          setCandidates(results);
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Something went wrong');
        setCandidates([]);
        setWeather(null);
        setHourly([]);
        setLocation(null);
      } finally {
        if (!signal.aborted) setIsLoading(false);
      }
    })();

    return () => controller.abort();
  }, [submittedCity]);

  useEffect(() => {
    if (!selected) return;

    const controller = new AbortController();
    const { signal } = controller;

    (async () => {
      try {
        setLocation({ lat: selected.latitude, lon: selected.longitude });

        const [weatherData, hourlyData] = await Promise.all([
          fetchWeather(selected.latitude, selected.longitude, units, signal),
          fetchHourlyForecast(selected.latitude, selected.longitude, units, signal),
        ]);
        if (signal.aborted) return;

        setWeather(weatherData);
        setHourly(hourlyData);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Something went wrong');
        setWeather(null);
        setHourly([]);
        setLocation(null);
      } finally {
        if (!signal.aborted) setIsLoading(false);
      }
    })();

    return () => controller.abort();
  }, [selected, units]);

  return (
    <SearchContext.Provider
      value={{
        city,
        setCity,
        submittedCity,
        units,
        setUnits,
        candidates,
        selected,
        selectCandidate,
        weather,
        hourly,
        isLoading,
        error,
        search,
        location,
      }}
    >
      <div className="searchPage">
        <SearchBar />
        <div className="components">
          <WeatherResults />
          <SavedLocations />
        </div>
      </div>
    </SearchContext.Provider>
  );
}

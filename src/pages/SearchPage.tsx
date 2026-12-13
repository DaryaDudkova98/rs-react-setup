import { useState } from 'react';
import { SearchContext } from '../shared/context/SearchContext';
import type { WeatherData } from '../shared/context/SearchContext';
import { geocodeCity, fetchWeather } from '../shared/api/weatherApi';
import './SearchPage.css';
import { SearchBar } from '../features/SearchBar';
import { WeatherResults } from '../features/WeatherResults';
import { SavedLocations } from '../features/SavedLocations';

export function SearchPage() {
    const [city, setCity] = useState('');
    const [units, setUnits] = useState<'metric' | 'imperial'>('metric');

    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [location, setLocation] = useState<{ lat: number; lon: number } | null>(null);

    const search = async () => {
        if (!city.trim()) return;

        setIsLoading(true);
        setError(null);

        try {
            const result = await geocodeCity(city);
            
            setLocation({ lat: result.latitude, lon: result.longitude });
            
            const weatherData = await fetchWeather(result.latitude, result.longitude, units);
            
            await new Promise((resolve) => setTimeout(resolve, 700));
            
            setWeather(weatherData);
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unknown error occurred');
            }
            setWeather(null);
            setLocation(null);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <SearchContext.Provider value={{
            city, setCity,
            units, setUnits,
            weather, isLoading, error, search,
            location
        }}>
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
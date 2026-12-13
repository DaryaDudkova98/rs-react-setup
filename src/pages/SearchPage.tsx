import { useState } from 'react';
import { SearchContext } from '../shared/context/SearchContext';
import './SearchPage.css';
import { SearchBar } from '../features/SearchBar';
import { WeatherResults } from '../features/WeatherResults';
import { SavedLocations } from '../features/SavedLocations';

export function SearchPage() {
  // Создаем
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<'metric' | 'imperial'>('metric');

  return (
    <SearchContext.Provider value={{ city, setCity, units, setUnits }}>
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

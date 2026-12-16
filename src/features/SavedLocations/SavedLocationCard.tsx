import { useEffect } from 'react';
import { useSavedLocations } from './SavedLocationsContext';
import { fetchWeather } from '../../shared/api/weatherApi';
import type { SavedLocation } from './savedLocationsReducer';
import clearIcon from '../../shared/assets/img/clear-search.svg';

interface Props {
  location: SavedLocation;
}

export function SavedLocationCard({ location }: Props) {
  const { dispatch } = useSavedLocations();

  useEffect(() => {
    if (location.status !== 'loading') return;

    const controller = new AbortController();

    const fetchData = async () => {
      try {
        const weatherData = await fetchWeather(
          location.latitude,
          location.longitude,
          location.units,
          controller.signal,
        );

        dispatch({
          type: 'FINISH_REFETCH',
          payload: {
            id: location.id,
            status: 'success',
            weather: {
              temperature: {
                value: weatherData.temperature,
                unit: location.units === 'imperial' ? 'F' : 'C',
              },
              code: weatherData.weathercode,
              fetchedAt: Date.now(),
            },
          },
        });
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;

        dispatch({
          type: 'FINISH_REFETCH',
          payload: {
            id: location.id,
            status: 'error',
            error: 'Could not refresh the weather. Please try again later.',
          },
        });
      }
    };

    fetchData();

    return () => {
      controller.abort();
    };
  }, [
    location.status,
    location.id,
    location.latitude,
    location.longitude,
    location.units,
    dispatch,
  ]);

  const handleRemove = () => {
    dispatch({ type: 'REMOVE_LOCATION', payload: location.id });
  };

  const handleRefetch = () => {
    dispatch({ type: 'START_REFETCH', payload: location.id });
  };

  const renderTemperature = () => {
    const w = location.weather as
      | {
          temperature?: { value: number; unit: 'C' | 'F' };
          tempC?: number;
        }
      | undefined;

    if (!w) return null;

    const value = w.temperature?.value ?? w.tempC;
    if (typeof value !== 'number' || Number.isNaN(value)) return null;

    const unit = w.temperature?.unit ?? (location.units === 'imperial' ? 'F' : 'C');

    return `${Math.round(value)}°${unit}`;
  };

  return (
    <div className="saved-location-card">
      <div className="saved-location-card__main">
        <div className="saved-location-card__info">
          <span className="saved-location-card__city">{location.name}</span>
          <span className="saved-location-card__country">
            Lat: {location.latitude.toFixed(2)}, Lon: {location.longitude.toFixed(2)}
          </span>
        </div>

        <div className="saved-location-card__actions">
          {location.weather && (
            <span className="saved-location-card__temp">{renderTemperature()}</span>
          )}

          <button
            className="saved-location-card__refetch-btn"
            onClick={handleRefetch}
            disabled={location.status === 'loading'}
            title="Refresh weather"
          >
            {location.status === 'loading' ? '...' : '↻'}
          </button>

          <button
            className="saved-location-card__delete-btn"
            aria-label="Remove location"
            onClick={handleRemove}
          >
            <img src={clearIcon} alt="remove" />
          </button>
        </div>
      </div>
    </div>
  );
}

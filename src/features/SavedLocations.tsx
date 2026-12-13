import { useSavedLocations } from './SavedLocations/SavedLocationsContext';
import { fetchWeather } from '../shared/api/weatherApi';
import clearIcon from '../shared/assets/img/clear-search.svg';
import './SavedLocations.css';

export function SavedLocations() {
  const { locations, dispatch } = useSavedLocations();

  const handleRemove = (id: string) => {
    dispatch({ type: 'REMOVE_LOCATION', payload: id });
  };

  const handleRefetch = async (id: string) => {
    const loc = locations.find(l => l.id === id);
    if (!loc) return;

    dispatch({ type: 'START_REFETCH', payload: id });

    try {
      const weatherData = await fetchWeather(loc.latitude, loc.longitude, loc.units);

      dispatch({
        type: 'FINISH_REFETCH',
        payload: {
          id: id,
          status: 'success',
          weather: {
            tempC: weatherData.temperature,
            code: weatherData.weathercode,
            fetchedAt: Date.now()
          }
        }
      });
    } catch (err) {
      dispatch({
        type: 'FINISH_REFETCH',
        payload: {
          id: id,
          status: 'error',
          error: 'Failed to update'
        }
      });
    }
  };

  return (
    <div className="saved-locations">
      <div className="saved-locations__header">
        <h3 className="saved-locations__title">Saved locations</h3>
        <span className="saved-locations__count">{locations.length}</span>
      </div>

      <div className="saved-locations__list">
        {locations.length === 0 && (
          <p className="saved-locations__hint" style={{ textAlign: 'left', marginBottom: '10px' }}>
            No saved locations yet.
          </p>
        )}

        {locations.map((loc) => (
          <div key={loc.id} className="saved-location-card">
            <div className="saved-location-card__main">
              <div className="saved-location-card__info">
                <span className="saved-location-card__city">{loc.name}</span>
                <span className="saved-location-card__country">
                  Lat: {loc.latitude.toFixed(2)}, Lon: {loc.longitude.toFixed(2)}
                </span>
              </div>

              <div className="saved-location-card__actions">
                {loc.weather && (
                  <span className="saved-location-card__temp">
                    {Math.round(loc.weather.tempC)}°
                  </span>
                )}

                <button
                  className="saved-location-card__refetch-btn"
                  onClick={() => handleRefetch(loc.id)}
                  disabled={loc.status === 'loading'}
                  title="Refresh weather"
                >
                  {loc.status === 'loading' ? '...' : '↻'}
                </button>

                <button
                  className="saved-location-card__delete-btn"
                  aria-label="Remove location"
                  onClick={() => handleRemove(loc.id)}
                >
                  <img src={clearIcon} alt="remove" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="saved-locations__add-btn">+ Add a location</button>

      <p className="saved-locations__hint">Save a city to revisit its forecast.</p>
    </div>
  );
}

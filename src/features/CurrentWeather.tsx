import { useSearchContext } from '../shared/context/SearchContext';
import { useSavedLocations } from './SavedLocations/SavedLocationsContext';
import { getWeatherIconUrl } from '../shared/utils/weatherCodes';
import './CurrentWeather.css';

export function CurrentWeather() {
  const { weather, submittedCity, units, location } = useSearchContext();
  const { dispatch } = useSavedLocations();

  if (!weather) {
    return (
      <div className="current-weather current-weather--empty">
        <p>Enter a city and click Search to see the weather.</p>
      </div>
    );
  }

  const tempSymbol = units === 'metric' ? '°C' : '°F';
  const iconUrl = getWeatherIconUrl(weather.weathercode);

  const handleSave = () => {
    if (!location) return;

    dispatch({
      type: 'ADD_LOCATION',
      payload: {
        id: Date.now().toString(),
        name: submittedCity,
        latitude: location.lat,
        longitude: location.lon,
        units,
        status: 'success',
        weather: {
          temperature: {
            value: weather.temperature,
            unit: units === 'metric' ? 'C' : 'F',
          },
          code: weather.weathercode,
          fetchedAt: Date.now(),
        },
      },
    });
  };

  return (
    <div className="current-weather">
      <div className="current-weather__header">
        <span className="current-weather__label">CURRENT WEATHER</span>
        <button className="current-weather__save-btn" onClick={handleSave}>
          Save
        </button>
      </div>

      <div className="current-weather__body">
        <div className="current-weather__left">
          <h2 className="current-weather__city">{submittedCity}</h2>
          <div className="current-weather__main">
            <div className="current-weather__temp">
              {Math.round(weather.temperature)}
              {tempSymbol}
            </div>
          </div>
        </div>

        <img
          src={iconUrl}
          alt="weather icon"
          className="current-weather__icon"
          width={160}
          height={160}
        />
      </div>

      <div className="current-weather__details">
        <span>Wind {weather.windspeed} km/h</span>
      </div>
    </div>
  );
}

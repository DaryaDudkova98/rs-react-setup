import { useSearchContext } from '../shared/context/SearchContext';
import { useSavedLocations } from './SavedLocations/SavedLocationsContext'; // Проверьте путь к вашему контексту
import { getWeatherIconUrl } from '../shared/utils/weatherCodes';
import './CurrentWeather.css';

export function CurrentWeather() {
  // 1. Достаем location из контекста поиска
  const { weather, city, units, location } = useSearchContext();
  // 2. Достаем dispatch из контекста сохраненных локаций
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

  // 3. Создаем обработчик сохранения
  const handleSave = () => {
    if (!location) return; // Если координат нет, ничего не делаем

    dispatch({
      type: 'ADD_LOCATION',
      payload: {
        id: Date.now().toString(), // Простой ID на основе времени
        name: city,
        latitude: location.lat,
        longitude: location.lon,
        units: units,
        status: 'success',
        weather: {
          tempC: weather.temperature,
          code: weather.weathercode,
          fetchedAt: Date.now()
        }
      }
    });
  };

  return (
    <div className="current-weather">
      <div className="current-weather__header">
        <span className="current-weather__label">CURRENT WEATHER</span>
        {/* Привязываем handleSave к кнопке */}
        <button className="current-weather__save-btn" onClick={handleSave}>
          Saved
        </button>
      </div>
      
      <h2 className="current-weather__city">{city}</h2>
      
      <div className="current-weather__main">
        <div className="current-weather__temp">
          {Math.round(weather.temperature)}{tempSymbol}
        </div>
      </div>
      
      <img src={iconUrl} alt="weather icon" width={80} height={80} />
      
      <div className="current-weather__details">
        <span>Wind {weather.windspeed} km/h</span>
      </div>
    </div>
  );
}
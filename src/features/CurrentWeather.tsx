import { useSearchContext } from '../shared/context/SearchContext';
import { getWeatherIconUrl } from '../shared/utils/weatherCodes';
import './CurrentWeather.css';

export function CurrentWeather() {
  const { weather, city, units } = useSearchContext();

  if (!weather) {
    return (
      <div className="current-weather current-weather--empty">
        <p>Enter a city and click Search to see the weather.</p>
      </div>
    );
  }

  const tempSymbol = units === 'metric' ? '°C' : '°F';
  
  const iconUrl = getWeatherIconUrl(weather.weathercode);

  return (
    <div className="current-weather">
      <div className="current-weather__header">
        <span className="current-weather__label">CURRENT WEATHER</span>
        <button className="current-weather__save-btn">Saved</button>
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
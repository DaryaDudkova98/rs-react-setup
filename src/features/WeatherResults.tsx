import './WeatherResults.css';
import { CurrentWeather } from './CurrentWeather';
import { HourlyForecast } from './HourlyForecast';

export function WeatherResults() {
  return (
    <div className="components__results">
      <div className="components__results-header">
        <h3 className="components__results-subTitle">Results</h3>
      </div>

      <CurrentWeather />

      <HourlyForecast />
    </div>
  );
}

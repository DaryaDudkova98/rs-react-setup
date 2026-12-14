import { useSearchContext } from '../shared/context/SearchContext';
import './HourlyForecast.css';

export function HourlyForecast() {
  const { hourly } = useSearchContext();

  if (hourly.length === 0) {
    return (
      <div className="hourly-forecast">
        <div className="hourly-forecast__header">
          <h3>Hourly forecast</h3>
          <span>Next 6 hours</span>
        </div>
        <div className="hourly-forecast__list">
          <div className="hourly-forecast__item">No data yet</div>
        </div>
      </div>
    );
  }

  const nextSix = hourly.slice(0, 6);

  return (
    <div className="hourly-forecast">
      <div className="hourly-forecast__header">
        <h3>Hourly forecast</h3>
        <span>Next 6 hours</span>
      </div>

      <div className="hourly-forecast__list">
        {nextSix.map((item, index) => {
          const date = new Date(item.time);
          const label =
            index === 0
              ? 'Now'
              : date.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                });

          return (
            <div
              className={`hourly-forecast__item${index === 0 ? ' hourly-forecast__item--now' : ''}`}
              key={item.time}
            >
              <span className="hourly-forecast__time">{label}</span>
              <span className="hourly-forecast__temp">{Math.round(item.temperature)}°</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

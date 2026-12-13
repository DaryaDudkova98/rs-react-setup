import "./HourlyForecast.css";

export function HourlyForecast() {
  return (
    <div className="hourly-forecast">
      <div className="hourly-forecast__header">
        <h3>Hourly forecast</h3>
        <span>Next 6 hours</span>
      </div>

      <div className="hourly-forecast__list">
        <div className="hourly-forecast__item">Now 23°</div>
        <div className="hourly-forecast__item">13:00 24°</div>
      </div>
    </div>
  );
}

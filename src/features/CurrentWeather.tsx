import './CurrentWeather.css';

export function CurrentWeather() {
  return (
    <div className="current-weather">
      <div className="current-weather__header">
        <span className="current-weather__label">CURRENT WEATHER</span>
        <button className="current-weather__save-btn">Saved</button>
      </div>

      <h2 className="current-weather__city">Lisbon, Portugal</h2>

      <div className="current-weather__main">
        <div className="current-weather__temp">23°</div>
      </div>

      <p className="current-weather__desc">Partly cloudy</p>

      <div className="current-weather__details">
        <span>Feels like 24°</span>
        <span>↑ 24°</span>
        <span>↓ 16°</span>
        <span>Wind 14 km/h</span>
      </div>
    </div>
  );
}

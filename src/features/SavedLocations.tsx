import './SavedLocations.css';
import clearIcon from '../shared/assets/img/clear-search.svg';

export function SavedLocations() {
  return (
    <div className="saved-locations">
      <div className="saved-locations__header">
        <h3 className="saved-locations__title">Saved locations</h3>
        <span className="saved-locations__count">4</span>
      </div>

      <div className="saved-locations__list">
        <div className="saved-location-card">
          <div className="saved-location-card__main">
            <div className="saved-location-card__info">
              <span className="saved-location-card__city">Lisbon</span>
              <span className="saved-location-card__country">Portugal</span>
            </div>

            <div className="saved-location-card__actions">
              <span className="saved-location-card__temp">23°</span>
              <button className="saved-location-card__delete-btn" aria-label="Remove location">
                <img src={clearIcon} alt="remove" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <button className="saved-locations__add-btn">+ Add a location</button>

      <p className="saved-locations__hint">Save a city to revisit its forecast.</p>
    </div>
  );
}

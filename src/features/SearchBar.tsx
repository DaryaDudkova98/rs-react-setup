import './SearchBar.css';
import { useSearchContext } from '../shared/context/SearchContext';
import arrowIcon from '../shared/assets/img/arrow-right.svg';
import searchIcon from '../shared/assets/img/icon-search.svg';
import clearIcon from '../shared/assets/img/clear-search.svg';

export function SearchBar() {
  const {
    city,
    setCity,
    units,
    setUnits,
    search,
    isLoading,
    error,
    candidates,
    selected,
    selectCandidate,
    submittedCity,
  } = useSearchContext();

  return (
    <div className="search">
      <h3 className="search__title">Search</h3>
      <h2 className="search__block-title">Weather at a glance.</h2>
      <h5 className="search__block-subTitle">
        Look up a city for local conditions and an hourly forecast.
      </h5>

      <form
        className="search-wrapper"
        onSubmit={(e) => {
          e.preventDefault();
          search();
        }}
      >
        <div className="search-input-wrapper">
          <img src={searchIcon} alt="search" className="search-input-icon" />

          <input
            type="text"
            placeholder="Enter your name of city"
            className="search-input"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <button type="button" className="search-clear-btn" onClick={() => setCity('')}>
            <img src={clearIcon} alt="clear" />
          </button>
        </div>
        <div className="search-controls">
          <label className="search-units-label">
            Units:
            <select
              name="selectedUnit"
              className="search-units-select"
              value={units}
              onChange={(e) => setUnits(e.target.value as 'metric' | 'imperial')}
            >
              <option value="metric">metric</option>
              <option value="imperial">imperial</option>
            </select>
          </label>
          <button type="submit" className="search-submit-btn" disabled={isLoading}>
            {isLoading ? 'Searching...' : 'Search'}
            <img src={arrowIcon} alt="icon arrow-right" />
          </button>
        </div>
      </form>

      {candidates.length > 0 && (
        <div className="search-candidates">
          <p className="search-candidates__hint">Choose a city for {submittedCity}:</p>
          <ul className="search-candidates__list">
            {candidates.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  className="search-candidates__item"
                  onClick={() => selectCandidate(c)}
                >
                  <span className="search-candidates__name">{c.name}</span>
                  <span className="search-candidates__region">
                    {[c.admin1, c.country].filter(Boolean).join(', ')}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {selected && (
        <p className="search-selected" style={{ marginTop: '10px', fontSize: '13px' }}>
          Selected: {selected.name}
          {selected.country ? `, ${selected.country}` : ''}
        </p>
      )}

      {isLoading && (
        <div className="loader-wrapper">
          <span className="loader"></span>
        </div>
      )}

      {error && (
        <p className="search-error" style={{ marginTop: '10px', color: 'red' }} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

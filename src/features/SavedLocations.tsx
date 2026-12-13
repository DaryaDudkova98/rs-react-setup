import { useSavedLocations } from "./SavedLocations/SavedLocationsContext";
import { SavedLocationCard } from "./SavedLocations/SavedLocationCard";
import "./SavedLocations.css";

export function SavedLocations() {
  const { locations } = useSavedLocations();

  return (
    <div className="saved-locations">
      <div className="saved-locations__header">
        <h3 className="saved-locations__title">Saved locations</h3>
        <span className="saved-locations__count">{locations.length}</span>
      </div>

      <div className="saved-locations__list">
        {locations.length === 0 && (
          <p
            className="saved-locations__hint"
            style={{ textAlign: "left", marginBottom: "10px" }}
          >
            No saved locations yet.
          </p>
        )}

        {locations.map((loc) => (
          <SavedLocationCard key={loc.id} location={loc} />
        ))}
      </div>

      <button className="saved-locations__add-btn">+ Add a location</button>

      <p className="saved-locations__hint">
        Save a city to revisit its forecast.
      </p>
    </div>
  );
}

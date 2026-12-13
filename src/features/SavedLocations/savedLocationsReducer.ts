export type Units = "metric" | "imperial";
export type Status = "idle" | "loading" | "success" | "error";

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: { tempC: number; code: number; fetchedAt: number };
  status: Status;
  error?: string;
}

export type Action =
  | { type: "ADD_LOCATION"; payload: SavedLocation }
  | { type: "REMOVE_LOCATION"; payload: string }
  | { type: "START_REFETCH"; payload: string }
  | {
      type: "FINISH_REFETCH";
      payload: {
        id: string;
        status: Status;
        weather?: SavedLocation["weather"];
        error?: string;
      };
    };

export function savedLocationsReducer(
  state: SavedLocation[],
  action: Action,
): SavedLocation[] {
  switch (action.type) {
    case "ADD_LOCATION":
      const isDuplicate = state.some(
        (loc) =>
          loc.latitude === action.payload.latitude &&
          loc.longitude === action.payload.longitude,
      );

      if (isDuplicate) return state;

      return [...state, action.payload];

    case "REMOVE_LOCATION":
      return state.filter((loc) => loc.id !== action.payload);

    case "START_REFETCH":
      return state.map((loc) =>
        loc.id === action.payload
          ? { ...loc, status: "loading", error: undefined }
          : loc,
      );

    case "FINISH_REFETCH":
      return state.map((loc) =>
        loc.id === action.payload.id
          ? {
              ...loc,
              status: action.payload.status,
              weather: action.payload.weather || loc.weather,
              error: action.payload.error,
            }
          : loc,
      );

    default:
      return state;
  }
}

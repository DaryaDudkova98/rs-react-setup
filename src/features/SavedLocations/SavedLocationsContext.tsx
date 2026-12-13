import { createContext, useContext } from "react";
import { savedLocationsReducer } from "./savedLocationsReducer";
import type { SavedLocation, Action } from "./savedLocationsReducer";
import { useLocalStorage } from "../../shared/hooks/useLocalStorage";

interface SavedLocationsContextType {
  locations: SavedLocation[];
  dispatch: React.Dispatch<Action>;
}

const SavedLocationsContext = createContext<SavedLocationsContextType | null>(
  null,
);

export function SavedLocationsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [locations, dispatch] = useLocalStorage<SavedLocation[], Action>(
    "saved-locations",
    savedLocationsReducer,
    [],
  );

  return (
    <SavedLocationsContext.Provider value={{ locations, dispatch }}>
      {children}
    </SavedLocationsContext.Provider>
  );
}

export function useSavedLocations() {
  const context = useContext(SavedLocationsContext);
  if (!context) {
    throw new Error(
      "useSavedLocations must be used within SavedLocationsProvider",
    );
  }
  return context;
}

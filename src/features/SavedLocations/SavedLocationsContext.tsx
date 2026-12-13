import { createContext, useContext, useReducer } from 'react';
import { savedLocationsReducer } from './savedLocationsReducer';
import type { SavedLocation, Action } from './savedLocationsReducer';

interface SavedLocationsContextType {
  locations: SavedLocation[];
  dispatch: React.Dispatch<Action>;
}

const SavedLocationsContext = createContext<SavedLocationsContextType | null>(null);

export function SavedLocationsProvider({ children }: { children: React.ReactNode }) {
  const [locations, dispatch] = useReducer(savedLocationsReducer, []);

  return (
    <SavedLocationsContext.Provider value={{ locations, dispatch }}>
      {children}
    </SavedLocationsContext.Provider>
  );
}

export function useSavedLocations() {
  const context = useContext(SavedLocationsContext);
  if (!context) {
    throw new Error('useSavedLocations must be used within SavedLocationsProvider');
  }
  return context;
}
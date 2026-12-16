import { createContext, useContext, useEffect, useMemo, useRef } from 'react';
import { savedLocationsReducer } from './savedLocationsReducer';
import type { SavedLocation, Action, Units } from './savedLocationsReducer';
import { useLocalStorage } from '../../shared/hooks/useLocalStorage';

interface SavedLocationsContextType {
  locations: SavedLocation[];
  dispatch: React.Dispatch<Action>;
}

const SavedLocationsContext = createContext<SavedLocationsContextType | null>(null);

function normalizeWeather(raw: unknown, units: Units): SavedLocation['weather'] | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const w = raw as Record<string, unknown>;

  const temp = w.temperature as { value?: number; unit?: string } | undefined;
  if (temp && typeof temp.value === 'number' && (temp.unit === 'C' || temp.unit === 'F')) {
    return {
      temperature: { value: temp.value, unit: temp.unit },
      code: Number(w.code ?? 0),
      fetchedAt: Number(w.fetchedAt ?? Date.now()),
    };
  }

  if (typeof w.tempC === 'number') {
    return {
      temperature: {
        value: w.tempC,
        unit: units === 'imperial' ? 'F' : 'C',
      },
      code: Number(w.code ?? 0),
      fetchedAt: Number(w.fetchedAt ?? Date.now()),
    };
  }

  return undefined;
}

function normalizeLocation(raw: unknown): SavedLocation | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;

  const units: Units = r.units === 'imperial' ? 'imperial' : 'metric';

  return {
    id: String(r.id ?? crypto.randomUUID()),
    name: String(r.name ?? ''),
    latitude: Number(r.latitude ?? 0),
    longitude: Number(r.longitude ?? 0),
    units,
    weather: normalizeWeather(r.weather, units),
    status: (r.status as SavedLocation['status']) ?? 'idle',
    error: typeof r.error === 'string' ? r.error : undefined,
  };
}

export function SavedLocationsProvider({ children }: { children: React.ReactNode }) {
  const [locations, dispatch] = useLocalStorage<SavedLocation[], Action>(
    'saved-locations',
    savedLocationsReducer,
    [],
  );

  const migratedRef = useRef(false);

  useEffect(() => {
    if (migratedRef.current) return;
    migratedRef.current = true;

    const hasLegacy = locations.some((l) => l.weather && !('temperature' in l.weather));
    if (!hasLegacy) return;

    const migrated = locations.map((l) => normalizeLocation(l)).filter(Boolean) as SavedLocation[];

    dispatch({ type: 'REPLACE_LOCATIONS', payload: migrated });
  }, [locations, dispatch]);

  const value = useMemo(() => ({ locations, dispatch }), [locations, dispatch]);

  return <SavedLocationsContext.Provider value={value}>{children}</SavedLocationsContext.Provider>;
}

export function useSavedLocations() {
  const context = useContext(SavedLocationsContext);
  if (!context) {
    throw new Error('useSavedLocations must be used within SavedLocationsProvider');
  }
  return context;
}

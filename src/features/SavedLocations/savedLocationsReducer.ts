// src/features/SavedLocations/savedLocationsReducer.ts

export type Units = 'metric' | 'imperial';
export type Status = 'idle' | 'loading' | 'success' | 'error';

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
  | { type: 'ADD_LOCATION'; payload: SavedLocation }
  | { type: 'REMOVE_LOCATION'; payload: string } // id
  | { type: 'START_REFETCH'; payload: string }   // id
  | { 
      type: 'FINISH_REFETCH'; 
      payload: { 
        id: string; 
        status: Status; 
        weather?: SavedLocation['weather']; 
        error?: string 
      } 
    };

export function savedLocationsReducer(state: SavedLocation[], action: Action): SavedLocation[] {
  switch (action.type) {
    case 'ADD_LOCATION':
      // 1. Проверяем, есть ли уже локация с такими координатами (чтобы не дублировать)
      const isDuplicate = state.some(
        (loc) => loc.latitude === action.payload.latitude && loc.longitude === action.payload.longitude
      );
      
      // Если дубликат — возвращаем текущий стейт без изменений
      if (isDuplicate) return state;
      
      // Если нет — добавляем
      return [...state, action.payload];

    case 'REMOVE_LOCATION':
      return state.filter((loc) => loc.id !== action.payload);
      
    case 'START_REFETCH':
      return state.map((loc) => 
        loc.id === action.payload 
          ? { ...loc, status: 'loading', error: undefined } 
          : loc
      );

    case 'FINISH_REFETCH':
      return state.map((loc) => 
        loc.id === action.payload.id 
          ? { 
              ...loc, 
              status: action.payload.status, 
              // Обновляем погоду, если она пришла, иначе оставляем старую
              weather: action.payload.weather || loc.weather,
              error: action.payload.error 
            } 
          : loc
      );
      
    default:
      return state;
  }
}
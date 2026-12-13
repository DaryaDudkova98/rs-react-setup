import { createContext, useContext } from 'react';

type Units = 'metric' | 'imperial';

interface SearchContextType {
  city: string;
  setCity: (value: string) => void;
  units: Units;
  setUnits: (value: Units) => void;
}

export const SearchContext = createContext<SearchContextType | null>(null);

export const useSearchContext = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearchContext must be used within SearchProvider');
  }
  return context;
};

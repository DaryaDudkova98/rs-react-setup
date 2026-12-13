import { useEffect, useReducer } from "react";

export function useLocalStorage<T, A>(
  key: string,
  reducer: (state: T, action: A) => T,
  initialState: T,
) {
  const [state, dispatch] = useReducer(reducer, initialState, (initial) => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initial;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch (error) {
      console.error(`Error writing to localStorage key "${key}":`, error);
    }
  }, [key, state]);

  return [state, dispatch] as const;
}

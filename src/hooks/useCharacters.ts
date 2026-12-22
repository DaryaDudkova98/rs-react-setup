import { useEffect, useState } from 'react';
import { fetchCharacters } from '../api/characters';
import type { CharacterListResponse } from '../api/types';

export function useCharacters(page: number, search: string) {
  const [data, setData] = useState<CharacterListResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    fetchCharacters(page, search)
      .then((result) => {
        if (!cancelled) {
          setData(result);
          setError(false);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [page, search]);

  return { data, loading, error };
}

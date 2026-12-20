import { useEffect, useState } from 'react';
import { fetchCharacter } from '../api/characters';
import type { Character } from '../api/types';

type CharacterState = {
  loadedId: string | undefined;
  data: Character | null;
  error: boolean;
};

export function useCharacter(id: string | undefined) {
  const [state, setState] = useState<CharacterState>({
    loadedId: undefined,
    data: null,
    error: false,
  });

  useEffect(() => {
    if (!id) return;
    let cancelled = false;

    fetchCharacter(id)
      .then((result) => {
        if (!cancelled) {
          setState({ loadedId: id, data: result, error: false });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setState({ loadedId: id, data: null, error: true });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  const isCurrent = Boolean(id) && state.loadedId === id;

  return {
    data: isCurrent ? state.data : null,
    loading: Boolean(id) && !isCurrent,
    error: isCurrent ? state.error : false,
  };
}

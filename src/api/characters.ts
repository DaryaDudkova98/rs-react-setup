import type { Character, CharacterListResponse } from './types';

const BASE_URL = 'https://rickandmortyapi.com/api';

export async function fetchCharacters(
  page: number,
  search: string,
): Promise<CharacterListResponse> {
  const params = new URLSearchParams({ page: String(page) });
  if (search) params.set('name', search);

  const res = await fetch(`${BASE_URL}/character?${params.toString()}`);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return (await res.json()) as CharacterListResponse;
}

export async function fetchCharacter(id: string): Promise<Character> {
  const res = await fetch(`${BASE_URL}/character/${id}`);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return (await res.json()) as Character;
}

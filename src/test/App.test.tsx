import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';

const mockCharactersResponse = {
  info: { count: 1, pages: 1, next: null, prev: null },
  results: [
    {
      id: 1,
      name: 'Rick Sanchez',
      status: 'Alive',
      species: 'Human',
      type: '',
      gender: 'Male',
      origin: { name: 'Earth (C-137)', url: '' },
      location: { name: 'Citadel of Ricks', url: '' },
      image: 'https://rickandmortyapi.com',
      episode: ['https://rickandmortyapi.com'],
      url: '',
      created: '',
    },
  ],
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe('App', () => {
  it('renders catalog on start', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockCharactersResponse),
    } as Response);

    render(<App />);

    expect((await screen.findAllByText('Rick Sanchez')).length).toBeGreaterThan(0);
    expect(fetchSpy).toHaveBeenCalled();
  });
});

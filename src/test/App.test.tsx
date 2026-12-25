import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';

const mockProducts = [
  {
    id: 1,
    title: 'Regency Silk Shawl',
    price: 45.0,
    description: 'Fine silk shawl',
    category: "women's clothing",
    image: 'https://fakestoreapi.com',
  },
];

afterEach(() => {
  vi.restoreAllMocks();
});

describe('App', () => {
  it('renders product catalog', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockProducts),
    } as Response);

    render(<App />);

    expect(
      await screen.findByRole('heading', { name: /this season's collection/iu }),
    ).toBeInTheDocument();
    expect(screen.getByText('Regency Silk Shawl')).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });
});

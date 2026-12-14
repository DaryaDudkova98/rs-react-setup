import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { HourlyForecast } from '../features/HourlyForecast';
import { useSearchContext } from '../shared/context/SearchContext';

vi.mock('../shared/context/SearchContext', () => ({
  useSearchContext: vi.fn(),
}));

describe('HourlyForecast', () => {
  it('shows fallback when there is no data', () => {
    vi.mocked(useSearchContext).mockReturnValue({
      city: '',
      setCity: vi.fn(),
      units: 'metric',
      setUnits: vi.fn(),
      search: vi.fn(),
      isLoading: false,
      error: null,
      weather: null,
      hourly: [],
      location: null,
    });

    render(<HourlyForecast />);

    expect(screen.getByText(/no data yet/i)).toBeInTheDocument();
  });

  it('renders first six hours and highlights Now', () => {
    const hourly = [
      { time: '2026-12-14T12:00', temperature: 12.4 },
      { time: '2026-12-14T13:00', temperature: 13.1 },
      { time: '2026-12-14T14:00', temperature: 14.0 },
      { time: '2026-12-14T15:00', temperature: 14.5 },
      { time: '2026-12-14T16:00', temperature: 13.9 },
      { time: '2026-12-14T17:00', temperature: 12.2 },
      { time: '2026-12-14T18:00', temperature: 11.0 },
    ];

    vi.mocked(useSearchContext).mockReturnValue({
      city: 'London',
      setCity: vi.fn(),
      units: 'metric',
      setUnits: vi.fn(),
      search: vi.fn(),
      isLoading: false,
      error: null,
      weather: null,
      hourly,
      location: null,
    });

    render(<HourlyForecast />);

    expect(screen.getByText('Now')).toBeInTheDocument();

    const items = screen.getAllByText(/°/);
    expect(items.length).toBe(6);

    const nowCard = screen.getByText('Now').closest('.hourly-forecast__item');
    expect(nowCard).toHaveClass('hourly-forecast__item--now');
    expect(nowCard).toHaveTextContent('12°');
  });
});

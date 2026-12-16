import { renderHook, waitFor } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  SavedLocationsProvider,
  useSavedLocations,
} from '../features/SavedLocations/SavedLocationsContext';

describe('SavedLocationsContext', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('throws when useSavedLocations is used outside the provider', () => {
    expect(() => renderHook(() => useSavedLocations())).toThrow(
      'useSavedLocations must be used within SavedLocationsProvider',
    );
  });

  it('migrates legacy tempC for imperial units to { value, unit: "F" }', async () => {
    localStorage.setItem(
      'saved-locations',
      JSON.stringify([
        {
          id: '1',
          name: 'London',
          latitude: 51.5,
          longitude: -0.13,
          units: 'imperial',
          status: 'success',
          weather: { tempC: 72, code: 0, fetchedAt: 1 },
        },
      ]),
    );

    const { result } = renderHook(() => useSavedLocations(), {
      wrapper: SavedLocationsProvider,
    });

    await waitFor(() => {
      expect(result.current.locations[0].weather?.temperature).toEqual({
        value: 72,
        unit: 'F',
      });
    });
  });

  it('migrates legacy tempC for metric units to { value, unit: "C" }', async () => {
    localStorage.setItem(
      'saved-locations',
      JSON.stringify([
        {
          id: '2',
          name: 'Paris',
          latitude: 48.85,
          longitude: 2.35,
          units: 'metric',
          status: 'success',
          weather: { tempC: 20, code: 0, fetchedAt: 1 },
        },
      ]),
    );

    const { result } = renderHook(() => useSavedLocations(), {
      wrapper: SavedLocationsProvider,
    });

    await waitFor(() => {
      expect(result.current.locations[0].weather?.temperature).toEqual({
        value: 20,
        unit: 'C',
      });
    });
  });

  it('keeps already-migrated temperature data unchanged', async () => {
    localStorage.setItem(
      'saved-locations',
      JSON.stringify([
        {
          id: '3',
          name: 'Berlin',
          latitude: 52.52,
          longitude: 13.4,
          units: 'metric',
          status: 'success',
          weather: {
            temperature: { value: 18, unit: 'C' },
            code: 0,
            fetchedAt: 1,
          },
        },
      ]),
    );

    const { result } = renderHook(() => useSavedLocations(), {
      wrapper: SavedLocationsProvider,
    });

    expect(result.current.locations[0].weather?.temperature).toEqual({
      value: 18,
      unit: 'C',
    });
  });

  it('keeps locations without weather as-is', async () => {
    localStorage.setItem(
      'saved-locations',
      JSON.stringify([
        {
          id: '4',
          name: 'Madrid',
          latitude: 40.4,
          longitude: -3.7,
          units: 'metric',
          status: 'idle',
        },
      ]),
    );

    const { result } = renderHook(() => useSavedLocations(), {
      wrapper: SavedLocationsProvider,
    });

    await waitFor(() => {
      expect(result.current.locations).toHaveLength(1);
      expect(result.current.locations[0].weather).toBeUndefined();
      expect(result.current.locations[0].units).toBe('metric');
    });
  });

  it('migrates legacy tempC when units is metric', async () => {
    localStorage.setItem(
      'saved-locations',
      JSON.stringify([
        {
          id: '5',
          name: 'Rome',
          latitude: 41.9,
          longitude: 12.5,
          units: 'metric',
          status: 'success',
          weather: { tempC: 22, code: 0, fetchedAt: 1 },
        },
      ]),
    );

    const { result } = renderHook(() => useSavedLocations(), {
      wrapper: SavedLocationsProvider,
    });

    await waitFor(() => {
      expect(result.current.locations[0].weather?.temperature).toEqual({
        value: 22,
        unit: 'C',
      });
    });
  });

  it('handles corrupted localStorage without crashing', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    localStorage.setItem('saved-locations', '{not-a-json');

    const { result } = renderHook(() => useSavedLocations(), {
      wrapper: SavedLocationsProvider,
    });

    expect(result.current.locations).toEqual([]);
    errorSpy.mockRestore();
  });
});

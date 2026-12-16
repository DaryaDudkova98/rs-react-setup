import { describe, it, expect } from 'vitest';
import { savedLocationsReducer } from '../features/SavedLocations/savedLocationsReducer';
import type { SavedLocation } from '../features/SavedLocations/savedLocationsReducer';

const mockLocation: SavedLocation = {
  id: '1',
  name: 'London',
  latitude: 51.5,
  longitude: -0.1,
  units: 'metric',
  status: 'idle',
};

describe('savedLocationsReducer', () => {
  it('adds a new location', () => {
    const state = savedLocationsReducer([], {
      type: 'ADD_LOCATION',
      payload: mockLocation,
    });
    expect(state).toHaveLength(1);
    expect(state[0].name).toBe('London');
  });

  it('prevents duplicate locations', () => {
    const state = savedLocationsReducer([mockLocation], {
      type: 'ADD_LOCATION',
      payload: mockLocation,
    });
    expect(state).toHaveLength(1);
  });

  it('removes a location', () => {
    const state = savedLocationsReducer([mockLocation], {
      type: 'REMOVE_LOCATION',
      payload: '1',
    });
    expect(state).toHaveLength(0);
  });

  it('sets status to loading on START_REFETCH', () => {
    const state = savedLocationsReducer([mockLocation], {
      type: 'START_REFETCH',
      payload: '1',
    });
    expect(state[0].status).toBe('loading');
  });

  it('updates weather and status on FINISH_REFETCH', () => {
    const weather = {
      temperature: { value: 20, unit: 'C' as const },
      code: 0,
      fetchedAt: Date.now(),
    };
    const state = savedLocationsReducer([mockLocation], {
      type: 'FINISH_REFETCH',
      payload: { id: '1', status: 'success', weather },
    });
    expect(state[0].status).toBe('success');
    expect(state[0].weather).toEqual(weather);
  });

  it('replaces all locations on REPLACE_LOCATIONS (migration)', () => {
    const migrated: SavedLocation[] = [
      {
        ...mockLocation,
        weather: {
          temperature: { value: 20, unit: 'C' },
          code: 0,
          fetchedAt: Date.now(),
        },
      },
    ];
    const state = savedLocationsReducer([mockLocation], {
      type: 'REPLACE_LOCATIONS',
      payload: migrated,
    });
    expect(state).toEqual(migrated);
  });
});

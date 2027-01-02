import { describe, it, expect } from 'vitest';
import { getErrorMessage } from '../utils/errorMessage';

describe('getErrorMessage', () => {
  it('returns Unknown error for non-Error', () => {
    expect(getErrorMessage('oops')).toBe('Unknown error');
    expect(getErrorMessage(null)).toBe('Unknown error');
  });

  it('returns network message when status is undefined', () => {
    expect(getErrorMessage(new Error('Failed to fetch'))).toBe(
      "Couldn't connect. Check your connection and try again.",
    );
  });

  it('returns rate limit message for 403', () => {
    expect(getErrorMessage(Object.assign(new Error('x'), { status: 403 }))).toBe(
      'Too many requests. Please wait a minute and try again.',
    );
  });

  it('returns Not found for 404', () => {
    expect(getErrorMessage(Object.assign(new Error('x'), { status: 404 }))).toBe('Not found.');
  });

  it('returns invalid request message for 422', () => {
    expect(getErrorMessage(Object.assign(new Error('x'), { status: 422 }))).toBe(
      'Invalid request. Check your query.',
    );
  });

  it('returns server unavailable message for 500+', () => {
    expect(getErrorMessage(Object.assign(new Error('x'), { status: 500 }))).toBe(
      'GitHub server is unavailable. Try again later.',
    );
    expect(getErrorMessage(Object.assign(new Error('x'), { status: 502 }))).toBe(
      'GitHub server is unavailable. Try again later.',
    );
  });

  it('returns Unknown error for other statuses', () => {
    expect(getErrorMessage(Object.assign(new Error('x'), { status: 400 }))).toBe('Unknown error');
  });
});

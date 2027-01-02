import type { ApiError } from '../api/github';

export function getErrorMessage(error: unknown): string {
  if (!(error instanceof Error)) {
    return 'Unknown error';
  }
  const status = (error as ApiError).status;
  if (status === undefined) {
    return "Couldn't connect. Check your connection and try again.";
  }
  if (status === 403) {
    return 'Too many requests. Please wait a minute and try again.';
  }
  if (status === 404) {
    return 'Not found.';
  }
  if (status === 422) {
    return 'Invalid request. Check your query.';
  }
  if (status >= 500) {
    return 'GitHub server is unavailable. Try again later.';
  }
  return 'Unknown error';
}

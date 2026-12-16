import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { ErrorBoundary } from '../app/ErrorBoundary';

describe('ErrorBoundary', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders fallback on error and resets on retry', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    let shouldThrow = true;
    const ProblemChild = () => {
      if (shouldThrow) {
        throw new Error('Test error');
      }
      return <div>Recovered content</div>;
    };

    render(
      <ErrorBoundary>
        <ProblemChild />
      </ErrorBoundary>,
    );

    expect(screen.getByText(/oops! something went wrong/iu)).toBeInTheDocument();

    shouldThrow = false;
    const retryBtn = screen.getByRole('button', { name: /try again/iu });
    fireEvent.click(retryBtn);

    expect(screen.getByText('Recovered content')).toBeInTheDocument();
    expect(screen.queryByText(/oops! something went wrong/iu)).not.toBeInTheDocument();

    errorSpy.mockRestore();
  });
});

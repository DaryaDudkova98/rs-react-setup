import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ExploreError } from '../components/ExploreError/ExploreError';

describe('ExploreError', () => {
  it('renders default message', () => {
    render(<ExploreError onRetry={() => {}} />);
    expect(screen.getByText('Request failed')).toBeInTheDocument();
  });

  it('renders custom message', () => {
    render(<ExploreError onRetry={() => {}} message="GitHub API error: 500" />);
    expect(screen.getByText('GitHub API error: 500')).toBeInTheDocument();
  });
});

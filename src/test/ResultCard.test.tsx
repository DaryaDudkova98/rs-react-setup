import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ResultCard } from '../components/ResultCard/ResultCard';

const user = { id: 1, login: 'octocat', avatar_url: 'a', html_url: 'u' };
const repo = {
  id: 2,
  full_name: 'octo/repo',
  description: 'desc',
  stargazers_count: 5,
  html_url: 'r',
};

describe('ResultCard', () => {
  it('renders user', () => {
    render(
      <ul>
        <ResultCard item={user} />
      </ul>,
    );
    expect(screen.getByText('octocat')).toBeInTheDocument();
  });

  it('renders repo', () => {
    render(
      <ul>
        <ResultCard item={repo} />
      </ul>,
    );
    expect(screen.getByText('octo/repo')).toBeInTheDocument();
    expect(screen.getByText(/5/u)).toBeInTheDocument();
  });
});

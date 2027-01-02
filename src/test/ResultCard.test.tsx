import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ResultCard } from '../components/ResultCard/ResultCard';
import { useSearchStore } from '../store/searchStore';

const user = { id: 1, login: 'octocat', avatar_url: 'a', html_url: 'u' };
const repo = {
  id: 2,
  name: 'repo',
  full_name: 'octo/repo',
  description: 'desc',
  stargazers_count: 5,
  html_url: 'r',
  owner: { login: 'octo' },
};

beforeEach(() => {
  useSearchStore.setState({ selectedItem: null, isDetailOpen: false });
});

describe('ResultCard render', () => {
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
    expect(screen.getByText((_, el) => el?.textContent === 'octo/repo')).toBeInTheDocument();
    expect(screen.getByText(/5/u)).toBeInTheDocument();
  });
});

describe('ResultCard click', () => {
  it('opens user detail on click', () => {
    render(
      <ul>
        <ResultCard item={user} />
      </ul>,
    );
    fireEvent.click(screen.getByRole('button'));
    expect(useSearchStore.getState().selectedItem).toEqual({
      type: 'user',
      username: 'octocat',
    });
    expect(useSearchStore.getState().isDetailOpen).toBe(true);
  });

  it('opens repo detail on click', () => {
    render(
      <ul>
        <ResultCard item={repo} />
      </ul>,
    );
    fireEvent.click(screen.getByRole('button'));
    expect(useSearchStore.getState().selectedItem).toEqual({
      type: 'repo',
      owner: 'octo',
      name: 'repo',
    });
    expect(useSearchStore.getState().isDetailOpen).toBe(true);
  });
});

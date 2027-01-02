import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { DetailContent } from '../components/DetailModal/DetailContent';
import type { GitHubUserDetail, GitHubRepoDetail } from '../api/github';

const user: GitHubUserDetail = {
  id: 1,
  login: 'octocat',
  avatar_url: 'a',
  html_url: 'u',
  name: 'Octo Cat',
  bio: 'bio',
  company: null,
  location: null,
  followers: 10,
  following: 5,
  public_repos: 3,
};

const repo: GitHubRepoDetail = {
  id: 2,
  name: 'repo',
  full_name: 'octo/repo',
  description: 'desc',
  html_url: 'r',
  stargazers_count: 7,
  forks_count: 2,
  language: 'TypeScript',
  owner: { login: 'octo', avatar_url: 'oa' },
};

describe('DetailContent', () => {
  it('renders user with name and login link', () => {
    render(<DetailContent data={user} />);
    expect(screen.getByText('Octo Cat')).toBeInTheDocument();
    const link = screen.getByRole('link', { name: /octocat/u });
    expect(link).toHaveAttribute('href', 'u');
    expect(screen.getByText('bio')).toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('renders user without name (login as title, no @login line)', () => {
    render(<DetailContent data={{ ...user, name: null, bio: null }} />);
    expect(screen.getByText('octocat')).toBeInTheDocument();
    expect(screen.queryByText(/@octocat/u)).not.toBeInTheDocument();
  });

  it('renders repo', () => {
    render(<DetailContent data={repo} />);
    expect(screen.getByText((_, el) => el?.textContent === 'octo/repo')).toBeInTheDocument();
    expect(screen.getByText('desc')).toBeInTheDocument();
    expect(screen.getByText('7')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
  });

  it('renders repo with null language as dash', () => {
    render(<DetailContent data={{ ...repo, language: null, description: null }} />);
    expect(screen.getByText('—')).toBeInTheDocument();
  });
});

import { ResultCard } from '../ResultCard/ResultCard';
import type { GitHubUser, GitHubRepo, SearchResponse } from '../../api/github';
import './SearchResults.css';

interface SearchResultsProps {
  data: SearchResponse<GitHubUser | GitHubRepo>;
}

export function SearchResults({ data }: SearchResultsProps) {
  if (data.items.length === 0) {
    return <p className="explore-page__empty">Nothing found. Try a different query.</p>;
  }

  return (
    <ul className="explore-page__list">
      {data.items.map((item) => (
        <ResultCard key={item.id} item={item} />
      ))}
    </ul>
  );
}

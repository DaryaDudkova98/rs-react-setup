import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { SearchBar } from '../components/SearchBar/SearchBar';
import { Pagination } from '../components/Pagination/Pagination';
import { SearchResults } from '../components/SearchResults/SearchResults';
import { Spinner } from '../components/Spinner/Spinner';
import { ExploreError } from '../components/ExploreError/ExploreError';
import { searchGithub, type GitHubUser, type GitHubRepo, type SearchResponse } from '../api/github';
import { useSearchStore } from '../store/searchStore';
import './ExplorePage.css';

export function ExplorePage() {
  const { type, query, page, perPage, setPage } = useSearchStore();

  const { data, isLoading, isError, error, refetch } = useQuery<
    SearchResponse<GitHubUser | GitHubRepo>
  >({
    queryKey: ['search', type, query, page, perPage],
    queryFn: () => searchGithub<GitHubUser | GitHubRepo>(type, query, page, perPage),
    enabled: query.trim().length > 0,
    placeholderData: keepPreviousData,
  });

  const maxPage = data ? Math.max(1, Math.floor(Math.min(data.total_count, 1000) / perPage)) : 0;
  const hasNext = data !== undefined && page < maxPage && data.items.length >= perPage;

  return (
    <div className="explore-page">
      <SearchBar />

      {isLoading && (
        <div className="explore-page__status">
          <Spinner size={48} />
        </div>
      )}

      {isError && (
        <ExploreError
          onRetry={() => refetch()}
          message={error instanceof Error ? error.message : 'Request failed'}
        />
      )}

      {data && (
        <>
          <p className="explore-page__count">Found: {data.total_count}</p>
          <SearchResults data={data} />
        </>
      )}

      <Pagination
        page={data ? page : 0}
        maxPage={maxPage}
        hasNext={hasNext}
        onPrev={() => setPage(page - 1)}
        onNext={() => setPage(page + 1)}
      />
    </div>
  );
}

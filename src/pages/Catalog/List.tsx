import { useEffect, useState } from 'react';
import { useSearchParams, Link, useLocation, useParams } from 'react-router-dom';
import { useCharacters } from '../../hooks/useCharacters';
import type { Character } from '../../api/types';
import { Hero } from './Hero';
import { Search } from './Search';
import { Pagination } from './Pagination';
import './list.css';

function statusClass(status: Character['status']): string {
  if (status === 'Alive') return 'alive';
  if (status === 'Dead') return 'dead';
  return 'unknown';
}

type CharacterCardProps = {
  character: Character;
  isSelected: boolean;
  searchQuery: string;
};

function CharacterCard({ character, isSelected, searchQuery }: CharacterCardProps) {
  return (
    <Link
      to={`/catalog/${character.id}${searchQuery}`}
      className={`catalog__card${isSelected ? ' catalog__card--selected' : ''}`}
    >
      <div className="catalog__card-avatar">
        <img src={character.image} alt={character.name} />
      </div>
      <div className="catalog__card-info">
        <div className="catalog__card-name">{character.name}</div>
        <div className="catalog__card-status">
          <span className={`status-dot status-dot--${statusClass(character.status)}`} />
          {character.status}
        </div>
        <span className="catalog__card-species">{character.species}</span>
      </div>
      <div className="catalog__card-episodes">
        <b>{character.episode.length}</b>
        <span>EPISODES</span>
      </div>
      <span className="catalog__card-arrow">▸</span>
    </Link>
  );
}

function useCatalogParams() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawPage = searchParams.get('page');
  const page = Number(rawPage ?? '1');
  const search = searchParams.get('search') ?? '';

  useEffect(() => {
    if (!rawPage) {
      const params = new URLSearchParams(searchParams);
      params.set('page', '1');
      setSearchParams(params, { replace: true });
    }
  }, [rawPage, searchParams, setSearchParams]);

  const handlePageChange = (nextPage: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(nextPage));
    setSearchParams(params);
  };

  const handleSearch = (query: string) => {
    const params = new URLSearchParams(searchParams);
    if (query) params.set('search', query);
    else params.delete('search');
    params.set('page', '1');
    setSearchParams(params);
  };

  return { page, search, handlePageChange, handleSearch };
}

type EmptyStateProps = {
  hasSearch: boolean;
  onReset: () => void;
};

function EmptyState({ hasSearch, onReset }: EmptyStateProps) {
  return (
    <output className="catalog__empty">
      <p className="catalog__empty-text">Nothing found</p>
      {hasSearch && (
        <button type="button" className="catalog-search__btn" onClick={onReset}>
          RESET SEARCH
        </button>
      )}
    </output>
  );
}

export function List() {
  const { page, search, handlePageChange, handleSearch } = useCatalogParams();
  const { search: rawSearch } = useLocation();
  const { id: selectedId } = useParams();
  const [randomSeed] = useState(() => Math.random());
  const { data, loading, error } = useCharacters(page, search);
  const results = data?.results ?? [];
  const isEmpty = !loading && (Boolean(error) || results.length === 0);
  const featured = results.length > 0 ? results[Math.floor(randomSeed * results.length)] : null;

  return (
    <div className="catalog">
      {featured && data && (
        <Hero
          featured={featured}
          loadedCount={results.length}
          totalCount={data.info.count}
          totalPages={data.info.pages}
        />
      )}
      <Search key={search} value={search} onSearch={handleSearch} />
      {isEmpty ? (
        <EmptyState hasSearch={Boolean(search)} onReset={() => handleSearch('')} />
      ) : (
        <>
          <div className="catalog__grid">
            {results.map((character) => (
              <CharacterCard
                key={character.id}
                character={character}
                isSelected={String(character.id) === selectedId}
                searchQuery={rawSearch}
              />
            ))}
          </div>
          {data && (
            <Pagination
              currentPage={page}
              totalPages={data.info.pages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </div>
  );
}

import { useState } from 'react';
import { useSearchStore, type SearchType } from '../../store/searchStore';
import { Dropdown } from '../Dropdown/Dropdown';
import './SearchBar.css';

export function SearchBar() {
  const { type, query, setType, setQuery, setPerPage, perPage } = useSearchStore();
  const [input, setInput] = useState(query);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery(input.trim());
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        className="search-bar__input"
        type="search"
        placeholder="Search GitHub…"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        aria-label="Search query"
      />

      <Dropdown
        value={type}
        ariaLabel="Search type"
        options={[
          { value: 'users', label: 'Users' },
          { value: 'repos', label: 'Repositories' },
        ]}
        onChange={(v) => setType(v as SearchType)}
      />

      <Dropdown
        value={perPage}
        ariaLabel="Items per page"
        options={[10, 20, 30, 50, 100].map((n) => ({ value: n, label: `${n} page` }))}
        onChange={setPerPage}
      />

      <button className="search-bar__button" type="submit" aria-label="Submit search">
        Search
      </button>
    </form>
  );
}

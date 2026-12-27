import { useState } from 'react';
import './search.css';

type SearchProps = {
  value: string;
  onSearch: (query: string) => void;
};

function SearchIcon() {
  return (
    <svg
      className="catalog-search__icon"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" />
    </svg>
  );
}

export function Search({ value, onSearch }: SearchProps) {
  const [inputValue, setInputValue] = useState(value);

  const submitNow = () => {
    const query = inputValue.trim();
    if (query === value) return;
    onSearch(query);
  };

  return (
    <div className="catalog-search">
      <div className="catalog-search__scanline" />
      <SearchIcon />
      <input
        className="catalog-search__input"
        type="text"
        value={inputValue}
        placeholder="Search characters…"
        autoComplete="off"
        onChange={(event) => setInputValue(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            event.preventDefault();
            submitNow();
          }
        }}
      />
      <button type="button" className="catalog-search__btn" onClick={submitNow}>
        SCAN
      </button>
    </div>
  );
}

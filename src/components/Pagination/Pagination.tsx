import './Pagination.css';

interface PaginationProps {
  page: number;
  maxPage: number;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
}

export function Pagination({ page, maxPage, hasNext, onPrev, onNext }: PaginationProps) {
  return (
    <div className="pagination">
      <button type="button" className="pagination__button" disabled={page <= 1} onClick={onPrev}>
        Prev
      </button>

      <span className="pagination__info">
        Page {page} <span className="pagination__symbol">/</span> {maxPage}
      </span>

      <button type="button" className="pagination__button" disabled={!hasNext} onClick={onNext}>
        Next
      </button>
    </div>
  );
}

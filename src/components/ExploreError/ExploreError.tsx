import './ExploreError.css';

interface ExploreErrorProps {
  onRetry: () => void;
}

export function ExploreError({ onRetry }: ExploreErrorProps) {
  return (
    <div className="explore-error">
      <p className="explore-error__text">Request failed</p>
      <button type="button" className="explore-error__button" onClick={onRetry}>
        Retry
      </button>
    </div>
  );
}

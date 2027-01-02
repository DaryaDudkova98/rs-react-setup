import './ExploreError.css';

interface ExploreErrorProps {
  onRetry: () => void;
  message?: string;
}

export function ExploreError({ onRetry, message }: ExploreErrorProps) {
  return (
    <div className="explore-error">
      <p className="explore-error__text">{message ?? 'Request failed'}</p>
      <button type="button" className="explore-error__button" onClick={onRetry}>
        Retry
      </button>
    </div>
  );
}

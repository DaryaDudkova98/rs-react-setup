import type { GitHubUser, GitHubRepo } from '../../api/github';
import { useSearchStore } from '../../store/searchStore';
import StarIcon from '../../assets/images/star-filled.svg?react';
import './ResultCard.css';

interface ResultCardProps {
  item: GitHubUser | GitHubRepo;
}

export function ResultCard({ item }: ResultCardProps) {
  const openDetail = useSearchStore((s) => s.openDetail);
  const isRepo = 'full_name' in item;

  const handleClick = () => {
    if (isRepo) {
      openDetail({ type: 'repo', owner: item.owner.login, name: item.name });
    } else {
      openDetail({ type: 'user', username: item.login });
    }
  };

  return (
    <li className="result-card">
      <button
        type="button"
        className={`result-card__link ${isRepo ? 'result-card__link--repo' : ''}`}
        onClick={handleClick}
      >
        {isRepo ? (
          <>
            <span className="result-card__title">
              {item.owner.login}
              <span className="result-card__symbol">/</span>
              {item.name}
            </span>
            {item.description && <span className="result-card__desc">{item.description}</span>}
            <span className="result-card__meta">
              <StarIcon width={14} height={14} aria-hidden="true" />
              {item.stargazers_count}
            </span>
          </>
        ) : (
          <>
            <img
              className="result-card__avatar"
              src={item.avatar_url}
              alt=""
              width={40}
              height={40}
            />
            <span className="result-card__title">{item.login}</span>
          </>
        )}
      </button>
    </li>
  );
}

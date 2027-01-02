import type { GitHubUser, GitHubRepo } from '../../api/github';
import './ResultCard.css';

interface ResultCardProps {
  item: GitHubUser | GitHubRepo;
}

export function ResultCard({ item }: ResultCardProps) {
  const isRepo = 'full_name' in item;

  return (
    <li className="result-card">
      <a
        className="result-card__link"
        href={item.html_url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {isRepo ? (
          <>
            <span className="result-card__text">
              <span className="result-card__title">{item.full_name}</span>
              {item.description && <span className="result-card__desc">{item.description}</span>}
            </span>
            <span className="result-card__meta">★ {item.stargazers_count}</span>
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
      </a>
    </li>
  );
}

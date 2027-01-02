import type { GitHubUserDetail, GitHubRepoDetail } from '../../api/github';
import './DetailContent.css';

interface DetailContentProps {
  data: GitHubUserDetail | GitHubRepoDetail;
}

function UserDetail({ data }: { data: GitHubUserDetail }) {
  return (
    <div className="detail-content">
      <img className="detail-content__avatar" src={data.avatar_url} alt="" width={72} height={72} />
      <h2 className="detail-content__title">{data.name ?? data.login}</h2>
      {data.name && (
        <p className="detail-content__login">
          <a
            className="detail-content__title-link"
            href={data.html_url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="detail-content__symbol">@</span>
            {data.login}
          </a>
        </p>
      )}
      {data.bio && <p className="detail-content__bio">{data.bio}</p>}
      <dl className="detail-content__stats">
        <div>
          <dt>Followers</dt>
          <dd>{data.followers}</dd>
        </div>
        <div>
          <dt>Following</dt>
          <dd>{data.following}</dd>
        </div>
        <div>
          <dt>Repos</dt>
          <dd>{data.public_repos}</dd>
        </div>
      </dl>
    </div>
  );
}

function RepoDetail({ data }: { data: GitHubRepoDetail }) {
  return (
    <div className="detail-content">
      <h2 className="detail-content__title">
        {data.owner.login}
        <span className="detail-content__symbol">/</span>
        {data.name}
      </h2>
      {data.description && <p className="detail-content__bio">{data.description}</p>}
      <dl className="detail-content__stats">
        <div>
          <dt>Stars</dt>
          <dd>{data.stargazers_count}</dd>
        </div>
        <div>
          <dt>Forks</dt>
          <dd>{data.forks_count}</dd>
        </div>
        <div>
          <dt>Language</dt>
          <dd>{data.language ?? '—'}</dd>
        </div>
      </dl>
    </div>
  );
}

export function DetailContent({ data }: DetailContentProps) {
  return 'login' in data ? <UserDetail data={data} /> : <RepoDetail data={data} />;
}

import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useCharacter } from '../../hooks/useCharacter';
import type { Character } from '../../api/types';
import { NotFound } from '../NotFound/NotFound';
import './detail.css';

function statusClass(status: Character['status']): string {
  if (status === 'Alive') return 'alive';
  if (status === 'Dead') return 'dead';
  return 'unknown';
}

function DossierContent({ character }: { character: Character }) {
  return (
    <div className="dossier__filled">
      <div className="dossier__avatar">
        <div className="dossier__avatar-inner">
          <img src={character.image} alt={character.name} />
        </div>
      </div>
      <div className="dossier__main">
        <h2 className="dossier__name">{character.name}</h2>
        <div className="dossier__status">
          <span className={`status-dot status-dot--${statusClass(character.status)}`} />
          {character.status}
        </div>
      </div>
      <div className="dossier__fields">
        <div className="dossier__field dossier__field--cool">
          <span>SPECIES</span>
          <b>{character.species}</b>
        </div>
        <div className="dossier__field dossier__field--cool">
          <span>GENDER</span>
          <b>{character.gender}</b>
        </div>
        <div className="dossier__field">
          <span>ORIGIN</span>
          <b>{character.origin.name}</b>
        </div>
        <div className="dossier__field">
          <span>LOCATION</span>
          <b>{character.location.name}</b>
        </div>
        <div className="dossier__field dossier__field--hot">
          <span>EPISODES SCANNED</span>
          <b>{character.episode.length}</b>
        </div>
        <div className="dossier__field dossier__field--hot">
          <span>SPECIMEN ID</span>
          <b>#{character.id}</b>
        </div>
      </div>
    </div>
  );
}

export function Detail() {
  const { id } = useParams();
  const { search } = useLocation();
  const navigate = useNavigate();
  const { data, loading, error } = useCharacter(id);

  const handleClose = () => {
    navigate(`/catalog${search}`);
  };

  return (
    <aside className="dossier" aria-label="Character dossier">
      <div className="dossier__bar">
        <div className="dossier__label">
          <span className="dossier__mini-portal" />
          <span>SPECIMEN DOSSIER CONSOLE</span>
        </div>
      </div>

      <button
        type="button"
        className="dossier__close"
        aria-label="Close dossier"
        onClick={handleClose}
      >
        ✕
      </button>

      <div className="dossier__body">
        {loading && (
          <output className="dossier__loading">
            <div className="dossier__spinner" />
            <div className="dossier__warp-text">SCANNING SPECIMEN…</div>
          </output>
        )}

        {error && <NotFound />}

        {data && <DossierContent character={data} />}
      </div>
    </aside>
  );
}

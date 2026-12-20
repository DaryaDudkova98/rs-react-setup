import { Link, useLocation } from 'react-router-dom';
import type { Character } from '../../api/types';
import './hero.css';

type HeroProps = {
  featured: Character;
  loadedCount: number;
  totalCount: number;
  totalPages: number;
};

function statusClass(status: Character['status']): string {
  if (status === 'Alive') return 'alive';
  if (status === 'Dead') return 'dead';
  return 'unknown';
}

function FeaturedCard({ featured, search }: { featured: Character; search: string }) {
  return (
    <div className="catalog-hero__featured">
      <div className="catalog-hero__featured-tag">◈ FEATURED SPECIMEN</div>
      <div className="catalog-hero__featured-ring">
        <div className="catalog-hero__featured-inner">
          <img src={featured.image} alt={featured.name} />
        </div>
      </div>
      <div className="catalog-hero__featured-name">{featured.name}</div>
      <div className="catalog-hero__featured-meta">
        <span className={`status-dot status-dot--${statusClass(featured.status)}`} />
        {featured.status} · {featured.species}
      </div>
      <Link to={`/catalog/${featured.id}${search}`} className="catalog-hero__featured-btn">
        OPEN DOSSIER →
      </Link>
    </div>
  );
}

export function Hero({ featured, loadedCount, totalCount, totalPages }: HeroProps) {
  const { search } = useLocation();

  return (
    <section className="catalog-hero">
      <div className="catalog-hero__left">
        <h1 className="catalog-hero__title">
          <span className="catalog-hero__title-accent">EVERY</span>
          <br />
          CHARACTER
          <br />
          IN ONE PORTAL
        </h1>
        <p className="catalog-hero__subtitle">
          Search the multiverse index. Pick a specimen — the dossier console slides up from the
          bottom with full scan results.
        </p>
        <div className="catalog-hero__stats">
          <div className="catalog-hero__stat">
            <b>{loadedCount}</b>
            <span>SPECIMENS</span>
          </div>
          <div className="catalog-hero__stat">
            <b>{totalCount}</b>
            <span>TOTAL</span>
          </div>
          <div className="catalog-hero__stat">
            <b>{totalPages}</b>
            <span>PAGES</span>
          </div>
        </div>
      </div>
      <FeaturedCard featured={featured} search={search} />
    </section>
  );
}

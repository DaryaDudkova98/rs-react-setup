import { Link } from 'react-router-dom';
import './not-found.css';

export function NotFound() {
  return (
    <section className="not-found">
      <div className="not-found__code" aria-hidden="true">
        404
      </div>
      <h1 className="not-found__title">CHARACTER NOT FOUND</h1>
      <p className="not-found__text">
        This page fell into a portal and never came back. Even Rick couldn&apos;t track the signal.
        Try heading home before the Council of Ricks notices.
      </p>
      <Link to="/catalog" className="not-found__back-btn">
        BACK TO CATALOG
      </Link>
    </section>
  );
}

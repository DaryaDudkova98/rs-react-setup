// src/layout/Footer.tsx
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { renderLacePaths } from './lace';
import './Footer.css';

function FooterWave() {
  const waveRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svg = waveRef.current;
    if (!svg) return;
    renderLacePaths(svg);

    let timer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => renderLacePaths(svg), 120);
    };
    window.addEventListener('resize', onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <svg ref={waveRef} className="footer-wave" aria-hidden="true">
      <path className="lace-fill" />
      <g className="lace-ring" />
      <path className="lace-inner" />
      <path className="lace-stitch" />
      <path className="lace-outline" />
      <g className="lace-pico" />
      <g className="lace-fleur" />
    </svg>
  );
}

function FooterBottom() {
  return (
    <div className="footer-bottom">
      <small>© 2026 Bridgerton Shop. All sensibilities reserved.</small>
      <div className="socials">
        <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
        </a>
        <a href="https://t.me" target="_blank" rel="noreferrer" aria-label="Telegram">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M21 4 L3 11 l5.5 2 L10 19 l3-4 5 3z M8.5 13 L19 5.5" />
          </svg>
        </a>
        <a href="https://pinterest.com" target="_blank" rel="noreferrer" aria-label="Pinterest">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="12" r="9" />
            <path
              d="M12 7 c-2.6 0-4 1.8-4 3.6 0 1.2.6 2.2 1.6 2.6 l.5-1.8 c-.4-.4-.6-.9-.6-1.4 0-1.2 1-2.2 2.5-2.2 1.3 0 2.2.8 2.2 2 0 1.7-.8 3.2-2 3.2 -.7 0-1.2-.5-1-1.2 l.6-2.3 -1.6 6.5"
              strokeLinecap="round"
            />
          </svg>
        </a>
      </div>
      <small>Designed in the spirit of the Regency era</small>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <FooterWave />
      <div className="footer-body">
        <div className="footer-inner">
          <div className="brand">
            <img className="brand-logo" src="/logo.svg" alt="Bridgerton Shop logo" />
            <h2>Bridgerton Shop</h2>
            <p>
              A purveyor of fine trinkets and refined delights of the Regency era. Delivered from
              London — once a season, ahead of the gossip.
            </p>
          </div>

          <nav aria-label="Shop">
            <h3>Shop</h3>
            <ul>
              <li>
                <Link to="/?category=new#catalog">Season&rsquo;s Novelties</Link>
              </li>
              <li>
                <Link to="/?category=accessories#catalog">Gloves &amp; Fans</Link>
              </li>
              <li>
                <Link to="/?category=jewelry#catalog">Jewellery</Link>
              </li>
              <li>
                <Link to="/?category=gentlemen#catalog">For Gentlemen</Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Service">
            <h3>Service</h3>
            <ul>
              <li>
                <Link to="/delivery">Delivery</Link>
              </li>
              <li>
                <Link to="/returns">Returns</Link>
              </li>
              <li>
                <Link to="/sizes">Size Guide</Link>
              </li>
              <li>
                <Link to="/faq">FAQ</Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Contacts">
            <h3>Contacts</h3>
            <ul>
              <li>
                <a href="mailto:hello@bridgerton.shop">hello@bridgerton.shop</a>
              </li>
              <li>
                <a href="tel:+375170000000">+375 (17) 000-00-00</a>
              </li>
              <li>
                <Link to="/contacts">1 Mayfair Street</Link>
              </li>
            </ul>
          </nav>
        </div>
        <FooterBottom />
      </div>
    </footer>
  );
}

export default Footer;

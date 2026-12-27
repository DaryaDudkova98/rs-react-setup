import { NavLink } from 'react-router-dom';
import { useCartStore, selectItemCount } from '../store/cartStore';
import { useTheme } from '../hooks/ThemeContext';
import logo from '../img/logo.png';
import './Header.css';

interface HeaderProps {
  onOpenCart: () => void;
}

export function Header({ onOpenCart }: HeaderProps) {
  const cartCount = useCartStore(selectItemCount);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header">
      <div className="header-inner">
        <NavLink to="/catalog" className="brand">
          <img className="brand-logo" src={logo} alt="Bridgerton Shop logo" />
          <span className="brand-text">
            <span className="brand-name">Bridgerton Shop</span>
            <span className="brand-sub">Curated wares for high society</span>
          </span>
        </NavLink>

        <nav className="header-nav" aria-label="Main navigation">
          <NavLink to="/catalog" className="header-link">
            Catalog
          </NavLink>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-outline"
            aria-label="Toggle theme"
            onClick={toggleTheme}
          >
            {theme === 'light' ? 'Dark theme' : 'Light theme'}
          </button>
          <button
            type="button"
            className="btn btn-outline"
            aria-label="Open cart"
            onClick={onOpenCart}
          >
            Cart
            <span className="badge">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

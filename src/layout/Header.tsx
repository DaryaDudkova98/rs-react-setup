import './header.css';
import { NavLink } from 'react-router-dom';

export function Header() {
  return (
    <div className="header">
      <div className="logo">
        <span className="rick">RICK</span>
        <span className="amp">&</span>
        <span className="morty">MORTY</span>
        <span className="catalog">CATALOG</span>
      </div>
      <NavLink to="/catalog">catalog</NavLink>
      <NavLink to="/about">about</NavLink>
    </div>
  );
}

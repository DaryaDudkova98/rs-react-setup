import './header.css';
import sunIcon from '../../shared/assets/img/icon-sun.svg';

export function Header() {
  return (
    <div>
      <header className="header">
        <img src={sunIcon} alt="icon-sun" />
        <h1 className="title">Weather Dashboard</h1>
      </header>
    </div>
  );
}

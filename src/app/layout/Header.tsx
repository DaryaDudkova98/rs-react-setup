import { useState } from 'react';
import './header.css';
import sunIcon from '../../shared/assets/img/icon-sun.svg';

export function Header() {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('Test error triggered from Header');
  }

  return (
    <div>
      <header className="header">
        <img src={sunIcon} alt="icon-sun" />
        <h1 className="title">Weather Dashboard</h1>
        <button type="button" className="header__error-btn" onClick={() => setShouldThrow(true)}>
          Trigger error
        </button>
      </header>
    </div>
  );
}

import './Header.css';
import GithubLogo from '../assets/images/github-logo.svg?react';
import { ThemeToggle } from '../components/ThemeToggle/ThemeToggle';

export function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">
          <GithubLogo width={28} height={28} aria-hidden="true" />
          <h1 className="logo-subtitle">GitHub explorer</h1>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}

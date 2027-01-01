import { useThemeStore } from '../../store/themeStore';
import SunIcon from '../../assets/images/andrsrxn--sun.svg?react';
import MoonStarIcon from '../../assets/images/andrsrxn--moon-star.svg?react';
import './ThemeToggle.css';

export function ThemeToggle() {
  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);
  const isDark = theme === 'dark';

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      type="button"
    >
      {isDark ? (
        <SunIcon width={20} height={20} aria-hidden="true" />
      ) : (
        <MoonStarIcon width={20} height={20} aria-hidden="true" />
      )}
    </button>
  );
}

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole GitHub Explorer here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
import { useEffect } from 'react';
import { Header } from './layout/Header';
import { ExplorePage } from './pages/ExplorePage';
import { useThemeStore } from './store/themeStore';
import { Footer } from './layout/Footer';

export function App() {
  const theme = useThemeStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <div className="app">
      <Header />
      <main>
        <ExplorePage />
      </main>
      <Footer />
    </div>
  );
}

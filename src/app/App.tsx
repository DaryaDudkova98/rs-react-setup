import { Header } from './layout/Header';
import { Footer } from './layout/Footer';
import { SearchPage } from '../pages/SearchPage';
import { ErrorBoundary } from './ErrorBoundary';

export function App() {
  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <ErrorBoundary>
          <SearchPage />
        </ErrorBoundary>
      </main>

      <Footer />
    </div>
  );
}

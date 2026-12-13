import { Header } from './layout/Header';
import { Footer } from './layout/Footer';
import { SearchPage } from '../pages/SearchPage';
import './App.css';

export function App() {
  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <SearchPage />
      </main>

      <Footer />
    </div>
  );
}

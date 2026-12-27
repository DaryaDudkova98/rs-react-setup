import { Background } from './Background';
import { Header } from './Header';
import { Outlet } from 'react-router-dom';
import { Footer } from './Footer';

export function Layout() {
  return (
    <div className="page">
      <Background />
      <Header />
      <main>
        <Outlet></Outlet>
      </main>
      <Footer />
    </div>
  );
}

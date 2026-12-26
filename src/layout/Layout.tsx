import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { CartFlyout } from './CartFlyout';
import './Layout.css';

export function Layout() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="layout">
      <Header onOpenCart={() => setIsCartOpen(true)} cartCount={0} />

      <main className="main">
        <Outlet />
      </main>

      <Footer />

      <CartFlyout isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}

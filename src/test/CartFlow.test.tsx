import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Layout } from '../layout/Layout';
import { ThemeProvider } from '../hooks/ThemeContext';
import { CatalogPage } from '../pages/CatalogPage';
import { CartPage } from '../pages/CartPage';
import { useCartStore } from '../store/cartStore';

const mockUseProducts = vi.fn();
vi.mock('../hooks/useProducts', () => ({ useProducts: () => mockUseProducts() }));

function renderApp(initialRoute = '/catalog') {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[initialRoute]}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/cart" element={<CartPage />} />
          </Route>
        </Routes>
      </MemoryRouter>
    </ThemeProvider>,
  );
}

beforeEach(() => {
  localStorage.clear();
  useCartStore.setState({ items: [] });
  mockUseProducts.mockReturnValue({
    loading: false,
    error: null,
    products: [
      { id: 10, title: 'Regency Tiara', price: 120, category: 'jewelry', image: '/tiara.png' },
    ],
  });
});

describe('CartFlyout interactions', () => {
  it('adds product, updates qty, and checks out', async () => {
    const user = userEvent.setup();
    renderApp('/catalog');

    await user.click(screen.getByRole('button', { name: /Add to Cart/iu }));
    await user.click(screen.getByRole('button', { name: /Open cart/iu }));

    const flyout = screen.getByRole('complementary');
    await user.click(within(flyout).getByRole('button', { name: /Increase quantity/iu }));
    expect(within(flyout).getAllByText('240.00 $')).toHaveLength(2);

    await user.click(within(flyout).getByRole('button', { name: /Decrease quantity/iu }));
    await user.click(within(flyout).getByRole('button', { name: /PROCEED TO CHECKOUT/iu }));
    expect(flyout).toHaveAttribute('aria-hidden', 'true');
  });

  it('closes via Escape, close button, and View full cart link', async () => {
    const user = userEvent.setup();
    renderApp('/catalog');

    await user.click(screen.getByRole('button', { name: /Open cart/iu }));
    const flyout = screen.getByRole('complementary');
    await user.keyboard('a');
    expect(flyout).toHaveAttribute('aria-hidden', 'false');
    await user.keyboard('{Escape}');
    expect(flyout).toHaveAttribute('aria-hidden', 'true');

    await user.click(screen.getByRole('button', { name: /Open cart/iu }));
    await user.click(within(flyout).getByRole('button', { name: /Close cart/iu }));
    await user.click(screen.getByRole('button', { name: /Open cart/iu }));
    await user.click(within(flyout).getByRole('link', { name: /View full cart/iu }));
    expect(screen.getByRole('heading', { name: /Your Cart/iu })).toBeInTheDocument();
  });
});

describe('Header theme, CartPage, and Catalog errors', () => {
  it('removes items in CartFlyout and toggles theme in Header', async () => {
    const user = userEvent.setup();
    useCartStore
      .getState()
      .addItem({ id: 10, title: 'Regency Tiara', price: 120, image: '/tiara.png' });
    renderApp('/catalog');

    await user.click(screen.getByRole('button', { name: /Toggle theme/iu }));
    expect(screen.getByRole('button', { name: /Toggle theme/iu })).toHaveTextContent('Light theme');

    await user.click(screen.getByRole('button', { name: /Open cart/iu }));
    const flyout = screen.getByRole('complementary');
    await user.click(within(flyout).getByRole('button', { name: /Remove/iu }));
    expect(within(flyout).getByText(/Empty for now/iu)).toBeInTheDocument();
  });

  it('updates quantity and removes items on CartPage', async () => {
    const user = userEvent.setup();
    useCartStore
      .getState()
      .addItem({ id: 10, title: 'Regency Tiara', price: 120, image: '/tiara.png' });
    renderApp('/cart');

    await user.click(screen.getByRole('button', { name: /Increase quantity/iu }));
    await user.click(screen.getByRole('button', { name: /Decrease quantity/iu }));
    expect(screen.getAllByText('$120.00')).toHaveLength(2);

    await user.click(screen.getByRole('button', { name: /Remove/iu }));
    expect(screen.getAllByText(/Empty for now/iu)).toHaveLength(2);
  });

  it('renders error alert on CatalogPage when fetch fails', () => {
    mockUseProducts.mockReturnValue({ loading: false, error: 'Network error', products: [] });
    renderApp('/catalog');
    expect(screen.getByRole('alert')).toHaveTextContent('Error: Network error');
  });
});

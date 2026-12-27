import { Link } from 'react-router-dom';
import {
  useCartStore,
  selectCartItems,
  selectItemCount,
  selectTotal,
  type CartItem,
} from '../store/cartStore';
import './CartPage.css';

function CartPageRow({ item }: { item: CartItem }) {
  const updateQty = useCartStore((state) => state.updateQty);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <li className="cart-page-item">
      <div className="cart-page-thumb">
        <img src={item.image} alt={item.title} />
      </div>

      <div className="cart-page-info">
        <h2 className="cart-page-title">{item.title}</h2>
        <p className="cart-page-unit">${item.price.toFixed(2)} each</p>
      </div>

      <div className="qty">
        <button type="button" onClick={() => updateQty(item.id, -1)} aria-label="Decrease quantity">
          −
        </button>
        <span>{item.quantity}</span>
        <button type="button" onClick={() => updateQty(item.id, 1)} aria-label="Increase quantity">
          +
        </button>
      </div>

      <p className="cart-page-subtotal">${(item.price * item.quantity).toFixed(2)}</p>

      <button type="button" className="btn-remove" onClick={() => removeItem(item.id)}>
        Remove
      </button>
    </li>
  );
}

function CartPageSummary() {
  const totalCount = useCartStore(selectItemCount);
  const total = useCartStore(selectTotal);
  const clearCart = useCartStore((state) => state.clearCart);

  return (
    <div className="cart-page-summary">
      <div className="cart-page-meta">
        <span>Items in cart:</span>
        <span>{totalCount}</span>
      </div>
      <div className="cart-total">
        <span>Total:</span>
        <span>${total.toFixed(2)}</span>
      </div>
      <div className="cart-page-actions">
        <Link to="/catalog" className="btn btn-outline">
          Back to Catalog
        </Link>
        <button type="button" className="btn btn-accent" onClick={clearCart}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

export function CartPage() {
  const items = useCartStore(selectCartItems);

  if (items.length === 0) {
    return (
      <main className="main">
        <h1 className="page-title">Your Cart</h1>
        <p className="page-subtitle">Empty for now — Your Grace has yet to make a selection.</p>
        <div className="cart-empty-actions">
          <Link to="/catalog" className="btn btn-accent">
            Return to Catalog
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="main">
      <h1 className="page-title">Your Cart</h1>
      <p className="page-subtitle">Review your selected wares before placing an order</p>

      <div className="cart-page-layout">
        <ul className="cart-page-list">
          {items.map((item) => (
            <CartPageRow key={item.id} item={item} />
          ))}
        </ul>
        <CartPageSummary />
      </div>
    </main>
  );
}

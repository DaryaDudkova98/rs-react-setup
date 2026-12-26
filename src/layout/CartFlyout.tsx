import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './CartFlyout.css';

export interface CartItem {
  id: string | number;
  title: string;
  price: number;
  quantity: number;
}

interface CartFlyoutProps {
  isOpen: boolean;
  onClose: () => void;
  items?: CartItem[];
  onUpdateQty?: (id: string | number, delta: number) => void;
  onRemove?: (id: string | number) => void;
  onCheckout?: () => void;
}

function useCartLock(isOpen: boolean, onClose: () => void) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);
}

function CloseIcon() {
  return (
    <svg xmlns="http://w3.org" width="1em" height="1em" viewBox="0 0 1024 1024" aria-hidden="true">
      <path d="M0 0h1024v1024H0z" fill="none" />
      <path
        fill="currentColor"
        d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448s448-200.6 448-448S759.4 64 512 64m0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372s372 166.6 372 372s-166.6 372-372 372"
      />
      <path
        fill="currentColor"
        fillOpacity=".15"
        d="M512 140c-205.4 0-372 166.6-372 372s166.6 372 372 372s372-166.6 372-372s-166.6-372-372-372m171.8 527.1c1.2 1.5 1.9 3.3 1.9 5.2c0 4.5-3.6 8-8 8l-66-.3l-99.3-118.4l-99.3 118.5l-66.1.3c-4.4 0-8-3.6-8-8c0-1.9.7-3.7 1.9-5.2L471 512.3l-130.1-155a8.32 8.32 0 0 1-1.9-5.2c0-4.5 3.6-8 8-8l66.1.3l99.3 118.4l99.4-118.5l66-.3c4.4 0 8 3.6 8 8c0 1.9-.6 3.8-1.8 5.2l-130.1 155z"
      />
      <path
        fill="currentColor"
        d="M685.8 352c0-4.4-3.6-8-8-8l-66 .3l-99.4 118.5l-99.3-118.4l-66.1-.3c-4.4 0-8 3.5-8 8c0 1.9.7 3.7 1.9 5.2l130.1 155l-130.1 154.9a8.32 8.32 0 0 0-1.9 5.2c0 4.4 3.6 8 8 8l66.1-.3l99.3-118.5L611.7 680l66 .3c4.4 0 8-3.5 8-8c0-1.9-.7-3.7-1.9-5.2L553.9 512.2l130.1-155c1.2-1.4 1.8-3.3 1.8-5.2"
      />
    </svg>
  );
}

function CartHeader({ onClose }: { onClose: () => void }) {
  return (
    <div className="cart-head">
      <h2>Cart</h2>
      <button type="button" className="cart-close-btn" onClick={onClose} aria-label="Close cart">
        <CloseIcon />
      </button>
    </div>
  );
}

interface CartItemRowProps {
  item: CartItem;
  onUpdateQty?: (id: string | number, delta: number) => void;
  onRemove?: (id: string | number) => void;
}

function CartItemRow({ item, onUpdateQty, onRemove }: CartItemRowProps) {
  return (
    <li className="cart-item">
      <span className="cart-item-title">{item.title}</span>
      <span className="cart-item-price">{(item.price * item.quantity).toFixed(2)} $</span>

      <div className="qty">
        <button
          type="button"
          onClick={() => onUpdateQty?.(item.id, -1)}
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span>{item.quantity}</span>
        <button
          type="button"
          onClick={() => onUpdateQty?.(item.id, 1)}
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>

      <button type="button" className="btn-remove" onClick={() => onRemove?.(item.id)}>
        Remove
      </button>
    </li>
  );
}

interface CartBodyProps {
  items: CartItem[];
  onUpdateQty?: (id: string | number, delta: number) => void;
  onRemove?: (id: string | number) => void;
}

function CartBody({ items, onUpdateQty, onRemove }: CartBodyProps) {
  if (items.length === 0) {
    return <p className="cart-empty">Empty for now — Your Grace has yet to make a selection.</p>;
  }

  return (
    <ul className="cart-list">
      {items.map((item) => (
        <CartItemRow key={item.id} item={item} onUpdateQty={onUpdateQty} onRemove={onRemove} />
      ))}
    </ul>
  );
}

interface CartFooterProps {
  total: number;
  isEmpty: boolean;
  onClose: () => void;
  onCheckout?: () => void;
}

function CartFooter({ total, isEmpty, onClose, onCheckout }: CartFooterProps) {
  return (
    <div className="cart-footer">
      <div className="cart-total">
        <span>Total:</span>
        <span>{total.toFixed(2)} $</span>
      </div>

      <Link to="/cart" className="cart-page-link" onClick={onClose}>
        View full cart
      </Link>

      <button type="button" className="cart-checkout" onClick={onCheckout} disabled={isEmpty}>
        PROCEED TO CHECKOUT
      </button>
    </div>
  );
}

export function CartFlyout({
  isOpen,
  onClose,
  items = [],
  onUpdateQty,
  onRemove,
  onCheckout,
}: CartFlyoutProps) {
  useCartLock(isOpen, onClose);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <button
        type="button"
        className={`cart-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-label="Close cart overlay"
      />
      <aside className={`cart-flyout ${isOpen ? 'open' : ''}`} aria-hidden={!isOpen}>
        <CartHeader onClose={onClose} />
        <CartBody items={items} onUpdateQty={onUpdateQty} onRemove={onRemove} />
        <CartFooter
          total={total}
          isEmpty={items.length === 0}
          onClose={onClose}
          onCheckout={onCheckout}
        />
      </aside>
    </>
  );
}

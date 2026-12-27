import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  useCartStore,
  selectCartItems,
  selectItemCount,
  selectTotal,
  selectItemQuantity,
  type CartProduct,
} from '../store/cartStore';

const mockGloves: CartProduct = {
  id: 1,
  title: 'Silk Opera Gloves',
  price: 25.5,
  image: '/gloves.png',
};
const mockFan: CartProduct = { id: 2, title: 'Ivory Lace Fan', price: 40, image: '/fan.png' };

beforeEach(() => {
  localStorage.clear();
  useCartStore.setState({ items: [] });
});

describe('cartStore actions and selectors', () => {
  it('adds items and computes derived selectors', () => {
    useCartStore.getState().addItem(mockGloves);
    useCartStore.getState().addItem(mockGloves);
    useCartStore.getState().addItem(mockFan);

    const state = useCartStore.getState();
    expect(selectCartItems(state)).toHaveLength(2);
    expect(selectItemQuantity(1)(state)).toBe(2);
    expect(selectItemQuantity(999)(state)).toBe(0);
    expect(selectItemCount(state)).toBe(3);
    expect(selectTotal(state)).toBeCloseTo(91.0);
  });

  it('updates quantity, removes item, and clears cart', () => {
    useCartStore.getState().addItem(mockGloves);
    useCartStore.getState().addItem(mockFan);
    useCartStore.getState().updateQty(1, 2);
    expect(selectItemQuantity(1)(useCartStore.getState())).toBe(3);

    useCartStore.getState().updateQty(1, -3);
    expect(selectCartItems(useCartStore.getState())).toHaveLength(1);

    useCartStore.getState().removeItem(2);
    useCartStore.getState().clearCart();
    expect(selectItemCount(useCartStore.getState())).toBe(0);
  });
});

describe('cartStore persistence', () => {
  it('persists to localStorage and rehydrates on reload', async () => {
    useCartStore.getState().addItem(mockFan);
    expect(localStorage.getItem('bridgerton_cart')).toContain('Ivory Lace Fan');

    vi.resetModules();
    const { useCartStore: reloadedStore } = await import('../store/cartStore');
    expect(reloadedStore.getState().items[0].title).toBe('Ivory Lace Fan');
  });

  it('handles corrupted localStorage and write errors gracefully', async () => {
    localStorage.setItem('bridgerton_cart', '{invalid-json');
    vi.resetModules();
    const { useCartStore: brokenStore } = await import('../store/cartStore');
    expect(brokenStore.getState().items).toEqual([]);

    const spy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });
    brokenStore.getState().addItem(mockGloves);
    expect(brokenStore.getState().items).toHaveLength(1);
    spy.mockRestore();
  });
});

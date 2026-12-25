import type { Product } from '../types/product';

const BASE_URL = 'https://fakestoreapi.com';

export async function fetchProducts(signal?: AbortSignal): Promise<Product[]> {
  const response = await fetch(`${BASE_URL}/products`, { signal });

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`);
  }

  return (await response.json()) as Product[];
}

import { useProducts } from '../hooks/useProducts';
import { useCartStore, type CartProduct } from '../store/cartStore';
import './CatalogPage.css';

interface ProductCardProps {
  product: CartProduct & { category: string };
  onAdd: (product: CartProduct) => void;
}

function ProductCard({ product, onAdd }: ProductCardProps) {
  const handleAdd = () => {
    onAdd({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
    });
  };

  return (
    <li className="card">
      <div className="card-frame">
        <div className="card-image">
          <img src={product.image} alt={product.title} />
        </div>
        <span className="card-category">{product.category}</span>
        <h2 className="card-title">{product.title}</h2>
        <p className="card-price">${product.price.toFixed(2)}</p>
        <button type="button" className="btn btn-accent" onClick={handleAdd}>
          Add to Cart
        </button>
      </div>
    </li>
  );
}

export function CatalogPage() {
  const { products, loading, error } = useProducts();
  const addItem = useCartStore((state) => state.addItem);

  if (loading) {
    return (
      <main className="main">
        <output className="page-subtitle">Loading products...</output>
      </main>
    );
  }

  if (error) {
    return (
      <main className="main">
        <p role="alert">Error: {error}</p>
      </main>
    );
  }

  return (
    <main className="main">
      <h1 className="page-title">{"This season's collection"}</h1>
      <p className="page-subtitle">Finest wares selected for the season</p>

      <ul className="grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={addItem} />
        ))}
      </ul>
    </main>
  );
}

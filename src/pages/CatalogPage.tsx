import { useProducts } from '../hooks/useProducts';
import './CatalogPage.css';

export function CatalogPage() {
  const { products, loading, error } = useProducts();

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
          <li key={product.id} className="card">
            <div className="card-frame">
              <div className="card-image">
                <img src={product.image} alt={product.title} />
              </div>
              <span className="card-category">{product.category}</span>
              <h2 className="card-title">{product.title}</h2>
              <p className="card-price">${product.price.toFixed(2)}</p>
              <button type="button" className="btn btn-accent">
                Add to Cart
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}

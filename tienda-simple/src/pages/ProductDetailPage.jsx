import { Link, useParams } from "react-router-dom";
import { formatPrice, products } from "../data/products.js";

export default function ProductDetailPage() {
  const { productId } = useParams();
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return (
      <section className="empty-state">
        <span className="empty-state__emoji" aria-hidden="true">🔎</span>
        <h1>No encontramos ese producto</h1>
        <p>Puede que ya no esté disponible o que el enlace no sea correcto.</p>
        <Link className="button button--primary" to="/">
          Volver al catálogo
        </Link>
      </section>
    );
  }

  return (
    <section className="detail">
      <Link className="back-link" to="/">
        <span aria-hidden="true">←</span> Volver al catálogo
      </Link>
      <div className="detail__layout">
        <div
          className={`detail__art product-art--${product.color}`}
          aria-label={`Ilustración de ${product.name}`}
          role="img"
        >
          <span className="detail__emoji" aria-hidden="true">
            {product.emoji}
          </span>
          <span className="product-art__category">{product.category}</span>
        </div>
        <div className="detail__info">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="detail__price">{formatPrice(product.price)}</p>
          <p className="detail__description">{product.description}</p>
          <p className="stock-status">
            <span className="stock-status__dot" aria-hidden="true" />
            Disponible
          </p>
          <button className="button button--primary" type="button" disabled>
            Próximamente
          </button>
          <p className="detail__hint">
            Esta tienda es una demo de catálogo. La compra estará disponible
            próximamente.
          </p>
        </div>
      </div>
    </section>
  );
}
